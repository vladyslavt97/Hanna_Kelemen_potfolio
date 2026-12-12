"use client";

import EngBio from "@/components/EngBio";
import HunBio from "@/components/HunBio";
import PortfolioImage from "@/components/PortfolioImage";
import { useStore } from "@/components/State";
import { CV_URL } from "@/lib/portfolio";
import { FiArrowUpRight } from "react-icons/fi";

export default function BiographyPage() {
    const hu = useStore((state) => state.language === "hun");

    return (
        <div className="shell interior-page page-enter">
            <header className="page-heading">
                <h1>{hu ? "Életrajz" : "Biography"}</h1>
            </header>
            <div className="bio-grid">
                <aside className="bio-aside">
                    <PortfolioImage
                        src="/hanna.jpeg"
                        alt={hu ? "Kelemen Hanna fekete-fehér portréja" : "Black-and-white portrait of Hanna Kelemen"}
                        sizes="(max-width: 640px) 100vw, (max-width: 960px) 38vw, 360px"
                        className="bio-portrait"
                        priority
                    />
                    <a className="text-link" href={CV_URL} target="_blank" rel="noopener noreferrer">
                        {hu ? "Önéletrajz megtekintése" : "View acting CV"} <FiArrowUpRight aria-hidden="true" />
                    </a>
                </aside>
                {hu ? <HunBio /> : <EngBio />}
            </div>
        </div>
    );
}
