"use client";

import React, { Suspense, JSX, useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import groceryData from "@/app/assets/grocery_items.json";
import hardwareData from "@/app/assets/hardware_store_items.json";
import ItemGroupShowCase from "@/compontent/ItemGroupShowCase";
import BrandItemShowCase from "@/compontent/BrandItemShowCase";
import ItemTable, { GroceryItem } from "@/compontent/ItemTable";
import { uploadItem, UploadItemPayload } from "@/api/ItemAPI";

type TemplateMap = Record<string, { label: string; data: Record<string, any[]> }>;

const TEMPLATES: TemplateMap = {
    grocery: { label: "GROCERY STORE", data: groceryData },
    hardware: { label: "HARDWARE STORE", data: hardwareData },
    pharmacy: { label: "PHARMACY", data: groceryData },
};

function flattenTemplateData(data: Record<string, any[]>): GroceryItem[] {
    return Object.entries(data).flatMap(([groupName, items]) =>
        (items as any[]).map((item) => ({
            itemName: item.itemName ?? "",
            itemBrand: item.itemBrand ?? "NONE",
            itemDescription: item.itemDescription ?? "",
            itemPrice: item.itemPrice ?? 0,
            itemCost: item.itemCost ?? 0,
            ImageUrl: item.ImageUrl ?? "",
            itemStock: Number(item.itemStock ?? 0),
            itemGroup: groupName,
        }))
    );
}

function formatItemsForPayload(items: GroceryItem[]): UploadItemPayload[] {
    return items.map((table) => ({
        itemName: table.itemName,
        itemDescription: table.itemDescription ?? "",
        itemGroup: table.itemGroup,
        itemImage: table.ImageUrl,
        itemPrice: Number(table.itemPrice) || 0,
        itemCost: Number(table.itemCost) || 0,
        itemStoke: table.itemStock,
    }));
}


function TemplateContent(): JSX.Element {
    const searchParams = useSearchParams();
    const type = searchParams.get("type") || "grocery";
    const savedStorageKey = `papasinvo_saved:${type}`;

    const activeTemplate = TEMPLATES[type] ?? TEMPLATES.grocery;
    const currentData = activeTemplate.data;

    const [groups, setGroups] = useState<string[]>(() => Object.keys(currentData));
    const [selectedGroup, setSelectedGroup] = useState<string>(() => Object.keys(currentData)[0] || "");
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [newGroupName, setNewGroupName] = useState<string>("");
    const [savedMessage, setSavedMessage] = useState<string>("");

    // Modal & Upload states
    const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
    const [bearerToken, setBearerToken] = useState<string>("");
    const [pendingItems, setPendingItems] = useState<GroceryItem[]>([]);
    const [isUploading, setIsUploading] = useState<boolean>(false);
    const [uploadError, setUploadError] = useState<string>("");

    const initialItems = useMemo(() => {
        if (typeof window !== "undefined") {
            const rawSaved = window.localStorage.getItem(savedStorageKey);
            if (rawSaved) {
                try {
                    const parsed = JSON.parse(rawSaved) as GroceryItem[];
                    if (Array.isArray(parsed)) {
                        return parsed;
                    }
                } catch {
                    // ignore malformed saved data
                }
            }
        }
        return flattenTemplateData(currentData);
    }, [savedStorageKey, currentData]);

    useEffect(() => {
        const newGroups = Object.keys(currentData);
        setGroups(newGroups);
        setSelectedGroup(newGroups[0] || "");
        setSelectedBrands([]);
        setNewGroupName("");
        setSavedMessage("");
    }, [type, currentData]);

    const activeSectionKey = selectedGroup || groups[0] || "";

    // Get unique brand names for the active category (excluding "NONE" / empty)
    const availableBrands = useMemo(() => {
        const brandSet = new Set<string>();
        for (const item of initialItems) {
            if (item.itemGroup === activeSectionKey) {
                const brand = item.itemBrand?.trim();
                if (brand && brand.toUpperCase() !== "NONE") {
                    brandSet.add(brand);
                }
            }
        }
        return Array.from(brandSet);
    }, [initialItems, activeSectionKey]);

    const handleSelectGroup = (group: string) => {
        setSelectedGroup(group);
    };

    // Toggle brand selection so multiple brands can be active simultaneously
    const handleToggleBrand = (brandName: string) => {
        setSelectedBrands((prev) =>
            prev.includes(brandName)
                ? prev.filter((b) => b !== brandName)
                : [...prev, brandName]
        );
    };

    const handleAddGroup = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = newGroupName.trim();
        if (!trimmed) return;

        const existingGroup = groups.find(
            (g) => g.toLowerCase() === trimmed.toLowerCase()
        );
        if (existingGroup) {
            setSelectedGroup(existingGroup);
            setNewGroupName("");
            return;
        }

        setGroups((prev) => [...prev, trimmed]);
        setSelectedGroup(trimmed);
        setNewGroupName("");
        setSavedMessage("");
    };

    const handleSave = (updatedItems: GroceryItem[]) => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(savedStorageKey, JSON.stringify(updatedItems));
        }
        setSavedMessage("Saved to local storage!");
    };

    const handleOpenUploadModal = (currentItems: GroceryItem[]) => {
        setPendingItems(currentItems);
        setUploadError("");
        setIsUploadModalOpen(true);
    };

    const handleConfirmUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        const cleanToken = bearerToken.trim().replace(/^Bearer\s+/i, "");

        if (!cleanToken) {
            setUploadError("Please enter a valid Bearer token.");
            return;
        }

        setIsUploading(true);
        setUploadError("");

        try {
            const payload = formatItemsForPayload(pendingItems);
            await uploadItem(payload, cleanToken);

            setIsUploadModalOpen(false);
            setSavedMessage(`Successfully uploaded ${payload.length} items to API!`);
        } catch (err: any) {
            setUploadError(err.message || "Failed to upload items.");
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 flex flex-col gap-8">
            <div className="flex flex-col items-start gap-3 w-full">
                <h1 className="text-4xl font-bold tracking-wider text-white">
                    {activeTemplate.label} Item Template
                </h1>
                <p className="text-neutral-400">
                    Select a category tab below to view and edit items, or filter by one or more brands.
                </p>
            </div>

            {/* Category Tabs + Add New Group */}
            <div className="flex flex-wrap items-center gap-3">
                {groups.map((group) => (
                    <ItemGroupShowCase
                        key={group}
                        itemGroup={group}
                        isSelected={activeSectionKey === group}
                        onSelect={handleSelectGroup}
                    />
                ))}

                <form onSubmit={handleAddGroup} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                        placeholder="New group name..."
                        className="rounded-3xl px-4 py-2 text-sm bg-neutral-800 text-white placeholder-neutral-400 border border-neutral-600 focus:outline-none focus:border-[#F5CB5C]"
                    />
                    <button
                        type="submit"
                        className="rounded-3xl px-5 py-2 text-sm font-medium bg-[#F5CB5C] text-black hover:opacity-90 transition cursor-pointer"
                    >
                        + Add Group
                    </button>
                </form>
            </div>

            {/* Brand Selection Buttons */}
            {availableBrands.length > 0 && (
                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-medium text-neutral-300">Brands:</span>
                    {availableBrands.map((brand) => (
                        <BrandItemShowCase
                            key={brand}
                            itemName={brand}
                            isSelected={selectedBrands.includes(brand)}
                            onToggle={handleToggleBrand}
                        />
                    ))}
                    {selectedBrands.length > 0 && (
                        <button
                            type="button"
                            onClick={() => setSelectedBrands([])}
                            className="rounded-3xl px-4 py-2 text-xs font-medium bg-neutral-700 text-neutral-200 hover:bg-neutral-600 transition cursor-pointer"
                        >
                            Reset to Default
                        </button>
                    )}
                </div>
            )}

            <div className="w-full flex flex-col gap-4">
                <h2 className="text-xl font-semibold text-white capitalize">
                    Category: <span className="text-[#F5CB5C]">{activeSectionKey || "None"}</span>
                    {selectedBrands.length > 0 && (
                        <span className="ml-3 text-base font-normal text-neutral-300">
                            — Brands:{" "}
                            <span className="text-[#F5CB5C] font-semibold">
                                {selectedBrands.join(", ")}
                            </span>
                        </span>
                    )}
                </h2>

                <ItemTable
                    storageScopeKey={savedStorageKey}
                    sectionKey={activeSectionKey}
                    selectedBrands={selectedBrands}
                    initialItems={initialItems}
                    onSave={handleSave}
                    onUpload={handleOpenUploadModal}
                    savedMessage={savedMessage}
                />
            </div>

            {/* Bearer Token Input Modal */}
            {isUploadModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
                    <div className="bg-neutral-900 border border-neutral-700 rounded-2xl p-6 w-full max-w-md shadow-2xl flex flex-col gap-4">
                        <h3 className="text-xl font-semibold text-white">
                            Connect & Upload Items
                        </h3>
                        <p className="text-sm text-neutral-400">
                            Enter your API Bearer token to upload{" "}
                            <span className="text-white font-medium">{pendingItems.length}</span>{" "}
                            items to <code className="text-[#F5CB5C]">/api/items</code>.
                        </p>

                        <form onSubmit={handleConfirmUpload} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="bearer-token"
                                    className="text-xs font-medium text-neutral-300 uppercase tracking-wider"
                                >
                                    Bearer Token
                                </label>
                                <input
                                    id="bearer-token"
                                    type="password"
                                    value={bearerToken}
                                    onChange={(e) => setBearerToken(e.target.value)}
                                    placeholder="Paste your token here..."
                                    autoFocus
                                    className="w-full rounded-xl px-4 py-2.5 text-sm bg-neutral-800 text-white placeholder-neutral-500 border border-neutral-600 focus:outline-none focus:border-[#F5CB5C]"
                                />
                            </div>

                            {uploadError && (
                                <p className="text-sm text-red-400 bg-red-950/50 border border-red-800/60 rounded-lg px-3 py-2">
                                    {uploadError}
                                </p>
                            )}

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsUploadModalOpen(false)}
                                    disabled={isUploading}
                                    className="px-4 py-2 rounded-xl text-sm font-medium bg-neutral-800 text-neutral-300 hover:bg-neutral-700 disabled:opacity-50 transition cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isUploading}
                                    className="px-5 py-2 rounded-xl text-sm font-medium bg-[#F5CB5C] text-black hover:opacity-90 disabled:opacity-50 transition cursor-pointer"
                                >
                                    {isUploading ? "Uploading..." : "Confirm Upload"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}

export default function TemplatePage(): JSX.Element {
    return (
        <Suspense fallback={<div className="p-8 text-neutral-400">Loading template...</div>}>
            <TemplateContent />
        </Suspense>
    );
}