"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import PortfolioImage from "@/components/PortfolioImage";
import { useStore } from "@/components/State";
import videos from "../../videos.json";
import interviews from "../../interviews.json";

function VideoCard({ id, title, youtubeLabel, playLabel }: { id: string; title: string; youtubeLabel: string; playLabel: string }) {
    const [playing, setPlaying] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const player = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        if (playing) player.current?.focus({ preventScroll: true });
    }, [playing]);

    return (
        <article className="video-card">
            <div className="video-frame">
                {playing ? (
                    <>
                        {!loaded && <span className="media-spinner" aria-hidden="true" />}
                        <iframe
                            ref={player}
                            data-loaded={loaded}
                            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
                            title={title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            onLoad={() => setLoaded(true)}
                        />
                    </>
                ) : (
                    <button className="video-poster" type="button" aria-label={`${playLabel} ${title}`} onClick={() => setPlaying(true)}>
                        <PortfolioImage src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" sizes="(max-width: 640px) 100vw, 48vw" unoptimized />
                        <span className="video-play"><FiPlay aria-hidden="true" /></span>
                    </button>
                )}
            </div>
            <div className="video-card-info">
                <h3>{title}</h3>
                <a className="text-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" aria-label={`${youtubeLabel} · ${title}`}>
                    YouTube <FiArrowUpRight aria-hidden="true" />
                </a>
            </div>
        </article>
    );
}

export default function VideosPage() {
    const hu = useStore((state) => state.language === "hun");
    const sections = [
        { id: "performances", title: hu ? "Előadások" : "Performances", label: hu ? "Videó" : "Video", data: videos },
        { id: "interviews", title: hu ? "Interjúk" : "Interviews", label: hu ? "Interjú" : "Interview", data: interviews },
    ];

    return (
        <div className="shell interior-page page-enter">
            <header className="page-heading">
                <h1>{hu ? "Videók" : "Videos"}</h1>
            </header>
            {sections.map((section) => (
                <section key={section.id} className="video-section" aria-labelledby={section.id}>
                    <div className="section-heading">
                        <h2 id={section.id}>{section.title}</h2>
                    </div>
                    <div className="video-grid">
                        {section.data.map(({ video }, index) => (
                            <VideoCard
                                key={`${video}-${index}`}
                                id={video}
                                title={`${section.label} ${index + 1}`}
                                playLabel={hu ? "Lejátszás" : "Play"}
                                youtubeLabel={hu ? "Megtekintés a YouTube-on" : "Watch on YouTube"}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
