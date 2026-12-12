"use client";

import Image from "next/image";
import { useState } from "react";
import { FiImage } from "react-icons/fi";
import { useStore } from "./State";

type Props = {
    src: string;
    alt: string;
    sizes: string;
    className?: string;
    priority?: boolean;
    unoptimized?: boolean;
    fit?: "cover" | "contain";
};

export default function PortfolioImage(props: Props) {
    return <ImageFrame key={props.src} {...props} />;
}

function ImageFrame({ src, alt, sizes, className = "", priority, unoptimized, fit = "cover" }: Props) {
    const isHungarian = useStore((state) => state.language === "hun");
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    return (
        <div className={`media-frame ${className}`} data-status={status} aria-busy={status === "loading"}>
            {status !== "error" && (
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    unoptimized={unoptimized}
                    className={`media-image media-image--${fit}`}
                    onLoadingComplete={() => setStatus("ready")}
                    onError={() => setStatus("error")}
                />
            )}
            {status === "loading" && <span className="media-spinner" aria-hidden="true" />}
            {status === "error" && (
                <span className="media-fallback" role="status">
                    <FiImage aria-hidden="true" />
                    {isHungarian ? "A kép nem érhető el" : "Image unavailable"}
                </span>
            )}
        </div>
    );
}
