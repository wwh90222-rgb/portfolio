import { useId, useLayoutEffect, useRef, useState } from "react";
import { FilmHighlights } from "./FilmHighlights";
import "./project-modal.css";

const defaultContributions = [
    { label: "Direction", value: 100 },
    { label: "Editing", value: 50 },
    { label: "VFX", value: 30 },
];

export function ProjectModal({ project, onClose }) {
    const dialogRef = useRef(null);
    const closeRef = useRef(null);
    const titleId = useId();
    const [filmIndex, setFilmIndex] = useState(0);
    const films = project.films ?? [];
    const film = films[filmIndex];
    const reference = film?.youtubeId
        ? { label: "유튜브 원본 보기", url: `https://www.youtube.com/watch?v=${film.youtubeId}` }
        : project.reference;
    const vertical = film ? Boolean(film.vertical) : project.aspect === "vertical";

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const opener = document.activeElement;
        dialog.showModal();
        closeRef.current.focus({ preventScroll: true });
        return () => {
            if (dialog.open) dialog.close();
            const target = opener instanceof HTMLElement && opener !== document.body && opener.isConnected
                ? opener : document.querySelector('a[href="#works"]');
            target?.focus({ preventScroll: true });
        };
    }, []);

    return (
        <dialog ref={dialogRef} className="project-sheet" aria-modal="true" aria-labelledby={titleId}
            onCancel={event => { event.preventDefault(); onClose(); }}
            onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
            <header className="project-sheet__bar">
                <div className="project-sheet__category">
                    <span>{project.category}</span>
                    {project.format && <span className="project-sheet__format">{project.format}</span>}
                </div>
                <button ref={closeRef} type="button" onClick={onClose}
                    className="project-sheet__close" aria-label="작품 닫기">
                    닫기<span className="project-sheet__cross" aria-hidden="true" />
                </button>
            </header>

            <div className="project-sheet__body">
                <div className="project-sheet__media">
                    <div className="project-sheet__screen" data-vertical={vertical}>
                        {film ? (
                            <video key={film.src} src={film.src} poster={film.poster}
                                aria-label={project.title + " " + film.title}
                                controls playsInline preload="metadata" />
                        ) : project.youtubeId ? (
                            <iframe src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&modestbranding=1&rel=0`}
                                title={project.title} allowFullScreen
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
                        ) : (
                            <p>Video Stream Unavailable</p>
                        )}
                    </div>
                    <FilmHighlights asset={film ? film.file.replace(/\.mp4$/, "") : project.youtubeId}
                        title={films.length > 1 ? project.title + " " + film.title : project.title} />
                </div>
                <div className="project-sheet__info">
                    <h2 id={titleId}>{project.title}</h2>
                    <p className="project-sheet__client">{project.client}</p>
                    {project.introduction?.length > 0 && (
                        <div className="project-sheet__intro">
                            {project.introduction.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                            {film?.introduction && <p>{film.introduction}</p>}
                            {reference && (
                                <a className="project-sheet__source" href={reference.url}
                                    target="_blank" rel="noopener noreferrer">
                                    {reference.label} <span aria-hidden="true">↗</span>
                                </a>
                            )}
                        </div>
                    )}

                    {films.length > 1 && (
                        <div className="project-sheet__film-list" role="group" aria-label="영상 선택">
                            {films.map((item, index) => (
                                <button key={item.file} type="button" aria-pressed={index === filmIndex}
                                    onClick={() => setFilmIndex(index)} className="project-sheet__film">
                                    <span>{item.title}</span><span>{item.duration}</span>
                                </button>
                            ))}
                        </div>
                    )}
                    {films.length === 1 && (
                        <p className="project-sheet__single-film">
                            <span>{film.title}</span><span>{film.duration}</span>
                        </p>
                    )}
                    {!film && (
                        <>
                            <div className="project-sheet__credit">
                                <h3>Role</h3>
                                <p>{project.role || "Director / Editor / VFX"}</p>
                            </div>
                            <div className="project-sheet__credits">
                                <h3>Work Breakdown</h3>
                                <dl>
                                    {(project.contributions || defaultContributions).map(item => (
                                        <div key={item.label} className="project-sheet__contribution">
                                            <dt>{item.label}</dt><dd>{item.value}%</dd>
                                            <i aria-hidden="true" style={{ "--share": item.value + "%" }} />
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </dialog>
    );
}
