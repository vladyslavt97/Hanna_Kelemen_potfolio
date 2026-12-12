"use client";

import { useEffect } from "react";
import { useStore, type Language } from "./State";

const storageKey = "hanna-portfolio-language";
const options = [
    { value: "eng", label: "EN", name: "English", lang: "en" },
    { value: "hun", label: "HU", name: "Magyar", lang: "hu" },
] as const;

export default function LanguageSwitch() {
    const language = useStore((state) => state.language);
    const setLanguage = useStore((state) => state.setLanguage);

    useEffect(() => {
        let preference: string | null = null;
        try {
            preference = window.localStorage.getItem(storageKey);
        } catch {
            // Language selection is also available when browser storage is disabled.
        }
        if (preference === "eng" || preference === "hun") {
            setLanguage(preference);
        } else if (navigator.language.toLowerCase().split("-")[0] === "hu") {
            setLanguage("hun");
        }
    }, [setLanguage]);

    useEffect(() => {
        document.documentElement.lang = language === "hun" ? "hu" : "en";
    }, [language]);

    function chooseLanguage(value: Language) {
        setLanguage(value);
        try {
            window.localStorage.setItem(storageKey, value);
        } catch {
            // The chosen language still applies to the current session.
        }
    }

    return (
        <div className="language-switch" role="group" aria-label={language === "hun" ? "Nyelv" : "Language"}>
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    lang={option.lang}
                    aria-label={option.name}
                    aria-pressed={language === option.value}
                    onClick={() => chooseLanguage(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}
