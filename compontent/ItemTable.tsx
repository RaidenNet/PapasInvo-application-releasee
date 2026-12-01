"use client";

import { JSX, useEffect, useState } from "react";

export interface GroceryItem {
    rowKey?: string;
    itemName: string;
    itemBrand?: string;
    itemDescription?: string;
    itemPrice: number | string;
    itemCost: number | string;
    ImageUrl: string;
    itemStock: number;
    itemGroup: string;
}

interface ItemTableProps {
    storageScopeKey: string;
    sectionKey?: string;
    selectedBrands?: string[];
    initialItems: GroceryItem[];
    onSave: (savedItems: GroceryItem[]) => void;
    onUpload?: (items: GroceryItem[]) => void;
    savedMessage?: string;
}

let keySeq = 0;
function makeRowKey(): string {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    keySeq += 1;
    return `row-${keySeq}`;
}

function ensureRowKeys(list: GroceryItem[]): GroceryItem[] {
    return list.map((item) => ({
        ...item,
        rowKey: item.rowKey || makeRowKey(),
    }));
}

function stripRowKeys(list: GroceryItem[]): GroceryItem[] {
    return list.map(({ rowKey: _rk, ...rest }) => rest);
}

function hasAssignedBrand(item: GroceryItem): boolean {
    const brand = item.itemBrand?.trim();
    return Boolean(brand && brand.toUpperCase() !== "NONE");
}

