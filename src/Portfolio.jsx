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
        introduction: ["뉴진스가 전하는 한마디, 수능이 끝났다! SK텔레콤이 시험을 마친 수험생에게 건넨 ‘Made in 0’ 캠페인입니다. 밸런스 게임과 예비 대학생을 위한 혜택을 축제의 초대장처럼 풀었습니다."],
        reference: { label: "SK텔레콤 공식 광고", url: "https://www.youtube.com/watch?v=7fcBTXU2J4U" },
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
        introduction: ["영화를 보고, 장을 보고, 친구와 밥을 먹는 하루. 서로 다른 소비가 하나의 CJ ONE 포인트로 이어진다는 점을 ‘ONE’이라는 단어로 엮었습니다. CJ ONE과 신한카드가 함께 출시한 프리즘 카드의 캠페인입니다."],
        reference: { label: "신한카드 출시 자료", url: "https://www.shinhancard.com/pconts/company/html/promotion/press/1224230_3999.html" },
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
        introduction: ["궁금한 물건에 동그라미를 그리면 검색이 되고, 긴 메모는 한눈에 읽을 분량으로 줄어듭니다. 갤럭시 S24의 서클 투 서치와 노트 어시스트, 말로 음악을 찾는 에이닷을 일상의 세 장면으로 소개한 SK텔레콤 광고입니다."],
        reference: { label: "SK텔레콤 공식 광고", url: "https://www.youtube.com/watch?v=bBFqPls7gxg" },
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
        introduction: ["멀리 떠나지 않아도 한 끼로 여러 나라를 여행할 수 있다면? 롯데마트의 ‘델리셔스 페스타’를 알린 광고입니다. 마라샹궈부터 타코야키까지, 월드뷔페 메뉴를 취향대로 골라 담는 즐거움을 담았습니다."],
        reference: { label: "롯데마트 공식 광고", url: "https://www.youtube.com/watch?v=o17qUj4IXKM" },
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
        introduction: ["통화가 끝나고 나서야 다시 듣고 싶은 말이 떠오릅니다. 뉴진스가 등장하는 이 광고는 아이폰 통화를 녹음하고, 요약하고, 필요한 대목을 검색하는 에이닷의 기능을 전화기 양쪽의 대화 속에 녹였습니다."],
        reference: { label: "SK텔레콤 공식 광고", url: "https://www.youtube.com/watch?v=jExR0KNHGyY" },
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
        introduction: ["해외 직구를 소재로 마동석과 고규필이 각자의 코미디를 펼칩니다. 두 사람의 에피소드를 한 편에 엮고, 마동석의 묵직한 말투로 직구의 방식을 바꾸겠다는 알리익스프레스의 메시지를 건넵니다."],
        reference: { label: "알리익스프레스 코리아 공식 광고", url: "https://www.youtube.com/watch?v=N3IkaeR7nrk" },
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
        introduction: ["더 커진 커버 화면에는 더 커진 혜택을, 빈틈없이 접히는 힌지에는 청년에게 꼭 맞는 혜택을 짝지었습니다. 갤럭시 Z 플립5의 특징과 SK텔레콤의 구매 혜택을 숫자 5의 감탄사 ‘오!’로 연결한 광고입니다."],
        reference: { label: "SK텔레콤 공식 광고", url: "https://www.youtube.com/watch?v=GesmKV8IdnY" },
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
        introduction: ["가족 여행을 앞두고 한 사람씩 로밍을 준비하는 대신, 데이터를 함께 쓰면 어떨까요? SK텔레콤의 가족로밍과 괌·사이판에서 누릴 수 있는 혜택을 여행지의 유쾌한 장면으로 소개합니다."],
        reference: { label: "SK텔레콤 공식 광고", url: "https://www.youtube.com/watch?v=mx8w7yJp0GU" },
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
        introduction: ["카누가 원두커피 출시와 함께 내세운 두 가지 인상은 첫 모금의 진한 맛과 마신 뒤의 깔끔한 여운입니다. 어두운 화면 위에 원두의 표면을 크게 비추며 한 잔의 맛이 달라지는 순간을 그렸습니다."],
        reference: { label: "카누 공식 광고", url: "https://www.youtube.com/watch?v=YSiQ4uUgUoc" },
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
        introduction: ["이클립스 쫀득민트는 씹는 식감과 민트의 상쾌함을 함께 내세운 캔디입니다. ‘츄라이해봐!’라는 말장난에 인물의 동작과 패키지 컷을 맞춘 짧은 범퍼 광고들을 모았습니다."],
        reference: { label: "이클립스 공식 범퍼 광고", url: "https://www.youtube.com/watch?v=D-oU7V-dAZE" },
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
        introduction: ["프라우드먼의 이름을 ‘적립의 프라우드’라는 말장난으로 바꿨습니다. 댄서들이 박자를 주고받을 때마다 국내외 결제에서 포인트가 쌓인다는 스마일카드의 메시지가 안무 사이에 들어옵니다."],
        reference: { label: "G마켓 공식 광고", url: "https://www.youtube.com/watch?v=kDfUavFmHR0" },
        youtubeId: "UUtfiXpF3gk", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 23, title: "BUDWEISER", client: "BUDWEISER & CJ ENM", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-budweiser.png",
        introduction: ["버드와이저가 홀리뱅에 건넨 키워드는 ‘부드러움’이었습니다. 붉은 무대에서 끊길 듯 이어지는 동작으로 그 감각을 번역한 ‘KING OF BEERS’ 캠페인의 15초 댄스 필름입니다."],
        reference: { label: "버드와이저 코리아 공식 숏폼", url: "https://www.youtube.com/watch?v=ALvq_mpyiBw" },
        youtubeId: "YgGDLFtFqdo", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 24, title: "BARC", client: "BARC", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-barc.jpg",
        introduction: ["재활의학과 의사들이 진료실에서 마주한 걸음에 관한 고민은 리커버리 슬리퍼 바크의 출발점이 됐습니다. 브랜드 필름 ‘Every Step Counts’는 제품을 건네는 짧은 순간에, 매일 내딛는 한 걸음을 더 편안하게 만들겠다는 생각을 담았습니다."],
        reference: { label: "바크 공식 브랜드 필름", url: "https://www.youtube.com/watch?v=SXY9hZeTRvM" },
        youtubeId: "8_rK1Sce96Y", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "AD", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 25, title: "알고보면 OAP", client: "LG UPLUS", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-algobomyeon.png",
        introduction: ["‘비밀번호가 백 자리라면 안전할까?’처럼 일상의 질문에서 디지털 기술의 원리를 찾아가는 LG유플러스의 ‘알고 보면’ 시리즈입니다. 프로그램의 영문명 ‘Inside Algorithm’과 한글 로고가 차례로 등장하는 3D 오프닝을 제작했습니다."],
        reference: { label: "LG유플러스 공식 시리즈", url: "https://www.youtube.com/watch?v=cy2trx1A6fg" },
        youtubeId: "0BtiDbCi5XQ", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "3D", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 26, title: "알쓸문잡 TITLE", client: "국립세계문자박물관", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-alssul.jpg",
        introduction: ["문자는 때로 기록이 되고, 때로 비밀을 감추는 암호가 됩니다. 안현모와 여러 분야의 전문가가 문자를 역사·과학·문화의 관점에서 읽어보는 ‘알아두면 쓸모 있는 문자 잡학사전’ 시즌 3의 오프닝 타이틀입니다."],
        reference: { label: "국립세계문자박물관 공식 시리즈", url: "https://www.youtube.com/watch?v=SC4AFYf6tAQ" },
        youtubeId: "VIyNsCFbM9k", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 27, title: "빵빵토크 TITLE", client: "KB캐피탈", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-bbangbbang.jpg",
        introduction: ["어떤 자동차 디자인은 왜 누구에겐 명작이고 누구에겐 낯설까요? 차를 둘러싼 취향과 의견을 나누는 KB차차차 ‘빵빵토크’의 오프닝입니다. 도로 위 자동차와 말하는 입을 콜라주로 엮어 토크의 시작을 알립니다."],
        reference: { label: "KB차차차 공식 시리즈", url: "https://www.youtube.com/watch?v=6ubGDxdMQpY" },
        youtubeId: "3xJUBTwC19U", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 28, title: "이찌라의 상식 TITLE", client: "ABL생명", category: "DIGITAL COMMERCIAL", thumb: "/digital-thumb-ijjira.png",
        introduction: ["물가는 왜 오르고, 엔화 가치는 왜 달라질까요? 이찌라 선생님이 일상의 뉴스에서 출발해 경제와 생활 속 궁금증을 풀어주는 ABL생명 시리즈입니다. 신문 지면 같은 흑백 화면에 빨간 타이틀을 찍어 코너를 여는 모션그래픽입니다."],
        reference: { label: "ABL생명 공식 시리즈", url: "https://www.youtube.com/watch?v=GihXkD2cgpI" },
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
        introduction: ["침대 광고를 보다가 잠시 멍하니 쉬어도 좋다는 발상. 이 영상은 시몬스가 2022년 선보인 ‘Oddly Satisfying Video’ 캠페인을 들여다봅니다. 반복되는 동작이 주는 편안함을 통해 브랜드가 휴식과 마음 건강을 이야기한 방식을 소개합니다."],
        reference: { label: "시몬스 공식 캠페인 필름", url: "https://www.youtube.com/watch?v=mn_QIhyfa8s" },
        youtubeId: "q7t_lpAsBqU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 32, title: "WACOM X 조용석", client: "WACOM", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-wacom.jpg",
        introduction: ["웹툰 ‘윈드브레이커’의 조용석 작가는 왜 자전거를 주제로 골랐을까요? 한국와콤의 크리에이터 인터뷰에서 캐릭터의 패션과 그림을 계속 그리게 하는 원동력을 이야기합니다. 신티크 프로 27을 직접 써본 소감과 드로잉도 함께 담았습니다."],
        reference: { label: "한국와콤 공식 인터뷰", url: "https://www.youtube.com/watch?v=Ozc7zhA2Wbg" },
        youtubeId: "_VFLDfsLWLc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 33, title: "HYUNDAI'S TASTE", client: "HYUNDAI", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-hyundai.png",
        introduction: ["트럼펫 연주자 한 사람이 어떻게 재즈 바깥의 대중문화까지 바꿨을까요? 현대백화점 문화센터 ‘현대의 취향’이 마일스 데이비스를 조명한 편입니다. 사진과 음반 이미지를 따라가며 그가 재즈의 방향을 바꿔 놓은 순간들을 짚습니다."],
        reference: { label: "현대백화점 문화센터 공식 영상", url: "https://www.youtube.com/watch?v=0THwZDrquMA" },
        youtubeId: "LS8Qkj22tmE", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 34, title: "슈퍼핑거 시즌3", client: "중소벤처기업부", category: "YOUTUBE CONTENTS", thumb: "/youtube-thumb-superfinger.jpg",
        introduction: ["권은비와 이채연이 ‘방학 생활 연구소’의 새 앰버서더로 만났습니다. 중소기업의 해외 진출을 응원하는 웹예능 ‘슈퍼핑거’ 시즌 3의 첫 편으로, 입맛도 성격도 다른 두 친구가 서로의 취향을 알아가며 호흡을 맞춥니다."],
        reference: { label: "펀고스튜디오 공식 에피소드", url: "https://www.youtube.com/watch?v=HsmAT-SmjVc" },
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
        introduction: ["2025년 7월, LG유플러스가 갤럭시 Z 폴드7·플립7의 사전예약을 시작하며 선보인 숏폼입니다. 예약 일정에서 온라인 구매 혜택으로 차례로 넘어가며 새 폴더블을 기다리는 고객에게 필요한 정보를 한 화면씩 전합니다."],
        reference: { label: "LG유플러스 공식 사전예약 캠페인", url: "https://www.youtube.com/watch?v=BXxA_c0NN8M" },
        youtubeId: "PkhVgY7BNNA", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 42, title: "라라소프트 그린핑거", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-greenfinger.png",
        introduction: ["더운 날에도 아기 피부에 닿는 기저귀는 부드러웠으면 하는 마음에서 출발합니다. 그린핑거의 여름용 라라소프트 팬티기저귀를 소개하는 티저로, 구름 위에 누운 아기의 이미지와 밝은 색감으로 촉감을 표현했습니다."],
        reference: { label: "그린핑거 공식 여름 캠페인", url: "https://www.youtube.com/watch?v=lz04gwYGoQY" },
        youtubeId: "4N_XdR--IPc", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 43, title: "화이트 X 빤쮸토끼", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-white.png",
        introduction: ["화이트의 생리대와 팬티라이너 패키지에 빤쮸토끼가 찾아왔습니다. 캐릭터가 화면 안에서 말을 거는 듯한 연출로, 익숙한 생활용품에 새로운 표정을 더한 협업 에디션을 소개하는 SNS 영상입니다."],
        reference: { label: "올리브영 협업 제품 보기", url: "https://www.oliveyoung.co.kr/store/goods/getGoodsDetail.do?goodsNo=A000000212574" },
        youtubeId: "a7Vv3Nl3Y4A", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 44, title: "네이처메이드​ SUS", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-naturemade.png", thumbSize: [819, 1024],
        introduction: ["아이가 자연을 아끼게 되는 첫걸음은 직접 밖에 나가 보고 만져보는 경험이라는 생각에서 출발합니다. 하기스 네이처메이드의 ‘그린플레이’ 캠페인을 소개하는 티저로, 아이의 성장과 앞으로 살아갈 지구를 한 이야기로 잇습니다."],
        reference: { label: "하기스 공식 그린플레이 캠페인", url: "https://www.youtube.com/watch?v=nBlfoiuRDYk" },
        youtubeId: "bp4tMdfTVJU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 45, title: "차차차 탐구생활", client: "KB 차차차", category: "SHORT-FORM", thumb: "/shortform-thumb-chachacha.png",
        introduction: ["비슷해 보이는 중고차 매물 사이에서 무엇부터 비교해야 할까요? ‘KB차차차 탐구생활’ 첫 편은 KB스타픽이 차량 상태를 한 줄 스펙으로 보여주는 과정을 따라가며, 원하는 매물을 추리는 방법을 소개합니다."],
        reference: { label: "KB차차차 공식 숏폼", url: "https://www.youtube.com/watch?v=W3oEW5ZmQxw" },
        youtubeId: "r0D5Gzmz_yM", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 46, title: "THANK U+ 페스타", client: "LG U+", category: "SHORT-FORM", thumb: "/shortform-thumb-thankuplus.png",
        introduction: ["유플러스닷컴이 고객에게 감사를 전한 ‘Thank U+ 페스타’의 모바일 행사 영상입니다. 온라인 스토어에서 진행한 경품 뽑기와 휴대폰 개통 고객 대상 혜택을 짧은 화면 단위로 소개합니다."],
        reference: { label: "LG유플러스 공식 행사 안내", url: "https://www.lguplus.com/display/event/81987" },
        youtubeId: "F_IDU1msf6g", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 50 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 47, title: "ALL DAY 맥스드라이", client: "유한킴벌리", category: "SHORT-FORM", thumb: "/shortform-thumb-alldaymaxdry.png",
        introduction: ["낮에 뛰놀 때와 밤에 잠들 때, 기저귀를 꼭 구분해야 할까요? 하기스 맥스드라이가 던진 질문을 부모와 아이의 하루로 풀었습니다. 낮과 밤을 잇는 장면에 보송함을 강조한 20초 세로 광고입니다."],
        reference: { label: "하기스 공식 광고", url: "https://www.youtube.com/watch?v=BW7FEcGb82Q" },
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
        introduction: ["‘쇼미더머니 9’의 무대 밖에서 래퍼 카키가 다시 마이크를 잡았습니다. Mnet의 비하인드 토크·라이브 콘텐츠 ‘KEEP THE VIBE’ 4회에서 카키의 ‘Heavy Rain’ 무대를 따로 담은 공연 영상입니다."],
        reference: { label: "Mnet 공식 라이브", url: "https://www.youtube.com/watch?v=esOwmWAVUYs" },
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
        introduction: ["아도이가 직접 기획한 유료 온라인 공연에서 부른 ‘Simply’입니다. 인디 뮤지션의 새로운 공연 방식을 지원하는 네이버 온스테이지 후원 라이브의 한 곡으로, 관객이 있는 자리까지 밴드의 합주를 전합니다."],
        reference: { label: "온스테이지 공식 라이브", url: "https://www.youtube.com/watch?v=elhJNn9B81Q" },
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
        introduction: ["상상했던 스무 살과 막상 맞이한 스무 살은 얼마나 닮았을까요? 유토가 앨범 ‘THE MIDNIGHT’에 담긴 ‘스물’을 부르는 슬로바이브 라이브입니다. 푸른 조명 아래 지금의 자신을 기억하려는 목소리에 집중합니다."],
        reference: { label: "슬로바이브 공식 라이브", url: "https://www.youtube.com/watch?v=ggS--aqacEk" },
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
        introduction: ["부산의 겨울 바다가 보이는 루프탑에 음악평론가 김윤하와 뮤지션 이바다, 세이수미가 모였습니다. ‘NOT SEOUL Talk’ 부산 편의 첫 이야기로, 공연 무대에서 잠시 벗어나 도시와 음악에 대해 대화를 나눕니다."],
        reference: { label: "슬로바이브 공식 에피소드", url: "https://www.youtube.com/watch?v=l6qoMIbMNoo" },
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
        introduction: ["2022년 시드니 쿠도스 뱅크 아레나에서 열린 한류팝페스트의 헤드라이너 카이를 소개하는 스페셜 영상입니다. 짧게 교차하는 퍼포먼스 컷으로, 아티스트가 무대에 오르기 직전의 기대감을 끌어올립니다."],
        reference: { label: "한류팝페스트 시드니 공식 행사 영상", url: "https://www.youtube.com/watch?v=1A5Ioytyhxs" },
        youtubeId: "-y71a9u1rQU", role: "End-to-End Production", contributions: [
            { label: "Planning", value: 100 },
            { label: "Design", value: 100 },
            { label: "Edit", value: 100 },
            { label: "Post-production", value: 100 }
        ]
    },
    {
        id: 56, title: "2022 부산 국제 ROCK FESTIVAL", client: "Music Client", category: "MUSIC & SHOW", thumb: "/music-thumb-busanrock.png",
        introduction: ["2022년 10월, 부산 삼락생태공원에서 이틀간 펼쳐진 부산국제록페스티벌의 티저입니다. 바스틸, 넬, 루시를 비롯한 출연진의 이름과 이미지를 박자에 맞춰 넘기며 그해의 라인업을 30초에 담았습니다."],
        reference: { label: "부산국제록페스티벌 공식 티저", url: "https://www.youtube.com/watch?v=COTkWs47tvI" },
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
