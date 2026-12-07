const mediaBase = (import.meta.env.VITE_FEATURED_MEDIA_BASE || "/media/featured").replace(/\/+$/, "");
const posterBase = "/media/posters";

const projects = [
    {
        slug: "posco-rare-gas",
        title: "희귀가스 MV",
        client: "POSCO",
        category: "AI CONTENTS",
        priority: true,
        format: "뮤직비디오 · 쇼츠",
        introduction: [
            "제철소의 공기분리장치(ASU, Air Separation Unit)에서 태어난 제논, 네온, 크립톤. POSCO AIR SOLUTION에서 만난 셋은 고순도 희귀가스로 거듭나 밴드를 결성합니다.",
            "반도체부터 우주항공까지, 첨단산업 곳곳이 이들의 무대입니다. 뮤직비디오는 세 멤버의 모험을 따라가며 해외 의존도가 높은 희귀가스의 국내 공급망을 다져 가는 포스코의 이야기를 들려줍니다.",
        ],
        films: [
            { title: "뮤직비디오", file: "rare-gas.mp4", poster: "rare-gas.webp", duration: "2:55" },
            { title: "쇼츠 1", file: "rare-gas-short-1.mp4", poster: "rare-gas-square.webp", duration: "0:27", vertical: true },
            { title: "쇼츠 2", file: "rare-gas-short-2.mp4", poster: "rare-gas-square.webp", duration: "0:41", vertical: true },
        ],
    },
    {
        slug: "samsung-directors-cut",
        title: "디렉터스컷 EP.02",
        client: "삼성물산",
        category: "AI CONTENTS",
        priority: true,
        films: [{ title: "본편", file: "directors-cut.mp4", poster: "directors-cut.webp", duration: "2:39" }],
    },
    {
        slug: "posco-horuru",
        title: "나를 지키는 스틸버디 호루루",
        client: "POSCO",
        category: "AI CONTENTS",
        priority: true,
        films: [{ title: "본편", file: "horuru.mp4", poster: "horuru.webp", duration: "3:51" }],
    },
    {
        slug: "lg-do-good-trip",
        title: "Do Good Trip",
        client: "LG Global",
        category: "AI CONTENTS",
        priority: true,
        films: [{ title: "본편", file: "do-good-trip.mp4", poster: "do-good-trip.webp", duration: "1:07", vertical: true }],
    },
    {
        slug: "posco-steel-evolution",
        title: "강철의 진화 EP.02",
        client: "POSCO",
        category: "YOUTUBE CONTENTS",
        priority: true,
        films: [{ title: "본편", file: "steel-evolution.mp4", poster: "steel-evolution.webp", duration: "8:23" }],
    },
    {
        slug: "samsung-construction-scene",
        title: "건설의 씬",
        client: "삼성물산",
        category: "YOUTUBE CONTENTS",
        priority: true,
        films: [{ title: "본편", file: "construction-scene.mp4", poster: "construction-scene.webp", duration: "12:50" }],
    },
    {
        slug: "sk-hynix-chip-by-chip",
        title: "칩바이칩 EP.1",
        client: "SK hynix",
        category: "YOUTUBE CONTENTS",
        priority: true,
        format: "브랜드 다큐멘터리",
        introduction: ["반도체가 우리가 음악을 듣는 방식을 어떻게 바꿨을까."],
        films: [
            { title: "에피소드 1", file: "chip-by-chip.mp4", poster: "chip-by-chip.webp", duration: "9:33" },
        ],
    },
    {
        slug: "posco-steel-buddy-wrap",
        title: "스틸버디 랩업",
        client: "POSCO",
        category: "DIGITAL COMMERCIAL",
        priority: true,
        films: [{ title: "본편", file: "steel-buddy-wrap.mp4", poster: "steel-buddy-wrap.webp", duration: "4:01" }],
    },
    {
        slug: "lg-from-above",
        title: "From Above Every Moment",
        client: "LG Global",
        category: "SHORT-FORM",
        format: "세로 숏폼",
        films: [
            { title: "본편", file: "from-above.mp4", poster: "from-above.webp", duration: "0:25", vertical: true },
        ],
    },
    {
        slug: "hyundai-mobis-awesome-tech",
        title: "Awesome Tech",
        client: "Hyundai Mobis",
        category: "SHORT-FORM",
        format: "세로 숏폼 시리즈",
        films: [
            { title: "에피소드 4", file: "awesome-tech-4.mp4", poster: "awesome-tech-4.webp", duration: "0:51", vertical: true },
            { title: "에피소드 3", file: "awesome-tech-3.mp4", poster: "awesome-tech-3.webp", duration: "0:58", vertical: true },
            { title: "에피소드 2", file: "awesome-tech-2.mp4", poster: "awesome-tech-2.webp", duration: "1:06", vertical: true },
            { title: "에피소드 1", file: "awesome-tech-1.mp4", poster: "awesome-tech-1.webp", duration: "1:02", vertical: true },
        ],
    },
];

export const featuredProjects = projects.map((project) => ({
    ...project,
    id: project.slug,
    thumb: `${posterBase}/${project.films[0].poster}`,
    films: project.films.map((film) => ({
        ...film,
        src: `${mediaBase}/${film.file}`,
        poster: `${posterBase}/${film.poster}`,
    })),
}));

export const featuredLink = (project) => `#work/${project.slug}`;
