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
        <section ref={sectionRef} className="director-poster" aria-labelledby="poster-title" aria-describedby="poster-credit">
            <div className="poster-sheet">
                <div className="poster-caption poster-byline">
                    <span lang="en">Wookhwan Woo</span><i aria-hidden="true" /><span>2026</span>
                </div>
                <div className="poster-art">
                    <PosterTitle />
                </div>
                <div id="poster-credit" className="poster-caption">
                    <span lang="ko">우욱환 · AI 비주얼 디렉터</span><i aria-hidden="true" /><span lang="en">Film &amp; Motion</span>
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
