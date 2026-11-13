import React, {JSX} from "react";
import Link from "next/link";

interface DownloadCardProps
{
    title: string;
    image: string;
    description: string;
    downloadUrl: string;
    latestVersion: string;
}

export default function DownloadCard({title, image, description, downloadUrl, latestVersion}: DownloadCardProps): JSX.Element {
    return (
        <div className="flex flex-col items-center justify-center w-full p-2 gap-5 max-w-7xl">
            <img
                src={image}
                alt={title}
                className="h-auto w-auto rounded-2xl object-contain"
            />
            <h3 className='text-2xl anton-regular tracking-wider text-white'>{title}</h3>
            <div className='grid grid-cols-2 gap-2'>
                <button className='bg-[#373737] rounded-3xl text-white px-8 py-2'>{latestVersion}</button>
                <Link href={downloadUrl}>
                    <button className='bg-[#429C37] rounded-3xl text-white px-8 py-2'>Download</button>
                </Link>
            </div>
            <p className="font-inter font-normal text-neutral-700">
                {description}
            </p>
        </div>
    )
}