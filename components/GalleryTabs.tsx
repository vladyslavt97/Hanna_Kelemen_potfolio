"use client";

import { useId, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import PortfolioImage from "./PortfolioImage";
import { useStore } from "./State";

const albums = [
    { key: "modelling", eng: "Modelling", hun: "Modellfotók" },
    { key: "films", eng: "Film", hun: "Film" },
    { key: "theater", eng: "Theatre", hun: "Színház" },
] as const;
const pageSize = 12;

type Props = {
    galleries: Record<(typeof albums)[number]["key"], string[]>;
};

export default function GalleryTabs({ galleries }: Props) {
    const language = useStore((state) => state.language);
    const hu = language === "hun";
    const [album, setAlbum] = useState<(typeof albums)[number]>(albums[0]);
    const [limit, setLimit] = useState(pageSize);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);
    const origin = useRef<HTMLButtonElement | null>(null);
    const touchStart = useRef<{ x: number; y: number } | null>(null);
    const gridId = useId();
    const viewerTitle = useId();
    const images = galleries[album.key];
    const label = album[language];
    const imageLabel = (index: number) => hu
        ? `${label}, ${index + 1}. fotó a(z) ${images.length} közül`
        : `${label} photo ${index + 1} of ${images.length}`;

    function move(step: number) {
        if (images.length < 2) return;
        setActiveIndex((index) => index === null ? null : (index + step + images.length) % images.length);
    }

    return (
        <div className="shell interior-page page-enter">
            <header className="page-heading">
                <h1>{hu ? "Galéria" : "Gallery"}</h1>
                <p>{hu ? "Modellfotók, film- és színházi felvételek." : "Modelling portraits, film stills, and theatre photography."}</p>
            </header>
            <div className="gallery-toolbar">
                <div className="gallery-filters" role="group" aria-label={hu ? "Albumok" : "Albums"}>
                    {albums.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            aria-pressed={album.key === item.key}
                            aria-controls={gridId}
                            onClick={() => {
                                setAlbum(item);
                                setLimit(pageSize);
                                setActiveIndex(null);
                            }}
                        >
                            {item[language]}
                        </button>
                    ))}
                </div>
                <p className="gallery-count" aria-live="polite">
                    {images.length} {hu ? "fotó" : images.length === 1 ? "photo" : "photos"}
                </p>
            </div>
            <div id={gridId} className="gallery-grid">
                {images.slice(0, limit).map((src, index) => (
                    <button
                        key={src}
                        type="button"
                        aria-label={imageLabel(index)}
                        aria-haspopup="dialog"
                        className="gallery-tile"
                        onClick={(event) => {
                            origin.current = event.currentTarget;
                            setActiveIndex(index);
                            dialog.current?.showModal();
                            closeButton.current?.focus();
                        }}
                    >
                        <PortfolioImage src={src} alt="" className="gallery-thumb" sizes="(max-width: 640px) 48vw, (max-width: 940px) 32vw, 24vw" />
                        <span className="gallery-zoom"><FiMaximize2 aria-hidden="true" /></span>
                    </button>
                ))}
                {images.length === 0 && <p className="empty-state">{hu ? "Ebben az albumban még nincsenek fotók." : "There are no photos in this album yet."}</p>}
            </div>
            {limit < images.length && (
                <div className="gallery-more">
                    <button type="button" className="button button-outline" onClick={() => setLimit((value) => value + pageSize)}>
                        {hu ? "További fotók" : "Load more photos"} <FiArrowRight aria-hidden="true" />
                    </button>
                </div>
            )}

            <dialog
                ref={dialog}
                className="lightbox"
                aria-labelledby={viewerTitle}
                onClose={() => {
                    if (origin.current) origin.current.focus({ preventScroll: true });
                    origin.current = null;
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
                onKeyDown={(event) => {
                    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                        event.preventDefault();
                        move(event.key === "ArrowLeft" ? -1 : 1);
                    }
                }}
            >
                <div className="lightbox-inner">
                    <div className="lightbox-header">
                        <h2 id={viewerTitle} className="eyebrow">{label}</h2>
                        <button ref={closeButton} type="button" className="icon-button" aria-label={hu ? "Fotó bezárása" : "Close photo"} onClick={() => dialog.current?.close()}>
                            <FiX aria-hidden="true" />
                        </button>
                    </div>
                    <div
                        className="lightbox-image"
                        onTouchStart={(event) => {
                            const { clientX, clientY } = event.touches[0];
                            touchStart.current = { x: clientX, y: clientY };
                        }}
                        onTouchEnd={(event) => {
                            const start = touchStart.current;
                            touchStart.current = null;
                            if (!start) return;
                            const x = event.changedTouches[0].clientX - start.x;
                            const y = event.changedTouches[0].clientY - start.y;
                            if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
                        }}
                    >
                        {activeIndex !== null && images[activeIndex] && (
                            <PortfolioImage src={images[activeIndex]} alt={imageLabel(activeIndex)} fit="contain" sizes="(max-width: 800px) 92vw, 900px" />
                        )}
                    </div>
                    <div className="lightbox-controls">
                        <button type="button" className="icon-button" aria-label={hu ? "Előző fotó" : "Previous photo"} disabled={images.length < 2} onClick={() => move(-1)}>
                            <FiArrowLeft aria-hidden="true" />
                        </button>
                        <p aria-live="polite">{(activeIndex ?? 0) + 1} / {images.length}</p>
                        <button type="button" className="icon-button" aria-label={hu ? "Következő fotó" : "Next photo"} disabled={images.length < 2} onClick={() => move(1)}>
                            <FiArrowRight aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </dialog>
        </div>
    );
}
