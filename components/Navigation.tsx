"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { CONTACT_EMAIL } from "@/lib/portfolio";
import { useStore } from "./State";

const links = [
    { href: "/", eng: "Home", hun: "Kezdőlap" },
    { href: "/biography", eng: "Biography", hun: "Életrajz" },
    { href: "/gallery", eng: "Gallery", hun: "Galéria" },
    { href: "/videos", eng: "Videos", hun: "Videók" },
] as const;

export default function Navigation() {
    const language = useStore((state) => state.language);
    const pathname = usePathname();
    const drawer = useRef<HTMLDialogElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const lastPath = useRef(pathname);
    const isHungarian = language === "hun";

    useEffect(() => {
        if (lastPath.current !== pathname) {
            if (drawer.current?.open) drawer.current.close();
            lastPath.current = pathname;
        }
    }, [pathname]);

    return (
        <>
            <button
                ref={trigger}
                type="button"
                className="menu-trigger"
                aria-haspopup="dialog"
                aria-controls="site-menu"
                onClick={() => {
                    drawer.current?.showModal();
                    closeButton.current?.focus();
                }}
            >
                {isHungarian ? "Menü" : "Menu"}
                <FiMenu aria-hidden="true" />
            </button>
            <dialog
                ref={drawer}
                id="site-menu"
                className="site-menu"
                aria-labelledby="site-menu-title"
                onClose={() => trigger.current?.focus({ preventScroll: true })}
                onClick={(event) => {
                    if (event.target === event.currentTarget) drawer.current?.close();
                }}
            >
                <div className="site-menu-inner">
                    <div className="site-menu-top">
                        <h2 className="eyebrow" id="site-menu-title">
                            {isHungarian ? "Menü" : "Menu"}
                        </h2>
                        <button
                            ref={closeButton}
                            type="button"
                            className="icon-button"
                            aria-label={isHungarian ? "Menü bezárása" : "Close menu"}
                            onClick={() => drawer.current?.close()}
                        >
                            <FiX aria-hidden="true" />
                        </button>
                    </div>
                    <nav aria-labelledby="site-menu-title">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={pathname === link.href ? "page" : undefined}
                                onClick={(event) => {
                                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                                        drawer.current?.close();
                                    }
                                }}
                            >
                                {link[language]}
                                <FiArrowUpRight aria-hidden="true" />
                            </Link>
                        ))}
                    </nav>
                    <a className="site-menu-contact" href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL} <FiArrowUpRight aria-hidden="true" />
                    </a>
                </div>
            </dialog>
        </>
    );
}
