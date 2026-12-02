import { useLayoutEffect, useRef } from "react";

export function useScrollReveal(revision) {
    const root = useRef(null);
    useLayoutEffect(() => {
        if (!("IntersectionObserver" in window)) return;
        const observer = new IntersectionObserver(entries => {
            for (const { target, isIntersecting } of entries) {
                if (isIntersecting) {
                    target.dataset.reveal = "shown";
                    observer.unobserve(target);
                }
            }
        });
        root.current.querySelectorAll('[data-reveal]:not([data-reveal="shown"])').forEach(element => {
            element.dataset.reveal = "waiting";
            observer.observe(element);
        });
        return () => observer.disconnect();
    }, [revision]);
    return root;
}
