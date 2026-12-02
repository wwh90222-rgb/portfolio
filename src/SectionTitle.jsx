import lettering from "./data/sectionLettering.json";

export function SectionTitle({ lines, ...props }) {
    return (
        <h2 {...props} lang="en">
            <span className="sr-only">{lines.join(" ")}</span>
            {lines.map(line => {
                const { path, width, viewBox } = lettering[line];
                return (
                    <svg key={line} className="section-title-line" aria-hidden="true" focusable="false"
                        viewBox={viewBox} width={width / 1000 + "em"} fill="currentColor">
                        <path d={path} />
                    </svg>
                );
            })}
        </h2>
    );
}
