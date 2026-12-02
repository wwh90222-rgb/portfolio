import { useLayoutEffect, useRef, useState } from "react";
import { layoutGallery } from "./galleryLayout";
import { useScrollReveal } from "./useScrollReveal";
import { SectionTitle } from "./SectionTitle";
import "./work-archive.css";

function WorkCard({ item, index, onOpenProject }) {
    const { project, width, height } = item;
    const titleId = `gallery-title-${project.id}`;
    const clientId = `gallery-client-${project.id}`;
    return (
        <article className="archive-card" data-reveal="" style={{ "--ratio": width / height, "--delay": index * 36 + "ms" }}>
            <h3>
                <button type="button" className="archive-tile" aria-haspopup="dialog"
                    aria-labelledby={titleId} aria-describedby={clientId} onClick={() => onOpenProject(project)}>
                    <img src={project.thumb} alt="" width={width} height={height}
                        loading="lazy" decoding="async" />
                    <span className="archive-caption">
                        <span className="archive-credit">
                            <span id={clientId} className="archive-client">{project.client}</span>
                            <span id={titleId} className="archive-title">{project.title}</span>
                        </span>
                        <span className="archive-play" aria-hidden="true" />
                    </span>
                </button>
            </h3>
        </article>
    );
}

export function WorkArchive({ categories, projects, activeTab, onTabChange, onOpenProject }) {
    const listRef = useRef(null);
    const [width, setWidth] = useState(960);
    const sectionRef = useScrollReveal(activeTab + width);
    useLayoutEffect(() => {
        const list = listRef.current;
        const measure = () => setWidth(Math.max(1, list.clientWidth));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(list);
        return () => observer.disconnect();
    }, []);
    const selectedProjects = projects.filter(project => project.category === activeTab);
    const gap = Math.max(8, Math.min(18, Math.round(width * .014)));
    const rows = layoutGallery(selectedProjects, width, gap);

    return (
        <section ref={sectionRef} id="works" className="folio-section work-archive" aria-labelledby="works-title">
            <div className="folio-shell">
                <header className="archive-heading" data-reveal="">
                    <SectionTitle id="works-title" lines={["Works"]} />
                    <span className="archive-heading-rule" aria-hidden="true" />
                    <p role="status" className="archive-count">
                        <span>{selectedProjects.length}</span> {selectedProjects.length === 1 ? "project" : "projects"}
                    </p>
                </header>
                <div className="archive-filters" role="group" aria-label="작품 카테고리" data-reveal="">
                    {categories.map(category => (
                        <button key={category} type="button" aria-pressed={category === activeTab}
                            aria-controls="archive-list" onClick={() => onTabChange(category)}>
                            {category}
                        </button>
                    ))}
                </div>
                <div ref={listRef} id="archive-list" className="archive-list" style={{ "--gallery-gap": gap + "px" }}>
                    {rows.map(row => (
                        <div className="archive-row" data-stack={row.stack} key={row.items[0].project.id}
                            style={{ gridTemplateColumns: row.columns.map(ratio => `minmax(0, ${ratio}fr)`).join(" ") }}>
                            {row.items.map((item, index) => (
                                <WorkCard key={item.project.id} item={item} index={index} onOpenProject={onOpenProject} />
                            ))}
                        </div>
                    ))}
                    {selectedProjects.length === 0 && <p>이 카테고리에는 등록된 작품이 없습니다.</p>}
                </div>
            </div>
        </section>
    );
}
