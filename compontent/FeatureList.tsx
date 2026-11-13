import React, { JSX } from "react";
import allFeaturesData from "@/app/assets/features.json";

interface FeatureListProps {
    sectionKey: keyof typeof allFeaturesData;
}

export default function FeatureList({ sectionKey }: FeatureListProps): JSX.Element {
    const features = allFeaturesData[sectionKey] || [];

    return (
        <>
            <h4 className="text-xl font-inter font-normal tracking-wider text-white"> 🧩 Features </h4>
            <ul className="flex flex-col gap-3 list-disc list-inside">
                {features.map((feature, index) => (
                    <li key={index} className="font-inter font-normal tracking-wider text-white">
                        <span className="font-semibold text-yellow-400">{feature.title}:</span> {feature.description}
                    </li>
                ))}
            </ul>
        </>
    );
}