import { useEffect, useState } from "react";
import edits from "./data/highlights.json";

const motionPreference = "(prefers-reduced-motion: reduce)";

function timecode(seconds) {
    return [Math.floor(seconds / 60), Math.floor(seconds % 60)]
        .map(value => String(value).padStart(2, "0")).join(":");
}

export function FilmHighlights({ asset, title }) {
    const edit = edits[asset];
    const [playing, setPlaying] = useState(() => !window.matchMedia(motionPreference).matches);

    useEffect(() => {
        const preference = window.matchMedia(motionPreference);
        const update = () => setPlaying(!preference.matches);
        preference.addEventListener("change", update);
        return () => preference.removeEventListener("change", update);
    }, []);

    if (!edit) return null;
    const { width, height, starts } = edit;
    return (
        <section className="film-highlights" data-portrait={height > width} aria-label={title + " 하이라이트"}>
            <header className="film-highlights__bar">
                <h3>Highlights</h3>
                <button type="button" onClick={() => setPlaying(value => !value)}
                    aria-label={playing ? "하이라이트 일시정지" : "하이라이트 재생"}>
                    <i aria-hidden="true" data-playing={playing} />
                    {playing ? "일시정지" : "재생"}
                </button>
            </header>
            <div className="film-highlights__strip">
                {starts.map((seconds, index) => (
                    <figure key={seconds}>
                        <img src={`/media/highlights/${asset}/${index + 1}.${playing ? "gif" : "webp"}`}
                            width={width} height={height} loading="lazy" decoding="async"
                            alt={title + " " + timecode(seconds) + " 장면"} />
                        <figcaption>{timecode(seconds)}</figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}
