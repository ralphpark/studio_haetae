import type { Locale } from "@/i18n/dict";

type Text = { title: string; category: string; description: string; challenge?: string; solution?: string };

export type Work = {
  slug: string;
  url?: string;
  images: string[];
  video?: string; // 모션 작품: 마우스를 올리면 미리보기, 모달에서는 소리와 함께 재생
  preview?: string; // 개발 작품: 마우스를 올렸을 때만 재생하는 화면 녹화
  vertical?: boolean; // 숏폼: 모달에서 9:16으로 재생
  featured?: boolean; // 홈 화면에 내보낼 대표작. 나머지는 /work(작업 전체)에만 나온다
  features: string[];
} & Record<Locale, Text>;

export const motionWorks: Work[] = [
  {
    slug: "viralquest-3d",
    featured: true,
    images: ["/motion/viralquest.jpg"],
    video: "/motion/viralquest.mp4",
    features: ["3D Motion", "Three.js", "Kinetic Typography", "Narration", "30s"],
    ko: {
      title: "ViralQuest 3D Film",
      category: "3D Product Explainer",
      description:
        "검증된 조회수만큼만 광고비가 쓰이는 퍼포먼스 마케팅 서비스를 30초 원테이크 3D 영상으로 설명했습니다. 조회 검증부터 예산 집행, 크리에이터 지급까지 한 흐름으로 이어집니다.",
    },
    en: {
      title: "ViralQuest 3D Film",
      category: "3D Product Explainer",
      description:
        "A 30-second one-take 3D film explaining a performance marketing service where budget is spent only on verified views — from view verification to budget spend and creator payouts in one continuous flow.",
    },
  },
  {
    slug: "simda-2d",
    featured: true,
    images: ["/motion/simda.jpg"],
    video: "/motion/simda.mp4",
    features: ["2D Animation", "Character", "Watercolor Texture", "Narration", "30s"],
    ko: {
      title: "SIMDA 2D Film",
      category: "2D Character Explainer",
      description:
        "동네 꽃집의 식물을 선물로 보내는 과정을 수채화 질감의 2D 캐릭터 애니메이션으로 풀었습니다. 지역 선택부터 선물 링크 전달까지 서비스 흐름을 따뜻한 톤으로 보여 줍니다.",
    },
    en: {
      title: "SIMDA 2D Film",
      category: "2D Character Explainer",
      description:
        "A watercolor-textured 2D character animation showing how to send a plant from a local flower shop as a gift — from choosing a neighborhood to sharing the gift link, told in a warm tone.",
    },
  },
  {
    slug: "dalgung-25d",
    featured: true,
    images: ["/motion/dalgung.jpg"],
    video: "/motion/dalgung.mp4",
    features: ["2.5D Motion", "Character", "UI Motion", "Narration", "30s"],
    ko: {
      title: "DALGUNG 2.5D Film",
      category: "2.5D Character Explainer",
      description:
        "태어난 날을 넣으면 그날 밤하늘을 그림 한 장으로 그려 주는 달궁 서비스를, 관상감 천문관 '서운'이 안내하는 30초 영상으로 만들었습니다. 생년월일 입력부터 12궁 원판, 완성된 하늘 그림까지 서비스 화면이 캐릭터 동작과 함께 이어집니다. 캐릭터 동작은 AI 영상 생성으로 만들고, 화면 모션·타이포·편집은 직접 작업했습니다.",
    },
    en: {
      title: "DALGUNG 2.5D Film",
      category: "2.5D Character Explainer",
      description:
        "A 30-second film for Dalgung, a service that draws the night sky of the day you were born, guided by Seoun, a royal astronomer character. Birth-date input, the zodiac wheel and the finished sky drawing flow together with the character. Character motion is AI-generated; screen motion, typography and editing are ours.",
    },
  },
  {
    slug: "haetae-typo",
    featured: true,
    images: ["/motion/haetae.jpg"],
    video: "/motion/haetae.mp4",
    features: ["Kinetic Typography", "Korean Type", "Beat Sync", "Narration", "30s"],
    ko: {
      title: "STUDIO HAETAE Type Film",
      category: "Kinetic Typography",
      description:
        "스튜디오 해태 브랜드 필름입니다. \"멈춰 있는 화면을, 움직이게.\"라는 한 문장을 한글 키네틱 타이포로 풀었습니다. 누르면 반응하고, 채우면 차오르고, 고르면 피어나는 UI 동작을 글자의 움직임으로 보여 주고, 120BPM 박자에 컷과 글자를 맞췄습니다.",
    },
    en: {
      title: "STUDIO HAETAE Type Film",
      category: "Kinetic Typography",
      description:
        "Our own brand film. One line — \"Make still screens move\" — told through Korean kinetic typography. Press, fill and pick interactions are acted out by the letters themselves, with every cut and word locked to a 120 BPM beat.",
    },
  },
  {
    slug: "mulgyeol-serum",
    featured: true,
    images: ["/motion/mulgyeol.jpg"],
    video: "/motion/mulgyeol.mp4",
    vertical: true,
    features: ["Blender", "AI Image-to-Video", "Beat Cut", "End Card", "9:16", "18s"],
    ko: {
      title: "MULGYEOL Serum Film",
      category: "Cosmetic Product Film",
      description:
        "가상 브랜드 MULGYEOL의 하이드라 세럼 세로 광고입니다. Blender로 병 모델과 라벨을 만들고, 이를 바탕으로 AI 이미지·영상 생성으로 버블·세럼 방울·수분 구슬 장면을 만들었습니다. 123BPM 두 마디마다 컷을 넘기고, 음악이 끝나는 자리에 엔드 카드를 맞췄습니다.",
    },
    en: {
      title: "MULGYEOL Serum Film",
      category: "Cosmetic Product Film",
      description:
        "A vertical ad for the hydra serum of MULGYEOL, a fictional brand. The bottle and label were modeled in Blender, then used as the base for AI image and video generation of the bubble, droplet and water-sphere shots. Cuts land every two bars at 123 BPM, and the end card lands where the music ends.",
    },
  },
];

