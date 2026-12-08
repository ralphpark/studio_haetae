export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const ko = {
  meta: {
    title: "Studio HaeTae | 모션그래픽 · 숏폼 영상 · 개발 & 자동화",
    description: "모션그래픽과 숏폼 영상 편집, 그리고 웹·앱 개발과 AI 자동화까지 한 팀에서 만드는 스튜디오 해태입니다.",
  },
  nav: { work: "WORK", services: "SERVICES", process: "PROCESS", contact: "CONTACT", menu: "MENU", close: "CLOSE" },
  hero: {
    eyebrow: "Motion Graphics · Short-form · Development",
    tagline: "움직이는 이야기, 작동하는 시스템.",
    sub: "모션그래픽과 숏폼 영상, 그리고 그 뒤를 받치는 웹·자동화까지 한 팀에서 만듭니다.",
    cta: "프로젝트 문의",
    work: "작업 보기",
    scroll: "SCROLL",
  },
  services: {
    heading: ["WHAT WE", "MAKE"],
    intro: "12년 대기업 연구원 출신, 현 스타트업 CTO가 이끄는 스튜디오. 기획부터 제작, 배포까지 직접 책임집니다.",
    items: [
      {
        title: "Motion Graphics",
        label: "모션그래픽",
        desc: "제품과 서비스를 30초 안에 이해시키는 2D·3D 모션. 원고와 스토리보드부터 내레이션, 사운드까지 만듭니다.",
        list: ["제품·서비스 소개 영상", "브랜드 필름", "앱 UI 모션", "키네틱 타이포그래피"],
      },
      {
        title: "Short-form Editing",
        label: "숏폼 영상 편집",
        desc: "쇼츠·릴스·틱톡의 빠른 호흡에 맞춘 편집. 자막, 효과, 음악까지 플랫폼 문법대로 다듬습니다.",
        list: ["유튜브 쇼츠", "인스타그램 릴스", "틱톡", "월 단위 운영 편집"],
      },
      {
        title: "Dev & Automation",
        label: "개발 & 자동화",
        desc: "기업 홈페이지와 웹 서비스, 그리고 반복 업무를 없애는 AI·워크플로우 자동화를 만듭니다.",
        list: ["기업 홈페이지", "웹·앱 서비스", "AI 챗봇", "콘텐츠 자동화"],
      },
    ],
  },
  work: {
    heading: ["SELECTED", "WORKS"],
    sub: "움직임으로 설명하고, 코드로 작동시킨 작업들입니다.",
    groups: { motion: "Motion Graphics", shortform: "Short-form", dev: "Development & Automation" },
    play: "PLAY",
    view: "VIEW",
    soon: "YOUR SHORTS NEXT",
    soonDesc: "촬영 원본만 보내 주세요. 이렇게 편집해 드립니다.",
    soonCta: "채팅으로 상담하기",
    aiNote: "숏폼 샘플의 인물·브랜드·매장은 모두 AI로 만든 가상 샘플입니다. 구성·컷·자막·효과음·모션그래픽 편집은 직접 작업했습니다.",
    challenge: "The Challenge",
    solution: "The Solution",
    stack: "Tools & Stack",
    close: "CLOSE",
    visit: "사이트 방문",
    next: "다음 이미지",
    all: "전체 보기",
    archive: { title: "작업 전체", heading: ["ALL", "WORKS"], sub: "지금까지 만든 작업 전체입니다. 분야별로 골라 보세요.", all: "ALL" },
  },
  process: {
    heading: ["HOW WE", "WORK"],
    sub: "영상이든 개발이든, 같은 4단계로 투명하게 진행합니다.",
    steps: [
      { title: "Discovery", subtitle: "상담 & 분석", desc: "목표와 타깃, 결과물이 쓰일 곳을 먼저 파악합니다. AI 채팅 상담과 1:1 미팅으로 방향을 정합니다." },
      { title: "Concept", subtitle: "기획 & 설계", desc: "영상은 원고·스토리보드·스타일 프레임을, 개발은 화면 설계와 기술 구조를 확정합니다." },
      { title: "Production", subtitle: "제작 & 개발", desc: "중간 결과를 계속 공유하며 만듭니다. 피드백은 다음 회차에 바로 반영합니다." },
      { title: "Delivery", subtitle: "납품 & 런칭", desc: "영상은 플랫폼 규격별로 납품하고, 서비스는 배포 후 운영까지 함께합니다." },
    ],
  },
  contact: {
    heading: ["LET'S MAKE", "IT MOVE"],
    sub: "오른쪽 아래 채팅으로 편하게 말씀해 주세요. AI가 필요한 내용을 정리해 바로 전달하고, 영업일 1일 안에 직접 답장드립니다.",
    button: "채팅으로 상담 시작",
  },
  chat: {
    open: "상담 채팅 열기",
    title: "Studio HaeTae",
    status: "보통 하루 안에 답장드려요",
    greeting:
      "안녕하세요, 스튜디오 해태입니다. 어떤 작업을 생각하고 계신가요? 아래에서 고르시거나 편하게 적어 주세요. 참고 사진이나 영상 링크도 함께 보내 주시면 좋아요.",
    quick: ["모션그래픽", "숏폼 영상 편집", "홈페이지·앱 개발", "업무 자동화"],
    placeholder: "메시지를 입력하세요",
    attach: "사진 첨부",
    send: "보내기",
    sending: "전달하는 중…",
    sent: "문의가 전달되었습니다. 영업일 1일 안에 메일로 답장드릴게요.",
    error: "잠시 문제가 생겼어요. 다시 시도하시거나 hello@haetae.studio로 메일 주세요.",
    tooMany: "사진은 최대 4장까지 첨부할 수 있어요.",
    photo: "사진 첨부",
    privacy: "보내 주신 정보는 상담 목적으로만 사용합니다.",
    restart: "새 상담 시작",
  },
};

