import { create } from "zustand";

export type Language = "eng" | "hun";

type SiteState = {
    language: Language;
    setLanguage: (language: Language) => void;
};

export const useStore = create<SiteState>((set) => ({
    language: "eng",
    setLanguage: (language) => set({ language }),
}));
