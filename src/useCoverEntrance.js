import { useLayoutEffect, useRef } from "react";
import portraitUrl from "./assets/director-reading.webp";

export function useCoverEntrance() {
    const siteRef = useRef(null);

    useLayoutEffect(() => {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const onCover = !location.hash || location.hash === "#top";
        if (!onCover || motion.matches || document.hidden || window.scrollY > 8) return;

        const site = siteRef.current;
        const started = performance.now();
        const events = new AbortController();
        const { signal } = events;
        site.dataset.coverIntro = "loading";

        function finish() {
            events.abort();
            delete site.dataset.coverIntro;
            site.style.removeProperty("--portrait-delay");
        }

        site.addEventListener("animationend", event => {
            if (event.animationName === "cover-land") finish();
        }, { signal });
        site.addEventListener("focusin", finish, { signal });
        window.addEventListener("scroll", () => {
            if (window.scrollY > 24) finish();
        }, { passive: true, signal });
        window.addEventListener("pagehide", finish, { signal });
        document.addEventListener("visibilitychange", finish, { signal });
        motion.addEventListener("change", finish, { signal });

        // Let the lettering and controls arrive even while the portrait is downloading.
        const portrait = new Image();
        portrait.src = portraitUrl;
        portrait.decode().then(() => {
            if (signal.aborted) return;
            const delay = Math.max(0, 240 - (performance.now() - started));
            site.style.setProperty("--portrait-delay", delay + "ms");
            site.dataset.coverIntro = "ready";
        }, () => { if (!signal.aborted) finish(); });

        return finish;
    }, []);

    return siteRef;
}
