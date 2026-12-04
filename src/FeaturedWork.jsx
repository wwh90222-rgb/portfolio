import { useEffect, useRef } from "react";
import { PosterTitle } from "./PosterLettering";
import "./featured-work.css";

export function DirectorPoster({ onNavigate, onVisibilityChange }) {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            onVisibilityChange(entry.isIntersecting);
        }, { rootMargin: "-72px 0px 0px" });
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [onVisibilityChange]);

    return (
        <section ref={sectionRef} className="director-poster" aria-labelledby="poster-title" aria-describedby="poster-roles poster-credit">
            <div className="poster-sheet">
                <div id="poster-roles" className="poster-caption poster-roles" lang="en">
                    <span>AI VISUAL DIRECTOR</span>
                    <i aria-hidden="true" />
                    <span>MOTION DESIGNER</span>
                </div>
                <div className="poster-art">
                    <PosterTitle />
                </div>
                <div id="poster-credit" className="poster-caption" lang="en">
                    <i aria-hidden="true" />
                    <span>WOOKHWAN WOO</span>
                    <i aria-hidden="true" />
                </div>
            </div>
            <div className="poster-foot">
                <a href="#works" className="poster-control poster-works" onClick={event => onNavigate(event, "#works")}>
                    작업 보기 <span aria-hidden="true">↘</span>
                </a>
            </div>
        </section>
    );
}
