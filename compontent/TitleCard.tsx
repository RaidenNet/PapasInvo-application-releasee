import React, {JSX} from "react";

interface TitleCardProps {
    title: string;
    description: string;
    image: string;
}

export default function TitleCard({ title, description, image }: TitleCardProps): JSX.Element {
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
            <div className="flex flex-col gap-20 items-center justify-center w-full">
                <button className='w-1/2 px-2 py-1 border-black border rounded-2xl shadow-xl text-black'>Enter</button>
            </div>
        </div>
    );
}