import React, { JSX } from "react";
import Link from "next/link";

interface TitleCardProps {
    title: string;
    description: string;
    image: string;
    href: string;
}

export default function TitleCard({ title, description, image, href }: TitleCardProps): JSX.Element {
    return (
        <div className="flex flex-col p-6 rounded-lg bg-[#D9D9D9] gap-8">
            <img
                src={image}
                alt={title}
                className="h-40 w-auto object-contain"
            />
            <h3 className="text-4xl anton-regular tracking-wider text-[#2C2C2C]">{title}</h3>
            <p className="font-inter font-normal text-neutral-700">
                {description}
            </p>
            <div className="flex flex-col gap-20 items-center justify-center w-full mt-auto">
                <Link
                    href={href}
                    className="w-1/2 px-2 py-1 border-black border rounded-2xl shadow-xl text-black text-center hover:bg-black hover:text-white transition-colors"
                >
                    Enter
                </Link>
            </div>
        </div>
    );
}