export type Dict = typeof ko;

const en: Dict = {
  meta: {
    title: "Studio HaeTae | Motion Graphics · Short-form · Dev & Automation",
    description: "Studio HaeTae makes motion graphics, short-form video, and the web, app and AI automation behind them — all in one team.",
  },
  nav: { work: "WORK", services: "SERVICES", process: "PROCESS", contact: "CONTACT", menu: "MENU", close: "CLOSE" },
  hero: {
    eyebrow: "Motion Graphics · Short-form · Development",
    tagline: "Stories that move. Systems that work.",
    sub: "Motion graphics, short-form video, and the web & automation behind them — made by one team.",
    cta: "Start a Project",
    work: "View Work",
    scroll: "SCROLL",
  },
  services: {
    heading: ["WHAT WE", "MAKE"],
    intro: "Led by a former corporate R&D researcher of 12 years, now a startup CTO. We own every step from concept to delivery.",
    items: [
      {
        title: "Motion Graphics",
        label: "Motion Graphics",
        desc: "2D and 3D motion that explains a product in 30 seconds — from script and storyboard to narration and sound.",
        list: ["Product explainers", "Brand films", "App UI motion", "Kinetic typography"],
      },
      {
        title: "Short-form Editing",
        label: "Short-form Editing",
        desc: "Fast-paced edits built for Shorts, Reels and TikTok, with captions, effects and music that follow each platform's rules.",
        list: ["YouTube Shorts", "Instagram Reels", "TikTok", "Monthly editing retainers"],
      },
      {
        title: "Dev & Automation",
        label: "Development & Automation",
        desc: "Company websites, web services, and AI and workflow automation that removes repetitive work.",
        list: ["Corporate websites", "Web & app services", "AI chatbots", "Content automation"],
      },
    ],
  },
  work: {
    heading: ["SELECTED", "WORKS"],
    sub: "Work that explains through motion and runs on code.",
    groups: { motion: "Motion Graphics", shortform: "Short-form", dev: "Development & Automation" },
    play: "PLAY",
    view: "VIEW",
    soon: "YOUR SHORTS NEXT",
    soonDesc: "Just send us your raw footage. We'll edit it like this.",
    soonCta: "Chat with us",
    aiNote: "Every person, brand and store in these short-form samples is AI-generated and fictional. Structure, cuts, captions, sound design and motion graphics are edited by us.",
    challenge: "The Challenge",
    solution: "The Solution",
    stack: "Tools & Stack",
    close: "CLOSE",
    visit: "Visit Site",
    next: "Next image",
    all: "View all",
    archive: { title: "All Works", heading: ["ALL", "WORKS"], sub: "Everything we have made so far. Filter by field.", all: "ALL" },
  },
  process: {
    heading: ["HOW WE", "WORK"],
    sub: "Video or software, every project runs on the same transparent four steps.",
    steps: [
      { title: "Discovery", subtitle: "Consult & Analyze", desc: "We start with your goals, audience and where the result will live, through an AI chat intake and a 1:1 meeting." },
      { title: "Concept", subtitle: "Plan & Design", desc: "Script, storyboard and style frames for video; screen design and architecture for software." },
      { title: "Production", subtitle: "Make & Build", desc: "We share work in progress throughout, and your feedback goes straight into the next round." },
      { title: "Delivery", subtitle: "Deliver & Launch", desc: "Videos are delivered in every platform format; services are deployed and supported in operation." },
    ],
  },
  contact: {
    heading: ["LET'S MAKE", "IT MOVE"],
    sub: "Tell us about it in the chat at the bottom right. Our AI assistant gathers the details and passes them straight to us — we'll personally reply within one business day.",
    button: "Start a Chat",
  },
  chat: {
    open: "Open chat",
    title: "Studio HaeTae",
    status: "Usually replies within a day",
    greeting:
      "Hi, this is Studio HaeTae. What are you planning? Pick one below or just tell us in your own words — reference photos and video links are welcome too.",
    quick: ["Motion graphics", "Short-form editing", "Website / app", "Automation"],
    placeholder: "Type a message",
    attach: "Attach photo",
    send: "Send",
    sending: "Sending…",
    sent: "Your inquiry has been sent. We'll reply by email within one business day.",
    error: "Something went wrong. Please try again or email hello@haetae.studio.",
    tooMany: "You can attach up to 4 photos.",
    photo: "Photo attached",
    privacy: "We only use what you share to respond to your inquiry.",
    restart: "Start over",
  },
};

export const dict: Record<Locale, Dict> = { ko, en };
