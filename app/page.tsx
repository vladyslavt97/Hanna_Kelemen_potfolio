"use client";

import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiPlay } from "react-icons/fi";
import PortfolioImage from "@/components/PortfolioImage";
import { useStore } from "@/components/State";
import { ARTICLE_URL, CV_URL, GLASGOW_FUNDRAISER } from "@/lib/portfolio";

export default function Home() {
    const hu = useStore((state) => state.language === "hun");

    return (
        <div className="shell home-page page-enter">
            <section className="home-hero" aria-labelledby="home-title">
                <div className="hero-copy">
                    <p className="eyebrow hero-role"><span />{hu ? "Színésznő és énekes" : "Actress & singer"}</p>
                    <h1 id="home-title" className="hero-title">
                        {hu ? "Kelemen" : "Hanna"} <em>{hu ? "Hanna" : "Kelemen"}</em>
                    </h1>
                    <p className="hero-description">
                        {hu
                            ? "Magyar színésznő és énekes a film, a színház és a zene világában."
                            : "Hungarian actress and singer working across film, theatre, and music."}
                    </p>
                    <div className="hero-actions">
                        <Link className="button button-primary" href="/videos">
                            <FiPlay aria-hidden="true" /> {hu ? "Videók" : "Watch videos"}
                        </Link>
                        <a className="button button-outline" href={CV_URL} target="_blank" rel="noopener noreferrer">
                            {hu ? "Önéletrajz" : "View CV"} <FiArrowUpRight aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <PortfolioImage
                    className="hero-portrait"
                    src="/1.jpg"
                    alt={hu ? "Kelemen Hanna portréja" : "Portrait of Hanna Kelemen"}
                    sizes="(max-width: 720px) 100vw, (max-width: 1360px) 49vw, 630px"
                    priority
                />
            </section>

            <section className="home-work" aria-labelledby="work-title">
                <div className="section-heading">
                    <h2 id="work-title">{hu ? "A színpadon és a vásznon" : "Stage & screen"}</h2>
                    <Link href="/gallery" className="text-link">
                        {hu ? "Teljes galéria" : "View gallery"} <FiArrowRight aria-hidden="true" />
                    </Link>
                </div>
                <div className="home-work-grid">
                    <Link href="/biography" className="work-link">
                        <PortfolioImage src="/hanna.jpeg" alt="" className="work-image work-image--bio" sizes="(max-width: 640px) 100vw, 53vw" />
                        <span className="work-label">
                            {hu ? "Életrajz" : "Biography"} <FiArrowUpRight aria-hidden="true" />
                        </span>
                    </Link>
                    <Link href="/gallery" className="work-link">
                        <PortfolioImage src="/gallery/films/13.jpg" alt="" className="work-image" sizes="(max-width: 640px) 100vw, 44vw" />
                        <span className="work-label">
                            {hu ? "Fotók" : "Photography"} <FiArrowUpRight aria-hidden="true" />
                        </span>
                    </Link>
                </div>
            </section>

            <div className="home-notes">
                <section className="home-note">
                    <p className="eyebrow">{hu ? "Sajtó" : "Press"}</p>
                    <h2>{hu ? "Elkezdődött a Majdnem menyasszony forgatása" : "Filming begins on Almost a Bride"}</h2>
                    <a className="text-link" href={ARTICLE_URL} target="_blank" rel="noopener noreferrer">
                        {hu ? "Cikk a Kultúra.hu-n" : "Read on Kultúra.hu"} <FiArrowUpRight aria-hidden="true" />
                    </a>
                </section>
                {GLASGOW_FUNDRAISER.visible && (
                    <section className="home-note home-note--pink">
                        <p className="eyebrow">{hu ? "Adománygyűjtés" : "Fundraiser"}</p>
                        <h2>{hu ? "Tanulmányaim támogatása Glasgow-ban" : "Support my studies in Glasgow"}</h2>
                        <a className="text-link" href={GLASGOW_FUNDRAISER.url} target="_blank" rel="noopener noreferrer">
                            {hu ? "Támogatás a GoFundMe-n" : "Donate on GoFundMe"} <FiArrowUpRight aria-hidden="true" />
                        </a>
                    </section>
                )}
            </div>
        </div>
    );
}
