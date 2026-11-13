import React from 'react';

import frontDeskImg from '@/app/assets/fontdesk.webp'
import storeRackImg from '@/app/assets/storerack.webp'
import accountingImg from '@/app/assets/accounting.webp'
import TitleCard from "@/compontent/TitleCard";
import FeatureList from "@/compontent/FeatureList";
import Link from "next/link";

export default function Home() {
  return (
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-10">
        <div className="flex flex-col gap-20 items-center justify-center w-full">
          <h1 className="text-7xl font-passion-bold tracking-wider text-white text-center">
            Papa&#39;s Invo
          </h1>
          <p className="font-spline font-medium text-neutral-200 text-center">
            Built specifically for physical shops, Papa’s Invo combines advanced financial logic with hands-on operational experience. It simplifies store management, delivers precise business tracking, and gives owners the actionable clarity needed to scale to the next level.
          </p>
        </div>
        <section className="grid md:grid-cols-3 gap-6">
          <TitleCard
              title="Front Desk"
              description="Handle your friendly customer with our updated customer system no more line in front of your desk."
              image={frontDeskImg.src}
          />
          <TitleCard
              title="Storage Racks"
              description="Handel your stock using smart tools. Divide items to groups for easy to manage your inventory."
              image={storeRackImg.src}
          />
          <TitleCard
              title="Accountant & Tax"
              description="Most boring part of your business but with our tools and chart sit back let’s do it for you."
              image={accountingImg.src}
          />
        </section>
        <section className="flex items-center justify-center">
          <div className="flex items-center gap-10">
            <h2 className="anton-regular text-4xl tracking-wider text-white">
              Papa&apos;s Invo WorkBench
            </h2>
            <Link href={"/workbench"} className="rounded-lg bg-white px-4 py-2 text-black shadow-xl"> Enter </Link>
          </div>
        </section>
        <section className="flex flex-col gap-20">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-20 items-center justify-center w-full">
              <h2 className="text-5xl anton-regular tracking-wider text-white">Front Desk</h2>
            </div>
            <FeatureList sectionKey="frontDesk"/>
            <div className='flex items-center justify-center w-full'>
              <iframe id="ytplayer"
                      width="640"
                      height="360"
                      src="https://www.youtube.com/embed/YJH9vaGNA1M"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      frameBorder="0"></iframe>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-20 items-center justify-center w-full">
              <h2 className="text-5xl anton-regular tracking-wider text-white">Storage Racks</h2>
            </div>
            <FeatureList sectionKey="storageRacks" />
            <div className='flex items-center justify-center w-full'>
              <iframe id="ytplayer"
                      width="640"
                      height="360"
                      src="https://www.youtube.com/embed/UdFRSbunwVI"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      frameBorder="0"></iframe>
            </div>
          </div>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-20 items-center justify-center w-full">
              <h2 className="text-5xl anton-regular tracking-wider text-white">Accountant & Tax</h2>
            </div>
            <FeatureList sectionKey="accounting" />
            <div className='flex items-center justify-center w-full'>
              <iframe id="ytplayer"
                      width="640"
                      height="360"
                      src="https://www.youtube.com/embed/aREJfpJanh0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      frameBorder="0"></iframe>
            </div>
          </div>
        </section>
      </main>
  )
}