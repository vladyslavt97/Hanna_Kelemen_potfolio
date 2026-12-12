"use client";

import Link from "next/link";
import LanguageSwitch from "./LanguageSwitch";
import Navigation from "./Navigation";
import { useStore } from "./State";

export default function Header() {
    const isHungarian = useStore((state) => state.language === "hun");

    return (
        <header className="site-header">
            <div className="shell header-inner">
                <a className="skip-link" href="#main-content">
                    {isHungarian ? "Ugrás a tartalomra" : "Skip to content"}
                </a>
                <Link href="/" className="wordmark">
                    <span className="wordmark-monogram" aria-hidden="true">HK</span>
                    {isHungarian ? "Kelemen Hanna" : "Hanna Kelemen"}
                </Link>
                <div className="header-controls">
                    <LanguageSwitch />
                    <Navigation />
                </div>
            </div>
        </header>
    );
}