// 숏폼 편집 샘플: 인물·브랜드는 모두 AI로 만든 가상 샘플이고 편집은 직접 했다 (원본: 드라이브 "크몽 포트폴리오 샘플 (AI 원본)")
export const shortWorks: Work[] = [
  {
    slug: "short-poky",
    featured: true,
    images: ["/shorts/01.jpg"],
    video: "/shorts/01.mp4",
    vertical: true,
    features: ["Hook", "Keyword Captions", "Zoom Cuts", "SFX", "23s"],
    ko: { title: "POKY 미니블렌더", category: "제품·쇼핑몰 홍보", description: "가상 브랜드의 무선 미니블렌더 홍보 쇼츠입니다. 첫 2초에 \"아직도 믹서기 설거지하세요?\"로 붙잡고, 키워드만 강조한 큰 자막과 컷마다 줌인·효과음으로 리듬을 만든 뒤, 사용법 3단계에서 링크 유도로 마무리합니다." },
    en: { title: "POKY Mini Blender", category: "Product & E-commerce Promo", description: "A promo short for a fictional cordless mini blender. A problem hook in the first two seconds, big captions with only the keywords highlighted, zoom-ins and sound effects on every cut, then three usage steps ending in a link CTA." },
  },
  {
    slug: "short-hwarodam",
    featured: true,
    images: ["/shorts/02.jpg"],
    video: "/shorts/02.mp4",
    vertical: true,
    features: ["Close-up Hook", "Box Captions", "Sticker Pops", "Store Flow", "21s"],
    ko: { title: "화로담 숯불갈비", category: "음식·매장 홍보", description: "가상 숯불갈비집 홍보 쇼츠입니다. 지글지글 클로즈업과 \"불향이 이렇게 진하다고?\" 질문으로 시작해 중앙 박스 자막과 키워드 스티커로 메뉴 포인트를 찍고, 외관부터 굽기·한입·찌개까지 매장 동선을 20초에 담았습니다." },
    en: { title: "Hwarodam BBQ", category: "Restaurant & Store Promo", description: "A promo short for a fictional charcoal BBQ restaurant. It opens on a sizzling close-up and a question hook, stamps menu highlights with center box captions and keyword stickers, and fits the whole visit — storefront, grilling, first bite, stew — into 20 seconds." },
  },
  {
    slug: "short-salary-lab",
    featured: true,
    images: ["/shorts/03.jpg"],
    video: "/shorts/03.mp4",
    vertical: true,
    features: ["Jump Cut", "Karaoke Captions", "Punch-in", "B-roll", "Graphic Cards", "27s"],
    ko: { title: "월급연구소", category: "정보·재테크", description: "크리에이터가 폰으로 찍어 보낸 셀프 토킹헤드를 가정해 정보형 쇼츠로 편집했습니다. 숨 쉬는 틈과 말 더듬는 구간을 점프컷으로 잘라 템포를 올리고, 단어 단위 카라오케 자막·펀치인 줌·이름 자막을 넣은 뒤, 말로만 설명하는 부분은 B-roll과 그래픽 카드로 덮었습니다." },
    en: { title: "Salary Lab", category: "Finance & Info", description: "Edited as if a creator sent us a selfie talking-head take. Jump cuts remove pauses and stumbles, word-by-word karaoke captions, punch-in zooms and a name lower third add pace, and B-roll plus graphic cards cover the talk-only parts." },
  },
  {
    slug: "short-gyeol-skin",
    featured: true,
    images: ["/shorts/04.jpg"],
    video: "/shorts/04.mp4",
    vertical: true,
    features: ["Chapter Cards", "Minimal Captions", "Ad-safe Copy", "23s"],
    ko: { title: "결 스킨랩", category: "뷰티·건강", description: "가상 스킨케어 브랜드의 세안 습관 4가지 쇼츠입니다. 의료광고 심의에 걸리는 효능·전후 비교 표현 없이 루틴 정보형으로 구성하고, 01~04 챕터 카드 전환과 얇은 미니멀 자막으로 매거진 같은 브랜드 톤을 지켰습니다." },
    en: { title: "Gyeol Skin Lab", category: "Beauty & Wellness", description: "Four face-washing habits for a fictional skincare brand. Built as routine tips without the efficacy or before/after claims that trip ad regulations, with 01–04 chapter cards and thin minimal captions for a magazine-like brand tone." },
  },
  {
    slug: "short-junho-tv",
    images: ["/shorts/05.jpg"],
    video: "/shorts/05.mp4",
    vertical: true,
    features: ["Split Screen", "Reaction Cut", "Shake & Slow-mo", "SFX", "21s"],
    ko: { title: "준호TV", category: "게임·스트리머 클립", description: "가상 스트리머의 GTA6 비행기 착륙 도전 클립입니다. 위 페이스캠·아래 게임 화면·가운데 대형 자막 레이아웃으로, 긴 방송에서 리액션이 터지는 순간만 골라 20초로 줄이고 흔들림·펀치인·슬로모션·타격음으로 웃음 포인트를 살렸습니다. 게임 화면은 GameOn Sonu 채널이 재사용을 허락한 플레이 영상입니다." },
    en: { title: "Junho TV", category: "Gaming & Streamer Clip", description: "A GTA6 plane-landing attempt by a fictional streamer. Facecam on top, gameplay below and huge captions in between; only the moments where the reaction lands are cut down to 20 seconds, with shake, punch-ins, slow motion and impact sounds. Gameplay credit: GameOn Sonu (free to use)." },
  },
  {
    slug: "short-small-days",
    images: ["/shorts/06.jpg"],
    video: "/shorts/06.mp4",
    vertical: true,
    features: ["Handwritten Captions", "REC Timestamp", "Crossfade", "Comment CTA", "23s"],
    ko: { title: "소소한 하루", category: "브이로그·일상", description: "직장인의 퇴근 후 2시간을 담은 1인칭 브이로그입니다. 손글씨 자막과 다이어리식 제목으로 일기장 같은 감성을 내고, REC 타임스탬프와 크로스페이드로 시간 흐름을 자연스럽게 잇고, 댓글을 부르는 질문으로 마무리했습니다." },
    en: { title: "Small Days", category: "Vlog & Daily Life", description: "A first-person vlog of an office worker's two hours after work. Handwritten captions and a diary-style title give it a journal feel, REC timestamps and crossfades carry the passing time, and it closes with a question that invites comments." },
  },
  {
    slug: "short-gonggandam",
    images: ["/shorts/07.jpg"],
    video: "/shorts/07.mp4",
    vertical: true,
    features: ["Before/After Wipe", "Split Compare", "Box Captions", "22s"],
    ko: { title: "공간담 인테리어", category: "부동산·인테리어", description: "20년 된 아파트 거실의 비포·애프터 쇼츠입니다. 비포를 충분히 보여 준 뒤 대사 타이밍에 맞춘 와이프 전환으로 변화를 드러내고, BEFORE/AFTER 라벨과 상하 분할 비교로 한눈에 보이게 했습니다. 시공 사진·영상만 있으면 만들 수 있는 구성입니다." },
    en: { title: "Gonggandam Interior", category: "Real Estate & Interior", description: "A before-and-after of a 20-year-old apartment living room. The before is held long enough, then a wipe timed to the line reveals the change, with BEFORE/AFTER labels and a split-screen comparison. Works from nothing more than site photos and clips." },
  },
  {
    slug: "short-bareunsum",
    images: ["/shorts/08.jpg"],
    video: "/shorts/08.mp4",
    vertical: true,
    features: ["3-Step Structure", "Progress Dots", "B-roll Overlay", "End Card", "17s"],
    ko: { title: "바른숨내과", category: "전문직 · 의료", description: "원장님이 직접 찍어 보낸 원본을 가정한 건강 정보 쇼츠 \"집에서 혈압 잴 때 피할 3가지\"입니다. 순서 배지와 진행 점으로 지금 몇 번째인지 보여 주고, 음성은 끊지 않은 채 B-roll·스티커·스탬프로 이탈을 막고, 병원 엔딩 카드로 저장을 유도합니다." },
    en: { title: "Bareunsum Clinic", category: "Professional · Medical", description: "A health-tip short — three things to avoid when checking blood pressure at home — edited as if the doctor sent a self-shot take. Step badges and progress dots show where you are, B-roll, stickers and stamps play over uninterrupted audio, and a clinic end card asks viewers to save it." },
  },
  {
    slug: "short-ongyeol-law",
    images: ["/shorts/09.jpg"],
    video: "/shorts/09.mp4",
    vertical: true,
    features: ["Reenactment", "Numbered Stamps", "Statute Cards", "Brand Bar", "16s"],
    ko: { title: "법률사무소 온결", category: "전문직 · 법률", description: "\"보증금을 못 받았는데 다음 주에 이사 가야 해요\" 상담 재연으로 시작해 내용증명 → 임차권등기명령 → 지급명령 순서를 안내하는 법률 정보 쇼츠입니다. 도장 번호·B-roll·법조문 카드로 순서를 시각화하고, 브랜드 바로 사무소 이름을 함께 노출했습니다." },
    en: { title: "Ongyeol Law Office", category: "Professional · Legal", description: "Opens with a reenacted consultation — a tenant who hasn't gotten the deposit back but must move next week — then walks through the legal steps in order. Numbered stamps, B-roll and statute cards make the sequence visual, while a brand bar keeps the firm's name on screen." },
  },
];

