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
        introduction: ["수능을 마친 친구들이 한 화면에 모입니다. 뉴진스와 함께 SK텔레콤의 ‘Made in 0’ 수능 페스티벌을 알리는 30초 광고입니다."],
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
        introduction: ["CJ ONE 프리즘 신한카드를 쓰는 하루를 경쾌한 인물 컷으로 따라갑니다. 쇼핑과 외식에서 만나는 카드 혜택을 일상 속 작은 즐거움으로 풀었습니다."],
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
        introduction: ["같은 공간에 선 두 인물과 한 대의 갤럭시 S24. 인물 사이를 오가는 화면과 타이포그래피로 갤럭시의 AI 기능과 SK텔레콤의 만남을 소개합니다."],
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
        introduction: ["맥앤치즈, 마라샹궈, 타코야키가 한 식탁에 모입니다. 롯데마트 델리 코너에서 여러 나라의 음식을 골라 먹는 재미를 한 끼의 세계 여행에 빗댄 광고입니다."],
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
        introduction: ["통화를 끝낸 뒤, 방금 들은 말을 다시 찾고 싶을 때가 있습니다. 뉴진스의 통화 장면을 따라 아이폰에서 에이닷으로 대화를 녹음하고 요약·검색하는 과정을 보여줍니다."],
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
        introduction: ["마동석과 고규필이 등장하는 알리익스프레스 광고입니다. 두 배우가 서로 다른 장면에서 주고받는 익살스러운 연기로 해외 직구를 친숙하게 풀었습니다."],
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
        introduction: ["젊은 인물들의 일상을 따라가며 갤럭시 Z 플립5를 소개하는 SK텔레콤 광고입니다. ‘my wonderFlip’이라는 테마에 맞춰 개성이 다른 순간들을 한 편으로 엮었습니다."],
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
        introduction: ["해외여행지에서도 가족의 대화는 이어집니다. 여행 중 전화를 주고받는 장면을 통해 가족 단위 여행객을 위한 SK텔레콤의 T 로밍 혜택을 소개합니다."],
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
        introduction: ["짙은 배경 위에 원두의 질감을 크게 잡고, 힘 있는 글자를 교차시켰습니다. 카누 원두커피의 진한 첫맛과 깔끔한 끝맛을 화면의 대비로 표현한 광고입니다."],
        role: "2D FLAME ASSISTANT",
        contributions: [
            { label: "Key", value: 50 },
            { label: "Skin", value: 100 },
            { label: "Clean", value: 70 },
            { label: "2D Motion graphic", value: 50 }
        ]
    },

    // AI CONTENTS - Horizontal (Page 0)
    {
        id: 57, title: "OVERDRIVE", client: "Hanwha(Bid)", category: "AI CONTENTS", thumb: "/overdrive-thumb.jpg",
        introduction: ["조종석의 인물과 폭발이 번지는 도시를 교차하며 위기의 순간을 그립니다. 한화손해보험에 제안하기 위해 제작한 SF 액션 콘셉트의 AI 필름입니다."],
        youtubeId: "CqQctfYLC1U", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    {
        id: 58, title: "BMW", client: "Personal Project", category: "AI CONTENTS", thumb: "/bmw-i4-m60-thumb.png",
        introduction: ["어둠 속에서 BMW i4 M60의 윤곽이 드러납니다. 빛이 차체를 훑는 움직임으로 전기차의 정숙함과 M의 힘을 함께 표현한 개인 콘셉트 필름입니다."],
        youtubeId: "YzIlwB-Fr7M", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    {
        id: 11, title: "LUNA", client: "Personal Project", category: "AI CONTENTS", thumb: "/luna-thumb.jpg.png",
        introduction: ["사람의 기억을 결정에 담아 보관하는 미래. 우주비행사 다니엘은 놓칠 수 없는 기억을 찾아 ‘기억의 바다’로 향합니다. 개인 작업으로 제작한 팬메이드 SF 단편입니다."],
        youtubeId: "23jgQNG0RMs", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    {
        id: 12, title: "SONY", client: "Personal Project", category: "AI CONTENTS", thumb: "/sony-thumb.png",
        introduction: ["헤드폰으로 음악을 듣던 소녀가 카메라를 들어 한순간을 담습니다. 소니의 헤드폰과 카메라를 파스텔빛 애니메이션으로 연결한 개인 브랜드 필름입니다."],
        youtubeId: "YTWIs7JP6pg", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    {
        id: 13, title: "KB 손해보험", client: "KB(Bid)", category: "AI CONTENTS", thumb: "/kb-thumb.png",
        introduction: ["한산한 산책길에서 분주한 도로 위로 장면이 바뀝니다. 보행자와 운전자의 모습을 통해 일상에서 마주치는 위험을 환기하는 KB손해보험 비딩용 AI 광고입니다."],
        youtubeId: "iGeU2pcPlDg", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    {
        id: 14, title: "F1 2 TRAILER", client: "Personal Project", category: "AI CONTENTS", thumb: "/f1-thumb.jpg",
        introduction: ["출발을 앞둔 드라이버의 정적과 분주한 피트의 리듬을 짧은 컷으로 맞붙였습니다. 포뮬러 원의 속도와 트랙의 긴장감을 담은 팬메이드 AI 콘셉트 예고편입니다."],
        youtubeId: "It_H_QBI-pA", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "horizontal"
    },
    // AI CONTENTS - Vertical (Page 1)
    {
        id: 15, title: "신한프렌즈야구단", client: "Shinhan Bank(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-1.jpg", thumbSize: [764, 1024],
        introduction: ["유니폼을 갖춰 입은 신한프렌즈가 야구장에 모였습니다. 관중석의 열기와 선수로 변신한 캐릭터를 담은 신한은행 비딩용 세로 영상입니다."],
        youtubeId: "aAElIEXQAGY", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical"
    },
    {
        id: 16, title: "삼성화재_보험편", client: "Samsung Fire & Marine(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-2.png", thumbSize: [1024, 571],
        introduction: ["구름 사이를 가르는 전투기와 조종석 속 인물을 오가며 항공 영화처럼 보험 광고를 펼칩니다. 삼성화재에 제안한 세로형 AI 콘셉트 영상입니다."],
        youtubeId: "vENX-fomTNk", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical"
    },
    {
        id: 17, title: "삼성화재_병원동행편", client: "Samsung Fire & Marine(Bid)", category: "AI CONTENTS", thumb: "/ai-vertical-3.png",
        introduction: ["어린아이부터 어른까지, 병원을 찾는 인물들을 애니메이션으로 그렸습니다. 병원에 갈 때 누군가 곁에 있어 주는 경험을 담은 삼성화재 병원동행편 비딩 영상입니다."],
        youtubeId: "M5BHI3POp48", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical"
    },
    {
        id: 18, title: "NONFICTION", client: "Personal Project", category: "AI CONTENTS", thumb: "/ai-vertical-4.png",
        introduction: ["햇살이 내려앉은 실내, 바람이 스치는 들판, 피부에 닿는 빛을 이어 붙였습니다. 향을 맡는 순간의 감각을 이미지로 옮긴 논픽션 개인 콘셉트 필름입니다."],
        youtubeId: "Yfvoer4LGLo", role: "End-to-End Production", contributions: [{ label: "Produce", value: 100 }], aspect: "vertical"
    },

    // DIGITAL COMMERCIAL
    {
        id: 21, title: "ECLIPSE MINT", client: "MARS KOREA", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-eclipse.jpg",
        introduction: ["초록색 화면 안에서 인물의 표정과 이클립스 민트 패키지가 빠르게 교차합니다. 짧은 구호를 반복해 제품과 상쾌함을 한 번에 기억시키는 범퍼 광고입니다."],
        youtubeId: "xRymMyZrBnQ", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Storyboard", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 22, title: "SMILE CARD", client: "EBAY & CJ ENM", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-smilecard.png",
        introduction: ["댄스 크루 프라우드먼의 안무에 맞춰 스마일카드의 적립 혜택을 소개합니다. 동작의 박자에 카피와 그래픽이 응답하는 디지털 광고입니다."],
        youtubeId: "UUtfiXpF3gk", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 23, title: "BUDWEISER", client: "BUDWEISER & CJ ENM", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-budweiser.png",
        introduction: ["버드와이저의 붉은색으로 채운 무대에서 홀리뱅이 ‘SMOOTH’ 퍼포먼스를 펼칩니다. 군무의 움직임을 15초에 담은 댄스 필름입니다."],
        youtubeId: "YgGDLFtFqdo", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 24, title: "BARC", client: "BARC", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-barc.jpg",
        introduction: ["발의 편안함을 연구하는 리커버리 슬리퍼 브랜드 바크의 브랜드 필름입니다. 의사와 사람이 마주 서서 제품을 건네는 장면으로 브랜드가 바라보는 한 걸음의 의미를 전합니다."],
        youtubeId: "8_rK1Sce96Y", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 25, title: "알고보면 OAP", client: "LG UPLUS", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-algobomyeon.png",
        introduction: ["파스텔빛 입체 도형들 사이에서 ‘알고보면’이라는 글자가 모습을 드러냅니다. LG유플러스 프로그램의 시작을 알리는 5초 분량의 3D 오프닝입니다."],
        youtubeId: "0BtiDbCi5XQ", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "3D", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 26, title: "알쓸문잡 TITLE", client: "국립세계문자박물관", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-alssul.jpg",
        introduction: ["손, 기호, 행성 이미지를 콜라주처럼 겹쳐 문자 이야기의 문을 엽니다. 국립세계문자박물관 시리즈 ‘알쓸문잡’ 시즌 3의 오프닝 타이틀입니다."],
        youtubeId: "VIyNsCFbM9k", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 27, title: "빵빵토크 TITLE", client: "KB캐피탈", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-bbangbbang.jpg",
        introduction: ["도시를 달리는 자동차에서 커다란 입 모양의 그래픽으로 화면이 바뀝니다. 자동차와 수다라는 두 소재를 연결한 KB캐피탈 ‘빵빵토크’의 오프닝입니다."],
        youtubeId: "3xJUBTwC19U", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 28, title: "이찌라의 상식 TITLE", client: "ABL생명", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-ijjira.png",
        introduction: ["신문 지면을 닮은 흑백 콜라주 위로 빨간색 타이틀이 찍힙니다. 생활 속 상식을 다루는 ABL생명 콘텐츠의 성격을 짧은 모션그래픽으로 소개합니다."],
        youtubeId: "5Jv-mFTXPwM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // YOUTUBE CONTENTS
    {
        id: 31, title: "SIMMONS AD", client: "SIMMONS", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-simmons.png",
        introduction: ["‘멍때리기’를 내세운 침대 광고에는 어떤 이야기가 담겨 있을까요? 일상에서 휴식이 필요한 순간과 시몬스의 캠페인 이미지를 함께 들여다보는 영상입니다."],
        youtubeId: "q7t_lpAsBqU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 32, title: "WACOM X 조용석", client: "WACOM", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-wacom.jpg",
        introduction: ["웹툰 ‘윈드브레이커’의 조용석 작가가 평소 그림을 그리는 방식과 작업 이야기를 들려줍니다. 와콤 태블릿으로 직접 선을 그리는 시연과 작가 인터뷰를 한 편에 담았습니다."],
        youtubeId: "_VFLDfsLWLc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 33, title: "HYUNDAI'S TASTE", client: "HYUNDAI", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-hyundai.png",
        introduction: ["재즈의 흐름을 바꾼 마일스 데이비스를 만나는 ‘현대의 취향’ 음악편입니다. 사진과 음반 이미지, 화면 위의 질문을 따라 그의 음악 세계를 짚어봅니다."],
        youtubeId: "LS8Qkj22tmE", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 34, title: "슈퍼핑거 시즌3", client: "중소벤처기업부", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-superfinger.jpg",
        introduction: ["중소기업의 해외 진출을 응원하는 ‘슈퍼핑거’ 시즌 3의 첫 화입니다. ‘방학 생활 연구소’에서 만난 권은비와 이채연이 서로 다른 취향을 드러내며 새 시즌을 엽니다."],
        youtubeId: "HsmAT-SmjVc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // SHORT-FORM
    {
        id: 41, title: "GALAXY Z FLIP7 | Z FOLD7 사전예약", client: "LG U+", category: "SHORT-FORM", thumb: "/shortform-thumb-galaxy.png",
        introduction: ["갤럭시 Z 플립7과 Z 폴드7의 LG유플러스 사전예약을 알리는 숏폼입니다. 기종과 예약 일정, 혜택을 휴대폰에서 한눈에 읽을 수 있도록 화면별로 나눴습니다."],
        youtubeId: "PkhVgY7BNNA", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 42, title: "라라소프트 그린핑거", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-greenfinger.png",
        introduction: ["아기가 누운 풍경에서 밝은 파스텔 톤의 제품 컷으로 이어지는 유한킴벌리 티저입니다. 라라소프트와 그린핑거를 여름 분위기의 짧은 세로 영상으로 소개합니다."],
        youtubeId: "4N_XdR--IPc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 43, title: "화이트 X 빤쮸토끼", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-white.png",
        introduction: ["화이트 제품 패키지 위에 빤쮸토끼가 등장합니다. 캐릭터의 표정과 일러스트를 중심으로 두 브랜드의 협업을 소개하는 SNS 영상입니다."],
        youtubeId: "a7Vv3Nl3Y4A", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 44, title: "네이처메이드​ SUS", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-naturemade.png", thumbSize: [819, 1024],
        introduction: ["아이와 자연이 함께 자라는 미래를 손그림 지구와 초록빛 사진으로 그립니다. 하기스 네이처메이드가 이야기하는 지속가능성을 담은 세로형 티저입니다."],
        youtubeId: "bp4tMdfTVJU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 45, title: "차차차 탐구생활", client: "KB 차차차", category: "SHORT-FORM", thumb: "/shortform-thumb-chachacha.png",
        introduction: ["중고차를 찾아보는 과정을 KB차차차 앱 화면으로 보여주는 ‘차차차 탐구생활’ 첫 편입니다. 차를 찾는 사람의 질문에서 시작해 휴대폰 안에서 답을 찾아갑니다."],
        youtubeId: "r0D5Gzmz_yM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 46, title: "THANK U+ 페스타", client: "LG U+", category: "SHORT-FORM", thumb: "/shortform-thumb-thankuplus.png",
        introduction: ["유플닷컴의 고객 감사 행사 ‘Thank U+ 페스타’를 소개하는 숏폼입니다. 행사명과 혜택을 큼직한 글자, 선명한 색면, 제품 컷으로 차례로 펼쳐 보입니다."],
        youtubeId: "F_IDU1msf6g", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 47, title: "ALL DAY 맥스드라이", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-alldaymaxdry.png",
        introduction: ["보호자와 아이의 하루를 따라가며 ‘하루 종일 보송’이라는 메시지를 전합니다. 일상의 표정과 짧은 자막을 엮어 하기스 맥스드라이를 소개한 숏클립입니다."],
        youtubeId: "qu9KfLNmcVE", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 48, title: "IBK 카드", client: "IBK 기업은행(Bid)", category: "SHORT-FORM", thumb: "/shortform-thumb-ibkcard.png",
        introduction: ["입체 카드와 타이포그래피가 화면을 채우며 카드 생활의 ‘업그레이드’를 표현합니다. IBK기업은행 카드 캠페인에 제안한 8초 모션그래픽입니다."],
        youtubeId: "vxnhLJWe26s", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },

    // MUSIC & SHOW
    {
        id: 51, title: "KEEP THE VIBE", client: "CJ ENM & JOHNNIE WALKER", category: "MUSIC & SHOW", thumb: "/music-thumb-keepthevibe.png",
        introduction: ["‘쇼미더머니 9’의 래퍼 카키가 들려주는 ‘Heavy Rain’ 라이브입니다. 낮은 조명의 무대와 마이크 앞 퍼포먼스에 집중한 조니워커 ‘KEEP THE VIBE’ 콘텐츠입니다."],
        youtubeId: "F9uLKknEf6Y", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 52, title: "ADOY LIVE", client: "NAVER ON STAGE", category: "MUSIC & SHOW", thumb: "/music-thumb-adoy.png",
        introduction: ["밴드 아도이(ADOY)가 ‘Simply’를 연주하는 네이버 온스테이지 라이브입니다. 보컬 뒤로 번지는 색색의 조명과 밴드의 연주를 한 무대에 담았습니다."],
        youtubeId: "gTq_HcpKSm4", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 53, title: "SLOVIBE-LIVE", client: "SLOVIBE", category: "MUSIC & SHOW", thumb: "/music-thumb-slovibe-live.jpg",
        introduction: ["푸른 조명이 내려앉은 무대에서 유토(JUTO)가 ‘스물’을 부릅니다. 마이크 앞 아티스트의 목소리와 표정에 집중한 슬로바이브 라이브 세션입니다."],
        youtubeId: "LtO4yydkaBk", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 54, title: "SLOVIBE-TALK", client: "SLOVIBE", category: "MUSIC & SHOW", thumb: "/music-thumb-slovibe-talk.jpg",
        introduction: ["부산의 루프탑에 모인 뮤지션들이 이 도시에서 음악을 한다는 것에 대해 이야기합니다. 공연장 밖의 대화를 담은 슬로바이브 ‘NOT SEOUL Talk’ 첫 편입니다."],
        youtubeId: "ChRJDo8TaHM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "DI", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 55, title: "2022 한류 POP FESTIVAL", client: "Music Client", category: "MUSIC & SHOW", thumb: "/music-thumb-hallyupop.png",
        introduction: ["2022 한류팝페스트 무대에 오르는 카이(KAI)를 소개하는 스페셜 영상입니다. 퍼포먼스 컷과 무대 이미지를 짧게 교차해 아티스트의 등장을 예고합니다."],
        youtubeId: "-y71a9u1rQU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 56, title: "2022 부산 국제 ROCK FESTIVAL", client: "Music Client", category: "MUSIC & SHOW", thumb: "/music-thumb-busanrock.png",
        introduction: ["바스틸, 넬, 루시 등 2022 부산국제록페스티벌의 출연진을 소개하는 30초 영상입니다. 아티스트의 이름과 이미지를 선명한 색의 그래픽에 실어 공연의 시작을 예고합니다."],
        youtubeId: "oXGKOYvXFpA", role: "End-to-End Production", contributions: [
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
