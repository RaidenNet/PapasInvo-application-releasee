import React, {JSX} from "react";
import TitleCard from "@/compontent/TitleCard";
import macImage from '@/app/assets/mac.webp'
import windowLinuxImage from '@/app/assets/window&linux.webp'
import androidImage from '@/app/assets/android.webp'
import FeatureList from "@/compontent/FeatureList";

export default function WorkbenchPage():JSX.Element {
    return (
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-10">
            <div className="flex flex-col gap-20 items-center justify-center w-full">
                <h1 className="text-7xl font-passion-bold tracking-wider text-white text-center">
                    Papa&#39;s Invo WorkBench
                </h1>
                <p className="font-spline font-medium text-neutral-200 text-center">
                    Built for front-line shop workers, Papa’s Invo Workbench seamlessly integrates with the core Papa’s Invo platform. It provides business owners with staff management controls while equipping employees with a fast, built-in POS terminal and live inventory lookup to process sales and track stock efficiently.
                </p>
            </div>
            <FeatureList sectionKey="workbench" />
            <div className="flex flex-col gap-20 items-center justify-center w-full">
                <h2 className="text-5xl anton-regular tracking-wider text-white">Papa’s Invo WorkBench Platfrom</h2>
            </div>
            <section className="grid md:grid-cols-3 gap-6">
                <TitleCard
                    title="Mac"
                    description="Handle your friendly customer with our updated customer system no more line in front of your desk."
                    image={macImage.src}
                    href="/template?type=grocery"
                />
                <TitleCard
                    title="Window / Linux"
                    description="Handel your stock using smart tools. Divide items to groups for easy to manage your inventory."
                    image={windowLinuxImage.src}
                    href="/template?type=grocery"
                />
                <TitleCard
                    title="Android"
                    description="Handel your stock using smart tools. Divide items to groups for easy to manage your inventory."
                    image={androidImage.src}
                    href="/template?type=grocery"
                />
            </section>
        </main>
    )
}