export const devWorks: Work[] = [
  {
    "slug": "simgo",
    "featured": true,
    "url": "https://simgo.kr",
    "images": [
      "/work/simgo/1.jpg",
      "/work/simgo/2.jpg",
      "/work/simgo/3.jpg",
      "/work/simgo/4.jpg",
      "/work/simgo/5.jpg",
      "/work/simgo/6.jpg"
    ],
    "features": [
      "Cafe24",
      "SmartDesign",
      "HTML/CSS",
      "jQuery"
    ],
    "ko": {
      "title": "SIMGO Store",
      "category": "Brand Commerce",
      "description": "(주)에스아이엠지오가 운영하는 식물 브랜드 심다(simda)의 자사몰 simgo.kr을 Cafe24 기반으로 구축했습니다. 식물생활키트와 국제어린이양육기구 컴패션과 협업한 수경식물키트 등 브랜드 상품을 큐레이션해 판매합니다.",
      "challenge": "협업 상품의 취지와 구성을 충분히 전하면서도, 운영자가 상품·주문·결제를 직접 관리할 수 있는 가벼운 쇼핑몰이 필요했습니다.",
      "solution": "Cafe24 스마트디자인 스킨을 화이트 기반의 미니멀한 레이아웃으로 정리해 메인 비주얼, Featured Products, 카테고리·상세 페이지를 구성했습니다. 상세 페이지에는 협업 브랜드 소개와 구성품 안내를 담아 상품 스토리가 구매로 자연스럽게 이어지도록 했습니다."
    },
    "en": {
      "title": "SIMGO Store",
      "category": "Brand Commerce",
      "description": "We built simgo.kr on Cafe24 as the official online store of simda, the plant brand run by SIMGO Co., Ltd. It sells curated brand products, including plant-living kits and a hydroponic kit made in collaboration with the child-sponsorship charity Compassion.",
      "challenge": "The store had to explain the purpose and contents of each collaboration product while staying light enough for the team to manage products, orders and payments on their own.",
      "solution": "We reworked a Cafe24 SmartDesign skin into a minimal white layout with a main visual, Featured Products, category pages and product detail pages. Detail pages introduce the collaborating brands and walk through each kit's components, so the product story leads naturally into the purchase."
    }
  },
  {
    "slug": "simda-home",
    "featured": true,
    "url": "https://simda.kr",
    "images": [
      "/work/simda-home/1.jpg",
      "/work/simda-home/2.jpg",
      "/work/simda-home/3.jpg",
      "/work/simda-home/4.jpg",
      "/work/simda-home/5.jpg",
      "/work/simda-home/6.jpg"
    ],
    "preview": "/work/simda-home/preview.mp4",
    "features": [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Lenis",
      "Express",
      "PostgreSQL"
    ],
    "ko": {
      "title": "SIMDA Brand Site",
      "category": "Brand Website & Motion",
      "description": "2016년부터 공간 식물 큐레이션을 이어 온 식물 브랜드 심다(simda)의 공식 홈페이지를 리뉴얼했습니다. 브랜드 스토리, 서비스, 포트폴리오, 매거진, 예약상담을 한 흐름으로 묶고 스크롤에 반응하는 모션으로 브랜드의 차분한 감도를 살렸습니다.",
      "challenge": "사진이 중심인 브랜드 사이트에 모션을 더하면 무겁고 산만해지기 쉬워, 감도와 성능·접근성을 함께 지키는 것이 과제였습니다.",
      "solution": "승인된 시안을 기준으로 Framer Motion 기반의 Reveal·Parallax·Scale-on-scroll 컴포넌트와 Lenis 스무스 스크롤, 세션당 한 번 재생되는 로고 로더를 구현하고 동작 줄이기(reduced motion) 설정에도 대응했습니다. 포트폴리오·매거진·대표 이미지는 기존 관리자 화면과 API에 연결해 코드 수정 없이 콘텐츠를 교체할 수 있게 했습니다."
    },
    "en": {
      "title": "SIMDA Brand Site",
      "category": "Brand Website & Motion",
      "description": "We redesigned the official website of simda, a plant brand that has curated plants for spaces since 2016. Brand story, services, portfolio, magazine and consultation booking now read as one flow, with scroll-driven motion that carries the brand's calm tone.",
      "challenge": "Adding motion to a photo-led brand site easily makes it heavy and noisy, so the task was to keep the mood while protecting performance and accessibility.",
      "solution": "Working from the approved mockup, we built Framer Motion reveal, parallax and scale-on-scroll components, Lenis smooth scrolling and a logo loader that plays once per session, all honoring the reduced-motion setting. Portfolio, magazine and key images are wired to the existing admin and API, so content can be swapped without touching code."
    }
  },
  {
    slug: "saas",
    images: ["/saas1.jpg", "/saas2.jpg", "/saas3.jpg", "/saas4.jpg"],
    features: ["React", "Express", "Drizzle ORM", "Gemini AI", "PortOne"],
    ko: {
      title: "SaaS Project",
      category: "Performance Marketing SaaS",
      description:
        "조회수 기반의 퍼포먼스 마케팅 성과를 실시간으로 추적하고 정산하는 투명한 크리에이터 생태계를 구축했습니다. SNS 공식 API와 AI 기술을 결합하여 데이터 신뢰성과 운영 효율을 극대화했습니다.",
      challenge: "기존 마케팅 시장의 불투명한 성과 측정 방식과 수동 정산 프로세스로 인한 신뢰 저하 및 운영 리소스 낭비가 심각했습니다.",
      solution:
        "YouTube, Instagram, TikTok 공식 API를 연동하여 실시간 조회수를 검증하고, PortOne 파트너 정산 시스템을 통해 자동화된 수익 분배 구조를 설계했습니다. 또한 Gemini AI를 이용한 콘텐츠 분석 기능을 제공합니다.",
    },
    en: {
      title: "SaaS Project",
      category: "Performance Marketing SaaS",
      description:
        "A transparent creator ecosystem that tracks and settles view-based performance marketing results in real time, combining official social media APIs with AI for reliable data and efficient operations.",
      challenge: "Opaque performance measurement and manual settlement in the existing market eroded trust and wasted operating resources.",
      solution:
        "We verified views in real time through the official YouTube, Instagram and TikTok APIs and designed automated revenue sharing on PortOne's partner settlement system, plus Gemini AI–powered content analysis.",
    },
  },
  {
    "slug": "simda-me",
    "url": "https://www.simda.me",
    "images": [
      "/work/simda-me/1.jpg",
      "/work/simda-me/2.jpg",
      "/work/simda-me/3.jpg",
      "/work/simda-me/4.jpg",
      "/work/simda-me/5.jpg",
      "/work/simda-me/6.jpg"
    ],
    "features": [
      "React",
      "Express",
      "Supabase",
      "Gemini AI",
      "Google Maps",
      "PortOne"
    ],
    "ko": {
      "title": "SIMDA.ME",
      "category": "AI Local Commerce Platform",
      "description": "판매자가 그날 찍은 실물 사진으로 상품을 올리고, 소비자는 반경 10km 안의 동네 꽃집·식물 가게에서 바로 사거나 견적을 요청하는 로컬 커머스 플랫폼입니다. Gemini AI 선물 상담과 식물 도감, 기업 구매, 식물관리 구독까지 더한 최신 버전입니다.",
      "challenge": "주문·결제·배송·정산 위에 기업 월 결제, 정기 구독, 선물, 보장 환불이 더해지면서 구매자·판매자·기업·큐레이터·관리자 역할이 얽힌 거래 흐름을 안정적으로 맞물리는 것이 핵심 과제였습니다.",
      "solution": "PortOne 결제와 주간 판매자 정산, 페이플 정기결제, 세금계산서 발행을 연동해 거래 흐름을 자동화하고, 서버 측 상품 사진 배경 제거와 브라우저 내 상품 영상 압축으로 판매자의 등록 부담을 줄였습니다. 기업 고객에게는 네 가지 조건만 정하면 AI가 근처 가게의 실제 상품을 골라 주는 빠른 주문과, AI 에이전트용 읽기 전용 MCP 상품 검색 서버를 제공합니다."
    },
    "en": {
      "title": "SIMDA.ME",
      "category": "AI Local Commerce Platform",
      "description": "A local commerce platform where sellers list products with photos taken that day, and buyers order directly or request quotes from flower and plant shops within a 10 km radius. The latest version adds a Gemini AI gift consultant, a plant encyclopedia, business purchasing and plant-care subscriptions.",
      "challenge": "Business monthly billing, subscriptions, gifting and guarantee refunds were layered on top of ordering, payment, delivery and settlement, so the core task was keeping a flow shared by buyers, sellers, businesses, curators and admins reliable.",
      "solution": "We automated the money flow by integrating PortOne payments, weekly seller settlement, Payple recurring billing and tax-invoice issuance, and cut listing effort with server-side background removal for product photos and in-browser compression of product videos. Business customers get a quick order where AI picks real products from nearby shops after four simple choices, plus a read-only MCP product search server for AI agents."
    }
  },
  {
    slug: "lms",
    images: ["/lms1.jpg", "/lms2.jpg", "/lms3.jpg", "/lms4.jpg", "/lms5.jpg", "/lms6.jpg", "/lms7.jpg", "/lms8.jpg"],
    features: ["React", "Express", "Drizzle ORM", "PostgreSQL", "Firebase", "WebSocket"],
    ko: {
      title: "Education LMS",
      category: "Career Consulting & LMS",
      description:
        "한양대학교 학생들을 위한 커리어 컨설팅 예약 및 학습 관리 플랫폼을 구축했습니다. 학생·컨설턴트·코디네이터·관리자 4개 역할 기반의 상담 예약 시스템과 Vimeo 연동 LMS, 설문조사, 실시간 알림까지 통합한 올인원 교육 포털입니다.",
      challenge:
        "4개 역할별 복잡한 권한 체계와 상담 예약 시 동시성 충돌(오버부킹) 문제, 그리고 48시간 취소 규칙 등 비즈니스 로직이 복잡하게 얽혀 있어 안정적인 상태 관리가 핵심 과제였습니다.",
      solution:
        "Drizzle ORM과 PostgreSQL 트랜잭션으로 예약 동시성을 제어하고, WebSocket 기반 실시간 알림과 Zoom 연동 화상 상담, Firebase Storage 파일 관리, Channel.io 채팅까지 통합하여 원스톱 컨설팅 환경을 완성했습니다.",
    },
    en: {
      title: "Education LMS",
      category: "Career Consulting & LMS",
      description:
        "A career consulting booking and learning management platform for Hanyang University students — an all-in-one portal combining role-based booking for students, consultants, coordinators and admins with a Vimeo-powered LMS, surveys and real-time notifications.",
      challenge:
        "Four roles with complex permissions, booking concurrency (overbooking) and rules such as 48-hour cancellation made reliable state management the core challenge.",
      solution:
        "We controlled booking concurrency with Drizzle ORM and PostgreSQL transactions, and integrated WebSocket notifications, Zoom video sessions, Firebase Storage and Channel.io chat into a one-stop consulting environment.",
    },
  },
  {
    "slug": "rankshorts",
    "featured": true,
    "images": [
      "/work/rankshorts/1.jpg",
      "/work/rankshorts/2.jpg",
      "/work/rankshorts/3.jpg",
      "/work/rankshorts/4.jpg"
    ],
    "features": [
      "Python",
      "FFmpeg",
      "Pillow",
      "Gemini",
      "Tesseract OCR",
      "YouTube Data API"
    ],
    "ko": {
      "title": "Shorts Automation",
      "category": "AI Content Pipeline",
      "description": "주제 기획부터 소스 수집, 중복 제거, 품질·권리 점검, 편집·합성, 예약 업로드, 성과 측정까지 랭킹형 유튜브 쇼츠 제작 전 과정을 자동화한 파이프라인을 설계했습니다. 매일 정해진 시각에 스스로 실행되고, 측정 결과가 다음 날 주제 기획으로 다시 들어가는 순환 구조입니다.",
      "challenge": "사람 손 없이 하루 여러 편을 만들다 보면 중복 소스, 자막이 박힌 클립, 주제와 맞지 않는 장면, 권리 문제, 실행 중 멈춤이 그대로 결과물에 섞이기 쉬웠습니다.",
      "solution": "지각 해시 기반 시각 중복 제거, OCR 사전 필터, 비전 모델 QA, 차단 목록·저작권 상태 점검을 단계별 관문으로 두고, FFmpeg·Pillow로 랭킹 리스트·주제별 타이틀·원작자 표기·BGM을 합성하는 렌더 템플릿을 만들었습니다. 5분 주기 워치독이 멈춘 실행을 감지해 복구하고, 일일 정산기와 조회수 스냅샷·시청 유지율 측정으로 하루 결과를 검증합니다."
    },
    "en": {
      "title": "Shorts Automation",
      "category": "AI Content Pipeline",
      "description": "We designed a pipeline that automates the whole production of ranking-style YouTube Shorts: topic planning, source collection, deduplication, quality and rights checks, editing and compositing, scheduled upload and performance measurement. It runs on its own at fixed times every day, and each day's measurements feed back into the next day's topic plan.",
      "challenge": "Producing several videos a day without hands on the wheel makes it easy for duplicate sources, clips with burned-in captions, off-topic scenes, rights issues and stalled runs to slip into the output.",
      "solution": "Perceptual-hash visual dedup, an OCR pre-filter, vision-model QA and a blocklist and copyright-status check act as successive gates, followed by a render template that composites the rank list, per-topic titles, creator credit and BGM with FFmpeg and Pillow. A 5-minute watchdog detects and recovers stalled runs, while a daily reconciler, view snapshots and retention data verify each day's results."
    }
  },
];

export type Cat = "motion" | "shortform" | "dev";
export const workLists: Record<Cat, Work[]> = { motion: motionWorks, shortform: shortWorks, dev: devWorks };
export const isCat = (v: unknown): v is Cat => typeof v === "string" && Object.hasOwn(workLists, v);
export const findWork = (slug?: string) => Object.values(workLists).flat().find((w) => w.slug === slug);
