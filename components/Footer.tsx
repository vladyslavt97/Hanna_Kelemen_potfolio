"use client";

import { useEffect, useRef, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { FiArrowUpRight, FiCheck, FiCopy, FiFacebook, FiHeart, FiInstagram } from "react-icons/fi";
import { CONTACT_EMAIL, GLASGOW_FUNDRAISER, INSTAGRAM_URL } from "@/lib/portfolio";
import { useStore } from "./State";

export default function Footer({ year }: { year: number }) {
    const hu = useStore((state) => state.language === "hun");
    const [copied, setCopied] = useState(false);
    const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const copyLabel = hu ? "E-mail-cím másolása" : "Copy email address";

    useEffect(() => () => clearTimeout(reset.current), []);

    return (
        <footer className="site-footer">
            <div className="shell">
                <div className="footer-main">
                    <div>
                        <h2>{hu ? "Kapcsolat" : "Find me"}</h2>
                        <div className="footer-email">
                            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                            <CopyToClipboard
                                text={CONTACT_EMAIL}
                                onCopy={(_, success) => {
                                    if (!success) return;
                                    setCopied(true);
                                    clearTimeout(reset.current);
                                    reset.current = setTimeout(() => setCopied(false), 1800);
                                }}
                            >
                                <button type="button" className="icon-button" aria-label={copyLabel} title={copyLabel}>
                                    {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                                </button>
                            </CopyToClipboard>
                            <span className="sr-only" role="status">{copied && (hu ? "Másolva" : "Copied")}</span>
                        </div>
                    </div>
                    <div className="footer-socials" role="group" aria-label={hu ? "Közösségi oldalak" : "Social links"}>
                        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                            <FiInstagram aria-hidden="true" /> Instagram <FiArrowUpRight aria-hidden="true" />
                        </a>
                        <a href="https://www.facebook.com/hanna.kelemen.71" target="_blank" rel="noopener noreferrer">
                            <FiFacebook aria-hidden="true" /> Facebook <FiArrowUpRight aria-hidden="true" />
                        </a>
                        {GLASGOW_FUNDRAISER.visible && (
                            <a href={GLASGOW_FUNDRAISER.url} target="_blank" rel="noopener noreferrer">
                                <FiHeart aria-hidden="true" /> GoFundMe <FiArrowUpRight aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
                <p className="footer-credit">© {year} {hu ? "Kelemen Hanna" : "Hanna Kelemen"}</p>
            </div>
        </footer>
    );
}
