import { JSX } from "react";
import DownloadCard from "@/compontent/DownloadCard";
import PapasInvoImg from "@/app/assets/papas_inov_logo.webp";
import PapasInvoWorkBenchImg from "@/app/assets/papas_invo_workbench_logo.webp";

interface GitHubRelease {
    tag_name: string;
    name: string;
    html_url: string;
}

async function getLatestRelease(): Promise<GitHubRelease | null> {
    try {
        const res = await fetch("https://api.github.com/repos/RaidenNet/PapasInvo-application-releasee/releases/latest", {
            next: { revalidate: 3600 }, // Revalidates cache every 1 hour
            headers: {
                "Accept": "application/vnd.github+json",
            },
        });
        if (!res.ok) return null;
        return res.json();
    } catch (error) {
        console.error("Failed to fetch GitHub release:", error);
        return null;
    }
}

export default async function DownloadPage(): Promise<JSX.Element> {
    const release = await getLatestRelease();

    // Fallback values if the API fails or no release exists yet
    const latestVersion = release ? release.tag_name || release.name : "Latest Release";
    const downloadUrl = release ? release.html_url : "https://github.com/RaidenNet/PapasInvo-application-releasee/releases/latest";

    return (
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12 flex flex-col gap-10">
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                <DownloadCard
                    title="Papa's Invo"
                    image={PapasInvoImg.src}
                    description='Most boring part of your business but with our tools and chart sit back let’s do it for you.'
                    downloadUrl={downloadUrl}
                    latestVersion={latestVersion}
                />
                <DownloadCard
                    title="Papa's Invo WorkBench"
                    image={PapasInvoWorkBenchImg.src}
                    description='Most boring part of your business but with our tools and chart sit back let’s do it for you.'
                    downloadUrl={downloadUrl}
                    latestVersion={latestVersion}
                />
            </div>
        </main>
    );
}