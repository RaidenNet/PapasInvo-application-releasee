import { JSX } from "react";

interface ItemGroupProps {
    itemGroup: string;
    isSelected: boolean;
    onSelect: (group: string) => void;
}

export default function ItemGroupShowCase({ itemGroup, isSelected, onSelect }: ItemGroupProps): JSX.Element {
    return (
        <button
            onClick={() => onSelect(itemGroup)}
            className={`rounded-3xl px-6 py-2.5 font-medium transition cursor-pointer text-sm ${
                isSelected
                    ? "bg-[#F5CB5C] text-black shadow-md scale-105"
                    : "bg-white text-black hover:bg-[#4a4a4a]"
            }`}
        >
            {itemGroup}
        </button>
    );
}