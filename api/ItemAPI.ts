export interface UploadItemPayload {
    itemName: string;
    itemDescription: string;
    itemGroup: string;
    itemImage: string;
    itemPrice: number;
    itemCost: number;
    itemStoke: number;
}

export async function uploadItem(
    payload: UploadItemPayload | UploadItemPayload[],
    token: string
) {
    const response = await fetch(`/api/items/bulk`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(
            `Upload failed (${response.status} ${response.statusText}): ${errorText}`
        );
    }

    return response.json();
}