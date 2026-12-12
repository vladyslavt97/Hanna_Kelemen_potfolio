"use client";

import { FiArrowUpRight } from "react-icons/fi";
import PortfolioImage from "@/components/PortfolioImage";
import { useStore } from "@/components/State";
import { INSTAGRAM_URL } from "@/lib/portfolio";

export default function BehindTheScenesPage() {
    const hu = useStore((state) => state.language === "hun");

    return (
        <div className="shell interior-page page-enter">
            <header className="page-heading">
                <h1>{hu ? "A kulisszák mögött" : "Behind the scenes"}</h1>
                <p>{hu ? "Hanna Kelemen az Instagramon." : "Follow Hanna Kelemen on Instagram."}</p>
            </header>
            <div className="social-profile">
                <PortfolioImage
                    src="/avatar.jpeg"
                    alt={hu ? "Kelemen Hanna Instagram-profilképe" : "Hanna Kelemen’s Instagram profile photo"}
                    className="social-avatar"
                    sizes="88px"
                    priority
                />
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="button button-primary">
                    @hanna_kelemen_ <FiArrowUpRight aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}