export default function ItemTable({
                                      storageScopeKey,
                                      sectionKey,
                                      selectedBrands = [],
                                      initialItems,
                                      onSave,
                                      onUpload,
                                      savedMessage,
                                  }: ItemTableProps): JSX.Element {
    const draftStorageKey = `papasinvo_draft:${storageScopeKey}`;

    const [rows, setRows] = useState<GroceryItem[]>(() => {
        if (typeof window !== "undefined") {
            const existingDraft = window.localStorage.getItem(draftStorageKey);
            if (existingDraft) {
                try {
                    const parsed = JSON.parse(existingDraft) as GroceryItem[];
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        return ensureRowKeys(parsed);
                    }
                } catch {
                    // ignore malformed draft
                }
            }
        }
        return ensureRowKeys(initialItems);
    });

    const [selectedRowKey, setSelectedRowKey] = useState<string | null>(null);

    useEffect(() => {
        setSelectedRowKey(null);
        if (typeof window !== "undefined") {
            const existingDraft = window.localStorage.getItem(draftStorageKey);
            if (existingDraft) {
                try {
                    const parsed = JSON.parse(existingDraft) as GroceryItem[];
                    if (Array.isArray(parsed)) {
                        setRows(ensureRowKeys(parsed));
                        return;
                    }
                } catch {
                    // ignore malformed draft
                }
            }
        }
        setRows(ensureRowKeys(initialItems));
    }, [draftStorageKey, initialItems]);

    const writeDraftToStorage = (nextRows: GroceryItem[]) => {
        if (typeof window !== "undefined") {
            window.localStorage.setItem(draftStorageKey, JSON.stringify(nextRows));
        }
    };

    const handleFieldChange = <K extends keyof GroceryItem>(
        targetRowKey: string,
        field: K,
        value: GroceryItem[K]
    ) => {
        setRows((prev) => {
            const updated = prev.map((row) =>
                row.rowKey === targetRowKey ? { ...row, [field]: value } : row
            );
            writeDraftToStorage(updated);
            return updated;
        });
    };

    const handleAddRow = () => {
        const targetGroup = sectionKey || rows[0]?.itemGroup || "";
        if (!targetGroup) return;

        const newRow: GroceryItem = {
            rowKey: makeRowKey(),
            itemName: "",
            itemBrand: selectedBrands.length === 1 ? selectedBrands[0] : "NONE",
            itemDescription: "",
            itemPrice: 0,
            itemCost: 0,
            ImageUrl: "",
            itemStock: 0,
            itemGroup: targetGroup,
        };

        setRows((prev) => {
            const updated = [...prev, newRow];
            writeDraftToStorage(updated);
            return updated;
        });
        setSelectedRowKey(newRow.rowKey!);
    };

    const handleDeleteRow = (targetRowKey: string) => {
        setRows((prev) => {
            const updated = prev.filter((row) => row.rowKey !== targetRowKey);
            writeDraftToStorage(updated);
            return updated;
        });
        setSelectedRowKey((prev) => (prev === targetRowKey ? null : prev));
    };

    const handleSaveClick = () => {
        const cleanItems = stripRowKeys(rows);
        if (typeof window !== "undefined") {
            window.localStorage.removeItem(draftStorageKey);
        }
        onSave(cleanItems);
    };

    const handleUploadClick = () => {
        const cleanItems = stripRowKeys(filteredItems);
        onUpload?.(cleanItems);
    };

    const activeSectionKey = sectionKey || rows[0]?.itemGroup || "";

    const filteredItems = rows.filter((item) => {
        if (item.itemGroup !== activeSectionKey) return false;

        if (!hasAssignedBrand(item)) {
            return true;
        }

        if (selectedBrands.length > 0) {
            return selectedBrands.includes(item.itemBrand?.trim() || "");
        }

        return false;
    });

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={handleAddRow}
                    disabled={!activeSectionKey}
                    className="px-4 py-2 bg-[#F5CB5C] text-black font-medium rounded-xl text-sm cursor-pointer hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                    + Add Item
                </button>
            </div>

            <div className="overflow-x-auto w-full bg-[#D9D9D9] rounded-xl p-4 shadow-lg">
                <table className="w-full text-left border-collapse text-white">
                    <thead>
                    <tr className="border-b border-neutral-700 text-[#606060] text-xl">
                        <th className="py-3 px-4">Item Name</th>
                        <th className="py-3 px-4">Item Price</th>
                        <th className="py-3 px-4">Item Cost</th>
                        <th className="py-3 px-4">Image URL</th>
                        <th className="py-3 px-4">Item Group</th>
                        <th className="py-3 px-4">Item Stocks</th>
                        <th className="py-3 px-4 w-24 text-right">Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => {
                            const isSelected = selectedRowKey === item.rowKey;

                            return (
                                <tr
                                    key={item.rowKey}
                                    onClick={() => setSelectedRowKey(item.rowKey!)}
                                    onFocus={() => setSelectedRowKey(item.rowKey!)}
                                    className={`transition cursor-pointer ${
                                        isSelected ? "bg-[#F5CB5C]/70" : "hover:bg-[#F5CB5C]/50"
                                    }`}
                                >
                                    <td className="py-3 px-4 font-medium">
                                            <textarea
                                                rows={2}
                                                value={item.itemName}
                                                onChange={(e) =>
                                                    handleFieldChange(item.rowKey!, "itemName", e.target.value)
                                                }
                                                title={item.itemName}
                                                className="w-full text-[#212121] py-1 text-sm resize-none leading-snug"
                                            />
                                    </td>
                                    <td className="py-3 px-4">
                                        <input
                                            type="text"
                                            value={item.itemPrice}
                                            onChange={(e) =>
                                                handleFieldChange(item.rowKey!, "itemPrice", e.target.value)
                                            }
                                            className="w-full text-[#212121] py-1 text-sm"
                                        />
                                    </td>
                                    <td className="py-3 px-4 text-neutral-300">
                                        <input
                                            type="text"
                                            value={item.itemCost}
                                            onChange={(e) =>
                                                handleFieldChange(item.rowKey!, "itemCost", e.target.value)
                                            }
                                            className="w-full text-[#212121] py-1 text-sm"
                                        />
                                    </td>
                                    <td className="py-3 px-4 text-xs truncate max-w-xs">
                                        <input
                                            type="text"
                                            value={item.ImageUrl}
                                            onChange={(e) =>
                                                handleFieldChange(item.rowKey!, "ImageUrl", e.target.value)
                                            }
                                            className="w-full text-[#212121] py-1 text-sm"
                                        />
                                    </td>
                                    <td className="py-3 px-4">
                                            <span className="w-full px-2.5 py-1 text-[#212121] text-xs">
                                                {item.itemGroup}
                                            </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <input
                                            type="number"
                                            value={item.itemStock}
                                            onChange={(e) =>
                                                handleFieldChange(
                                                    item.rowKey!,
                                                    "itemStock",
                                                    Number(e.target.value) || 0
                                                )
                                            }
                                            className="w-full text-[#212121] py-1 text-sm"
                                        />
                                    </td>
                                    <td className="py-3 px-4 text-right">
                                        {isSelected && (
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteRow(item.rowKey!);
                                                }}
                                                className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-lg cursor-pointer hover:bg-red-700 transition"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan={7} className="text-center py-6 text-neutral-400">
                                {selectedBrands.length > 0
                                    ? `No items found for brands "${selectedBrands.join(", ")}" in this group.`
                                    : 'No unbranded items found for this group. Select one or more brands above or click "+ Add Item".'}
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={handleSaveClick}
                    className="px-4 py-1.5 bg-white text-black font-medium rounded-xl cursor-pointer hover:bg-neutral-200 transition"
                >
                    Save
                </button>
                <button
                    type="button"
                    onClick={handleUploadClick}
                    className="px-4 py-1.5 bg-[#F5CB5C] text-black font-medium rounded-xl cursor-pointer hover:opacity-90 transition"
                >
                    Upload
                </button>
                {savedMessage && (
                    <span className="text-sm text-[#F5CB5C]">{savedMessage}</span>
                )}
            </div>
        </div>
    );
}