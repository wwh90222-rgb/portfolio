import { useEffect, useRef, useState } from "react";
import { DirectorPoster } from "./FeaturedWork";
import { WorkArchive } from "./WorkArchive";
import { ProjectModal } from "./ProjectModal";
import { AboutSection, ContactSection } from "./PortfolioProfile";
import { useCoverEntrance } from "./useCoverEntrance";
import { featuredLink, featuredProjects } from "./data/featuredProjects";
import "./portfolio-layout.css";
import "./portfolio-motion.css";

// --- Data ---
const CATEGORIES = [
    "AI CONTENTS",
    "TV CF",
    "YOUTUBE CONTENTS",
    "DIGITAL COMMERCIAL",
    "SHORT-FORM",
    "MUSIC & SHOW"
];

const projectsSeed = [
    // TV CF
    {
        id: 1,
        title: "IPHONE 15PRO",
        client: "SK Telecom",
        category: "TV CF",
        thumb: "/tvcf-thumb-iphone.png",
        youtubeId: "_Z6l7a4demk",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 50 },
            { label: "Clean", value: 50 },
            { label: "Screen synthesis", value: 100 },
            { label: "2D Motion graphic", value: 100 }
        ]
    },
    {
        id: 2,
        title: "PRISM SHINHANCARD",
        client: "CJ",
        category: "TV CF",
        thumb: "/tvcf-thumb-prism.png",
        youtubeId: "YrMzymJmUJU",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 100 },
            { label: "Clean", value: 100 },
            { label: "2D Motion graphic", value: 100 }
        ]
    },
    {
        id: 3,
        title: "GALAXY S24",
        client: "SK Telecom",
        category: "TV CF",
        thumb: "/tvcf-thumb-galaxy.png",
        youtubeId: "UUC_uIn4Ky4",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 100 },
            { label: "Clean", value: 100 },
            { label: "2D Motion graphic", value: 70 }
        ]
    },
    {
        id: 4,
        title: "롯데마트 델리셔스페스타",
        client: "롯데마트",
        category: "TV CF",
        thumb: "/tvcf-thumb-lottemart.png",
        youtubeId: "o17qUj4IXKM",
        role: "Post Production",
        contributions: [
            { label: "Design", value: 100 },
            { label: "2D Motion graphic", value: 100 }
        ]

    },
    {
        id: 5,
        title: "ADOT",
        client: "SK Telecom",
        category: "TV CF",
        thumb: "/tvcf-thumb-adot.png",
        youtubeId: "jExR0KNHGyY",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 50 },
            { label: "Clean", value: 100 },
            { label: "Screen synthesis", value: 30 },
            { label: "2D Motion graphic", value: 50 }
        ]
    },
    {
        id: 6,
        title: "ALIEXPRESS",
        client: "ALIEXPRESS",
        category: "TV CF",
        thumb: "/tvcf-thumb-aliexpress.png",
        youtubeId: "88LSmjUApio",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 50 },
            { label: "Clean", value: 50 },
            { label: "2D Motion graphic", value: 100 }
        ]
    },
    {
        id: 7,
        title: "SAMSUNG ZFLIP5",
        client: "SK Telecom",
        category: "TV CF",
        thumb: "/tvcf-thumb-zflip5.png",
        youtubeId: "0vrHL_1cx84",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 100 },
            { label: "Clean", value: 100 },
            { label: "Screen synthesis", value: 30 },
            { label: "2D Motion graphic", value: 50 }
        ]
    },
    {
        id: 8,
        title: "T ROAMING",
        client: "SK Telecom",
        category: "TV CF",
        thumb: "/tvcf-thumb-troaming.png",
        youtubeId: "jLAiHYbGSbQ",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 30 },
            { label: "Skin", value: 50 },
            { label: "Clean", value: 100 },
            { label: "Screen synthesis", value: 20 },
            { label: "2D Motion graphic", value: 50 }
        ]
    },
    {
        id: 9,
        title: "KANU",
        client: "KANU",
        category: "TV CF",
        thumb: "/tvcf-thumb-kanu.png",
        youtubeId: "MmXEOe1eOlA",
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 100 },
            { label: "Clean", value: 70 },
            { label: "2D Motion graphic", value: 50 }
        ]
    },

    // AI CONTENTS - Horizontal (Page 0)
    { id: 57, title: "OVERDRIVE", client: "Hanwha(Bid)", category: "AI CONTENTS", thumb: "/overdrive-thumb.jpg", youtubeId: "CqQctfYLC1U", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    { id: 58, title: "BMW", client: "Personal Project", category: "AI CONTENTS", thumb: "/bmw-i4-m60-thumb.png", youtubeId: "YzIlwB-Fr7M", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    { id: 11, title: "LUNA", client: "Personal Project", category: "AI CONTENTS", thumb: "/luna-thumb.jpg.png", youtubeId: "23jgQNG0RMs", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    { id: 12, title: "SONY", client: "Personal Project", category: "AI CONTENTS", thumb: "/sony-thumb.png", youtubeId: "YTWIs7JP6pg", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    { id: 13, title: "KB 손해보험", client: "KB(Bid)", category: "AI CONTENTS", thumb: "/kb-thumb.png", youtubeId: "iGeU2pcPlDg", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    { id: 14, title: "F1 2 TRAILER", client: "Personal Project", category: "AI CONTENTS", thumb: "/f1-thumb.jpg", youtubeId: "It_H_QBI-pA", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal" },
    // AI CONTENTS - Vertical (Page 1)
    { id: 15, title: "신한프렌즈야구단", client: "Shinhan Bank(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-1.jpg", thumbSize: [764, 1024], youtubeId: "aAElIEXQAGY", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical" },
    { id: 16, title: "삼성화재_보험편", client: "Samsung Fire & Marine(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-2.png", thumbSize: [1024, 571], youtubeId: "vENX-fomTNk", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical" },
    { id: 17, title: "삼성화재_병원동행편", client: "Samsung Fire & Marine(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-3.png", youtubeId: "M5BHI3POp48", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical" },
    { id: 18, title: "NONFICTION", client: "Personal Project", category: "AI CONTENTS", thumb: "/ai-vertical-4.png", youtubeId: "Yfvoer4LGLo", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical" },

    // DIGITAL COMMERCIAL
    {
        id: 21, title: "ECLIPSE MINT", client: "MARS KOREA", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-eclipse.jpg", youtubeId: "xRymMyZrBnQ", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Storyboard", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 22, title: "SMILE CARD", client: "EBAY & CJ ENM", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-smilecard.png", youtubeId: "UUtfiXpF3gk", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 23, title: "BUDWEISER", client: "BUDWEISER & CJ ENM", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-budweiser.png", youtubeId: "YgGDLFtFqdo", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 24, title: "BARC", client: "BARC", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-barc.jpg", youtubeId: "8_rK1Sce96Y", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 25, title: "알고보면 OAP", client: "LG UPLUS", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-algobomyeon.png", youtubeId: "0BtiDbCi5XQ", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "3D", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 26, title: "알쓸문잡 TITLE", client: "국립세계문자박물관", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-alssul.jpg", youtubeId: "VIyNsCFbM9k", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 27, title: "빵빵토크 TITLE", client: "KB캐피탈", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-bbangbbang.jpg", youtubeId: "3xJUBTwC19U", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 28, title: "이찌라의 상식 TITLE", client: "ABL생명", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-ijjira.png", youtubeId: "5Jv-mFTXPwM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // YOUTUBE CONTENTS
    {
        id: 31, title: "SIMMONS AD", client: "SIMMONS", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-simmons.png", youtubeId: "q7t_lpAsBqU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 32, title: "WACOM X 조용석", client: "WACOM", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-wacom.jpg", youtubeId: "_VFLDfsLWLc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 33, title: "HYUNDAI'S TASTE", client: "HYUNDAI", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-hyundai.png", youtubeId: "LS8Qkj22tmE", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 34, title: "슈퍼핑거 시즌3", client: "중소벤처기업부", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-superfinger.jpg", youtubeId: "HsmAT-SmjVc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // SHORT-FORM
    {
        id: 41, title: "GALAXY Z FLIP7 | Z FOLD7 사전예약", client: "LG U+", category: "SHORT-FORM", thumb: "/shortform-thumb-galaxy.png", youtubeId: "PkhVgY7BNNA", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 42, title: "라라소프트 그린핑거", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-greenfinger.png", youtubeId: "4N_XdR--IPc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 43, title: "화이트 X 빤쮸토끼", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-white.png", youtubeId: "a7Vv3Nl3Y4A", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 44, title: "네이처메이드​ SUS", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-naturemade.png", thumbSize: [819, 1024], youtubeId: "bp4tMdfTVJU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 45, title: "차차차 탐구생활", client: "KB 차차차", category: "SHORT-FORM", thumb: "/shortform-thumb-chachacha.png", youtubeId: "r0D5Gzmz_yM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 46, title: "THANK U+ 페스타", client: "LG U+", category: "SHORT-FORM", thumb: "/shortform-thumb-thankuplus.png", youtubeId: "F_IDU1msf6g", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 47, title: "ALL DAY 맥스드라이", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-alldaymaxdry.png", youtubeId: "qu9KfLNmcVE", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 48, title: "IBK 카드", client: "IBK 기업은행(Bid)", category: "SHORT-FORM", thumb: "/shortform-thumb-ibkcard.png", youtubeId: "vxnhLJWe26s", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // MUSIC & SHOW
    {
        id: 51, title: "KEEP THE VIBE", client: "CJ ENM & JOHNNIE WALKER", category: "MUSIC & SHOW", thumb: "/music-thumb-keepthevibe.png", youtubeId: "F9uLKknEf6Y", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 52, title: "ADOY LIVE", client: "NAVER ON STAGE", category: "MUSIC & SHOW", thumb: "/music-thumb-adoy.png", youtubeId: "gTq_HcpKSm4", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 53, title: "SLOVIBE-LIVE", client: "SLOVIBE", category: "MUSIC & SHOW", thumb: "/music-thumb-slovibe-live.jpg", youtubeId: "LtO4yydkaBk", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 54, title: "SLOVIBE-TALK", client: "SLOVIBE", category: "MUSIC & SHOW", thumb: "/music-thumb-slovibe-talk.jpg", youtubeId: "ChRJDo8TaHM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 55, title: "2022 한류 POP FESTIVAL", client: "Music Client", category: "MUSIC & SHOW", thumb: "/music-thumb-hallyupop.png", youtubeId: "-y71a9u1rQU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 56, title: "2022 부산 국제 ROCK FESTIVAL", client: "Music Client", category: "MUSIC & SHOW", thumb: "/music-thumb-busanrock.png", youtubeId: "oXGKOYvXFpA", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    }
];

// --- Main Portfolio Component ---
const allProjects = [...featuredProjects, ...projectsSeed];

function projectFromHash() {
    return featuredProjects.find((project) => featuredLink(project) === window.location.hash);
}

export default function Portfolio() {
    const siteRef = useCoverEntrance();
    const [activeTab, setActiveTab] = useState(CATEGORIES[0]);
    const [coverVisible, setCoverVisible] = useState(true);
    const [activeProject, setActiveProject] = useState(projectFromHash);
    const [activeSection, setActiveSection] = useState("");
    const overviewHash = useRef(projectFromHash() ? "" : window.location.hash);
    const hasFeaturedProjects = featuredProjects.length > 0;

    // Lock Scroll when Modal is Open
    useEffect(() => {
        if (!activeProject) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = previousOverflow; };
    }, [activeProject]);

    useEffect(() => {
        if (!hasFeaturedProjects) return;

        function syncProject() {
            if (window.location.hash === "#selected") {
                window.history.replaceState(window.history.state, "", "#works");
                document.getElementById("works")?.scrollIntoView();
            }
            const linkedProject = projectFromHash();
            if (!linkedProject) overviewHash.current = window.location.hash;
            setActiveProject(linkedProject);
        }

        syncProject();
        window.addEventListener("hashchange", syncProject);
        return () => window.removeEventListener("hashchange", syncProject);
    }, [hasFeaturedProjects]);

    function openProject(project) {
        if (project.slug) window.location.hash = featuredLink(project);
        else setActiveProject(project);
    }

    function closeProject() {
        if (activeProject?.slug) {
            const { pathname, search } = window.location;
            window.history.replaceState(window.history.state, "", pathname + search + overviewHash.current);
        }
        setActiveProject(undefined);
    }

    useEffect(() => {
        const sections = ["works", "about", "contact"].map(id => document.getElementById(id));
        let frame = 0;
        function updateSection() {
            frame = 0;
            const marker = window.innerHeight / 2;
            const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const current = atBottom ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= marker).at(-1);
            setActiveSection(current?.id ?? "");
        }
        function scheduleUpdate() {
            if (!frame) frame = window.requestAnimationFrame(updateSection);
        }
        const observer = new ResizeObserver(scheduleUpdate);
        sections.forEach(section => observer.observe(section));
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        updateSection();
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            window.cancelAnimationFrame(frame);
        };
    }, []);

    function handleScroll(event, targetId) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(targetId.slice(1));
        if (!target) return;
        event.preventDefault();
        if (window.location.hash !== targetId) window.history.pushState(null, "", targetId);
        overviewHash.current = targetId;
        target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            block: "start",
        });
    }

    return (
        <div ref={siteRef} className="portfolio-site" id="top">
            <header className="folio-nav" data-paper-cover={coverVisible}>
                <div className="folio-nav-inner">
                    {!coverVisible && <a className="folio-home" href="#top" onClick={event => handleScroll(event, "#top")}>Wookhwan Woo</a>}
                    <nav aria-label="페이지 구간">
                        {["Works", "About", "Contact"].map(label => {
                            const id = label.toLowerCase();
                            return (
                                <a key={id} href={"#" + id} onClick={event => handleScroll(event, "#" + id)}
                                    aria-current={!coverVisible && activeSection === id ? "location" : undefined}>
                                    {label}
                                </a>
                            );
                        })}
                    </nav>
                </div>
            </header>

            <DirectorPoster onNavigate={handleScroll} onVisibilityChange={setCoverVisible} />
            <main>
                <WorkArchive categories={CATEGORIES} projects={allProjects} activeTab={activeTab}
                    onTabChange={setActiveTab} onOpenProject={openProject} />
                <AboutSection />
            </main>
            <ContactSection onNavigate={handleScroll} />
            {activeProject && <ProjectModal key={activeProject.id} project={activeProject} onClose={closeProject} />}
        </div>
    );
}
