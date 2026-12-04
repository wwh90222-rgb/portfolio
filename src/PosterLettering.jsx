import lettering from "./data/posterLettering.json";
import readingPortrait from "./assets/director-reading.webp";

const layout = [
    { letter: "P", x: 0, y: 65, width: 91, height: 197, delay: 65, tilt: -5 },
    { letter: "F", x: 0, y: 290, width: 91, height: 197, delay: 135, tilt: -4 },
    { letter: "O", x: 116, y: 65, width: 215, height: 423, delay: 0, tilt: -2 },
    { letter: "R", x: 524, y: 65, width: 96, height: 197, delay: 120, tilt: 4 },
    { letter: "T", x: 654, y: 65, width: 176, height: 197, delay: 205, tilt: 5 },
    { letter: "L", x: 524, y: 290, width: 88, height: 197, delay: 180, tilt: -3 },
    { letter: "I", x: 648, y: 290, width: 52, height: 197, delay: 250, tilt: -4 },
    { letter: "O", x: 737, y: 288, width: 93, height: 201, delay: 310, tilt: 5 },
];

export function PosterTitle() {
    return (
        <div className="poster-title">
            <h1 id="poster-title" className="sr-only" lang="en">Portfolio</h1>
            <svg viewBox="0 0 830 510" fill="currentColor" focusable="false" role="img"
                aria-label="PORTFOLIO의 큰 O에 기대어 주황색 책을 읽는 우욱환 캐릭터">
                {layout.map(({ letter, x, y, width, height, delay, tilt }) => (
                    <svg key={x + "-" + y} x={x} y={y} width={width} height={height}
                        viewBox={lettering[letter].viewBox} preserveAspectRatio="none" overflow="visible">
                        <path className="cover-glyph" d={lettering[letter].path}
                            style={{ "--beat": delay + "ms", "--tilt": tilt + "deg" }} />
                    </svg>
                ))}
                <image className="cover-character" href={readingPortrait} x={212.978} y={-99.0475}
                    width={395.495} height={593.2425} />
                <g transform="translate(225 65)" aria-hidden="true">
                    <path className="cover-impact" opacity="0" d="M-9 -12l-5 -8 M-14 -4l-9 -2 M0 -15l1 -7"
                        fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
                </g>
            </svg>
        </div>
    );
}
