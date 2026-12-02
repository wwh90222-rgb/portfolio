import lettering from "./data/posterLettering.json";
import readingPortrait from "./assets/director-reading.webp";

const layout = [
    { letter: "P", x: 0, y: 65, width: 91, height: 197 },
    { letter: "F", x: 0, y: 290, width: 91, height: 197 },
    { letter: "O", x: 116, y: 65, width: 215, height: 423 },
    { letter: "R", x: 524, y: 65, width: 96, height: 197 },
    { letter: "T", x: 654, y: 65, width: 176, height: 197 },
    { letter: "L", x: 524, y: 290, width: 88, height: 197 },
    { letter: "I", x: 648, y: 290, width: 52, height: 197 },
    { letter: "O", x: 737, y: 288, width: 93, height: 201 },
];

export function PosterTitle() {
    return (
        <div className="poster-title">
            <h1 id="poster-title" className="sr-only" lang="en">Portfolio</h1>
            <svg viewBox="0 0 830 510" fill="currentColor" focusable="false" role="img"
                aria-label="PORTFOLIO의 큰 O에 기대어 주황색 책을 읽는 우욱환 캐릭터">
                {layout.map(({ letter, x, y, width, height }) => (
                    <svg key={x + "-" + y} x={x} y={y} width={width} height={height}
                        viewBox={lettering[letter].viewBox} preserveAspectRatio="none" overflow="visible">
                        <path d={lettering[letter].path} />
                    </svg>
                ))}
                <image href={readingPortrait} x={212.978} y={-99.0475} width={395.495} height={593.2425} />
            </svg>
        </div>
    );
}
