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
        introduction: ["건설 현장에 나타난 보랏빛 털뭉치 ‘얼터리’의 정체는 AI 안전 전문가입니다. 삼성물산 건설안전연구소 황문영 프로의 인터뷰에서 출발해, 현장을 더 안전하게 만들려는 한 사람의 도전을 캐릭터 단편으로 풀었습니다."],
        films: [{ title: "본편", file: "directors-cut.mp4", poster: "directors-cut.webp", duration: "2:39", youtubeId: "y8eDqIUZohQ" }],
    },
    {
        slug: "posco-horuru",
        title: "나를 지키는 스틸버디 호루루",
        client: "POSCO",
        category: "AI CONTENTS",
        priority: true,
        introduction: ["보호자가 보이지 않을 때, 아이는 누구에게 어떻게 도움을 청할 수 있을까요? 포스코와 경기북부경찰청의 ‘스틸버디’ 캠페인을 위해 만든 안전 동화입니다. 호루루와 친구들의 이야기를 따라가며 길을 잃었을 때 기억할 약속을 배웁니다."],
        films: [{ title: "본편", file: "horuru.mp4", poster: "horuru.webp", duration: "3:51", youtubeId: "zuAgp-UQxIs" }],
    },
    {
        slug: "lg-do-good-trip",
        title: "Do Good Trip",
        client: "LG Global",
        category: "AI CONTENTS",
        priority: true,
        introduction: ["작은 장인들이 크레인으로 알록달록한 입자를 나르자 거대한 디저트가 모습을 드러냅니다. 카메라가 물러서면 이 분주한 공사장은 카페 벽에 걸린 포스터 한 장이 됩니다. 종이를 다시 인쇄하지 않고 그림을 바꾸는 LG 전자종이 디스플레이를 미니어처 작업장으로 상상한 숏필름입니다."],
        films: [{ title: "본편", file: "do-good-trip.mp4", poster: "do-good-trip.webp", duration: "1:07", vertical: true, youtubeId: "8pfD9ugBpNU" }],
    },
    {
        slug: "posco-steel-evolution",
        title: "강철의 진화 EP.02",
        client: "POSCO",
        category: "YOUTUBE CONTENTS",
        priority: true,
        introduction: ["쓰임을 다한 철은 어디로 갈까요? 고철에 새 형태를 주는 작가의 작업실에서 포스코 광양 전기로까지, 버려진 철이 다시 쓰이는 두 현장을 잇습니다. 철스크랩이 새 쇳물이 되는 과정을 통해 자원 순환과 철강 산업의 탄소 감축 과제를 들여다보는 다큐멘터리입니다."],
        films: [{ title: "본편", file: "steel-evolution.mp4", poster: "steel-evolution.webp", duration: "8:23", youtubeId: "DLmoImHhGzQ" }],
    },
    {
        slug: "samsung-construction-scene",
        title: "건설의 씬",
        client: "삼성물산",
        category: "YOUTUBE CONTENTS",
        priority: true,
        introduction: ["‘미션 임파서블 4’처럼 부르즈 할리파 외벽을 오를 수 있을까요? 김경식과 삼성물산의 초고층 시공 전문가들이 부르즈 할리파와 타이베이 101의 등반 장면을 보며, 스크린 너머 실제 건물의 구조와 공사 현장의 경험을 들려줍니다."],
        films: [{ title: "본편", file: "construction-scene.mp4", poster: "construction-scene.webp", duration: "12:50", youtubeId: "AQUgUIjTNKY" }],
    },
    {
        slug: "sk-hynix-chip-by-chip",
        title: "칩바이칩 EP.1",
        client: "SK hynix",
        category: "YOUTUBE CONTENTS",
        priority: true,
        format: "브랜드 다큐멘터리",
        introduction: ["음악은 어떻게 거실을 떠나 주머니 속으로 들어왔을까요? 축음기와 트랜지스터 라디오, 낸드플래시를 품은 MP3 플레이어를 거쳐 AI가 작곡하는 시대까지. 음악을 기록하고 듣고 만드는 방식이 달라진 순간들을 반도체의 역사와 함께 되짚습니다."],
        films: [
            { title: "에피소드 1", file: "chip-by-chip.mp4", poster: "chip-by-chip.webp", duration: "9:33", youtubeId: "rRiVmy6g8Xo" },
        ],
    },
    {
        slug: "posco-steel-buddy-wrap",
        title: "스틸버디 랩업",
        client: "POSCO",
        category: "DIGITAL COMMERCIAL",
        priority: true,
        introduction: ["작은 철제 호루라기 하나가 아이를 지키는 도구가 되기까지. 포스코와 경기북부경찰청 등이 함께한 아동 실종 예방 캠페인의 기록입니다. 호루라기를 만드는 손에서 보육기관과 체험 현장으로 이어지며, 아이들이 직접 도움을 청하는 법을 익히는 모습을 담았습니다."],
        films: [{ title: "본편", file: "steel-buddy-wrap.mp4", poster: "steel-buddy-wrap.webp", duration: "4:01", youtubeId: "4zEfi-TmvNg" }],
    },
    {
        slug: "lg-from-above",
        title: "From Above Every Moment",
        client: "LG Global",
        category: "SHORT-FORM",
        format: "세로 숏폼",
        introduction: ["카메라는 줄곧 위에서 내려다봅니다. LG 스탠바이미 화면을 중심으로 소품과 인물이 바뀌며 네 공간의 일상이 이어집니다. 같은 구도를 반복해 이동식 스크린의 쓰임을 보여주는 25초 숏폼입니다."],
        films: [
            { title: "본편", file: "from-above.mp4", poster: "from-above.webp", duration: "0:25", vertical: true, youtubeId: "DzS-Ek6b9wQ" },
        ],
    },
    {
        slug: "hyundai-mobis-awesome-tech",
        title: "Awesome Tech",
        client: "Hyundai Mobis",
        category: "SHORT-FORM",
        format: "세로 숏폼 시리즈",
        introduction: ["현대모비스의 모빌리티 기술을 만화처럼 펼쳐 보이는 숏폼 시리즈입니다. 매회 한 가지 상황에서 출발해 기술이 필요한 순간과 작동 방식을 함께 보여줍니다."],
        films: [
            {
                title: "에피소드 4", file: "awesome-tech-4.mp4", poster: "awesome-tech-4.webp", duration: "0:51", vertical: true,
                youtubeId: "AciVJLgojU0", introduction: "4화에서는 자동차가 늘 다니던 주차 경로를 익힙니다. 메모리 주차 보조 시스템이 주변 환경과 이동 경로를 기억해 주차를 돕는 과정을 그렸습니다.",
            },
            {
                title: "에피소드 3", file: "awesome-tech-3.mp4", poster: "awesome-tech-3.webp", duration: "0:58", vertical: true,
                youtubeId: "gT77nHBjRHM", introduction: "3화의 무대는 울퉁불퉁한 도로입니다. 에어 서스펜션이 압축 공기로 노면의 충격을 흡수해 차체의 흔들림을 줄이는 원리를 소개합니다.",
            },
            {
                title: "에피소드 2", file: "awesome-tech-2.mp4", poster: "awesome-tech-2.webp", duration: "1:06", vertical: true,
                youtubeId: "8WpMpndVnCs", introduction: "2화에서는 운전자와 동승자가 같은 앞유리에서 서로 다른 화면을 봅니다. 좌석에 따라 길 안내와 엔터테인먼트 영상을 나눠 보여주는 홀로그래픽 디스플레이 이야기입니다.",
            },
            {
                title: "에피소드 1", file: "awesome-tech-1.mp4", poster: "awesome-tech-1.webp", duration: "1:02", vertical: true,
                youtubeId: "pzrJex3Yeh0", introduction: "1화의 주인공은 장애물을 만난 소방 로봇입니다. 여섯 바퀴를 각각 제어하는 인휠 모터가 좁고 험한 곳에서 어떻게 길을 찾는지 보여줍니다.",
            },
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
