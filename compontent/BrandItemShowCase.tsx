import { JSX } from "react";

interface BrandItemShowCaseProps {
    itemName: string;
    isSelected: boolean;
    onToggle: (itemName: string) => void;
}

export default function BrandItemShowCase({
                                              itemName,
                                              isSelected,
                                              onToggle,
                                          }: BrandItemShowCaseProps): JSX.Element {
    return (
        <button
            type="button"
            onClick={() => onToggle(itemName)}
            className={`rounded-3xl px-6 py-2.5 font-medium transition cursor-pointer text-sm ${
                isSelected
                    ? "bg-[#F5CB5C] text-black shadow-md scale-105"
                    : "bg-white text-black hover:bg-[#4a4a4a]"
            }`}
        >
            {itemName}
        </button>
    );
}