import React, {JSX} from "react";

export default function DocPage(): JSX.Element {
    return (
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-10">
            <div className="flex flex-col items-start gap-10">
                <h1 className="text-4xl font-passion-bold tracking-wider text-white text-center">
                    How to setup account
                </h1>
                <p className="font-inter font-normal text-gray-50">
                    Exploring your personal preferences on your own terms is far safer than involving outside individuals who demand vulnerable arrangements. However, prioritizing your physical health and ensuring you can always free yourself safely should be your top priority. If you ever experience physical pain or medical symptoms from a device, please seek care from a medical professional.
                </p>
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
        </main>
    )
}