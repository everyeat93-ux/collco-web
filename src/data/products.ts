import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "nado-oneul-cheoeum",
    name: "나도 오늘 처음",
    subName: "처음이라 망설여지는 날, 먼저 지나온 사람의 한마디",
    shortDescription: "가입·닉네임 없이 내 상황 단어로 먼저 지나온 사람의 첫마디를 읽는 공감 웹",
    featuredDescription: "처음이라 망설여지는 날, 가입 없이 먼저 지나온 사람의 따뜻한 한마디를 읽어보세요.",
    featuredCtaLabel: "나도 오늘 처음 보기",
    tagline: "가입·닉네임 없이 내 상황 단어로 먼저 다녀온 사람의 첫마디를 읽는 따뜻한 공감 웹",
    category: "Web Service / Empathy & Comfort",
    tags: ["Web Service", "Empathy & Comfort", "No Login", "Cloudflare Workers"],
    status: "무료 웹 공개 (Live)",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "첫 출근, 첫 면접, 가게 오픈, 실수한 날 등 처음 앞에서 떨리는 마음을 다독이고 싶은 사람",
    previewImage: "/previews/nado-oneul-cheoeum/preview.png",
    previewImageAlt: "나도 오늘 처음 — 처음 시작하는 날, 크게 떨리는 순간, 무거운 날을 위한 공감 웹 소개 이미지",
    summary:
      "검색창에 정답은 넘쳐나지만 정작 필요한 건 ‘나도 그날 그렇게 떨렸어’라는 한마디일 때, 가입·댓글·비교 없이 내 상황 단어로 먼저 지나온 사람의 이야기를 읽고 3가지 따뜻한 응원을 나누는 웹 서비스",
    problem: {
      title: "정답은 넘쳐나지만 정작 필요한 ‘나도 그렇게 떨렸어’ 한마디가 없는 순간",
      description:
        "첫 출근, 첫 면접, 큰 시험 앞이나 실수한 날처럼 누구나 처음 앞에서 떨리는 순간에 검색을 해보면 거창한 조언과 비교만 가득해 오히려 마음이 더 무거워지기 쉽습니다.",
      points: [
        "거창한 해결책보다 ‘나도 그날 그렇게 떨렸어’라는 담백한 공감이 필요한 순간",
        "마음이 떨리는 날 회원가입·닉네임 설정까지 거치기 부담스러운 진입 장벽",
        "댓글과 비교가 쌓여 오히려 위축되기 쉬운 기존 커뮤니티 구조",
      ],
    },
    solution: {
      title: "가입 없는 바로 읽기 & 상황 단어 검색 & 댓글·비교 없는 3가지 응원",
      description:
        "가입이나 닉네임 없이 접속 즉시 읽을 수 있고, 첫 출근·면접·가게 오픈·실수한 날 등 내 상황 단어로 먼저 지나온 사람의 첫마디를 바로 찾아 3가지 따뜻한 응원으로 마음을 나눕니다.",
      features: [
        "가입·닉네임·로그인 없이 링크 접속 즉시 바로 읽기",
        "‘처음 시작하는 날’, ‘크게 떨리는 순간’, ‘무거운 날’ 등 상황별 바로 찾기",
        "첫 출근, 면접, 가게 오픈, 큰 시험 앞, 실수한 날·첫 실패 등 공감 이야기 큐레이션",
        "댓글·비교 없이 마음을 전하는 3가지 따뜻한 응원 인터랙션",
      ],
    },
    impact: {
      title: "무설치·무로그인 무료 웹 공개 및 조용한 공감 공간 운영",
      description:
        "오늘 처음 무언가를 시작하는 사람이나 주변 친구에게 링크 하나로 조용히 건넬 수 있도록 가벼운 웹 서비스로 공개해 운영하고 있습니다.",
      highlights: [
        "공식 웹 (nado-oneul-cheoeum.collcostudio.workers.dev) 무료 공개 및 모바일·데스크톱 지원",
        "가입·댓글·비교를 덜어낸 차분하고 부담 없는 읽기 경험 설계",
        "Cloudflare Workers 기반 초경량·저지연 웹 서비스 운영",
      ],
    },
    techStack: ["Cloudflare Workers", "TypeScript", "Responsive Web", "Zero-Login UX"],
    metrics: [
      { label: "서비스 형태", value: "무료 웹 공개" },
      { label: "접근 방식", value: "가입·닉네임 없음" },
      { label: "응원 방식", value: "댓글 없는 3가지 응원" },
    ],
    icon: "Heart",
    appIcon: "/apps/icon-nado-oneul-cheoeum.png",
    accentColor: "#f59e0b",
    gradient: "from-orange-500/20 via-rose-500/10 to-transparent",
    demoUrl: "https://nado-oneul-cheoeum.collcostudio.workers.dev/",
  },
  {
    id: "dudung",
    name: "두둥",
    subName: "아홉 주 동안 머물다 간 작은 별의 이야기",
    shortDescription: "유산의 아픔을 겪은 부모에게 위로를 전하는 15분 무료 웹 이야기",
    tagline:
      "임신 9주차 검진에서 심장 소리가 멈춘 아기 ‘두둥이’. 아빠가 직접 쓴 노래와 첫 심장 박동 소리를 담은 15분 무료 웹 게임",
    category: "Interactive Web / Narrative Game",
    tags: ["Interactive Story", "Web Game", "Comfort & Empathy", "KO · EN · JA"],
    status: "무료 웹 공개 (Live)",
    statusBadgeVariant: "purple",
    releaseState: "live",
    targetUser: "임신 초기 유산의 아픔을 겪고 밤새 자책하고 있는 엄마·아빠",
    contentNotice:
      "이 작품은 임신 초기 유산 경험을 다룬 이야기입니다. 마음이 괜찮을 때 소리를 켜고 천천히 만나주세요.",
    summary:
      "“내가 뭘 잘못했을까” 밤새 자책하는 엄마·아빠에게 ‘절대 두 분의 잘못이 아니다’라는 위로와, 아픔을 나누는 밤하늘 ‘별의 정원’을 전하는 인터랙티브 이야기",
    problem: {
      title: "“내가 뭘 잘못했을까” 홀로 밤새 자책하게 되는 초기 유산의 아픔",
      description:
        "임신 9주차 검진에서 아기의 심장 소리가 멈추었다는 사실을 마주했을 때, 많은 엄마와 아빠가 병원 문을 나서며 깊은 막막함과 죄책감에 빠집니다. 하지만 주변에 쉽게 털어놓기 어려워 홀로 아픔을 삼키는 경우가 많았습니다.",
      points: [
        "갑작스러운 이별 뒤 ‘내가 무언가 잘못했을까’ 반복되는 자책과 상실감",
        "‘절대 엄마의 잘못도, 아빠의 잘못도 아니다’라는 진심 어린 위로를 건네받을 공간의 부재",
        "같은 아픔을 겪은 부모들이 조용히 마음을 남기고 서로 위로받을 수 있는 창구 부족",
      ],
    },
    solution: {
      title: "첫 심장 박동 소리와 아빠가 쓴 노래, 그리고 함께 별을 띄우는 ‘별의 정원’",
      description:
        "실제 겪은 이야기를 녹여 엄마 배 속 작은 빛과의 첫 만남부터 9주간의 여정을 15분 분량의 웹 게임으로 담았습니다. 엔딩 후에는 밤하늘 ‘별의 정원’에 아기에게 보내는 편지와 별을 띄우고 다른 가족들과 빛으로 위로를 나눌 수 있습니다.",
      features: [
        "아빠가 직접 가사를 쓴 노래와 실제 첫 심장 박동 소리를 담은 15분 인터랙티브 스토리 (0~8장 & 에필로그)",
        "마음속에 품은 태명으로 바꾸어 플레이하거나 5분 체험판 · 주차별 성장 노트 열람 가능",
        "밤하늘 ‘별의 정원’: 아기에게 편지를 써 별을 띄우고(나만 간직하기 / 정원에 함께 띄우기), 다른 별에 ‘빛 남기기’로 위로 전달",
        "두둥이가 엄마·아빠에게 전하는 편지 이미지 저장 및 한국어·영어·일본어 3개 국어 지원",
      ],
    },
    impact: {
      title: "무설치 무료 웹 공개 및 ‘별의 정원’을 통한 위로와 공감 연결",
      description:
        "설치나 로그인 없이 브라우저에서 누구나 무료로 경험할 수 있도록 공개되어, 같은 시간을 지나고 있는 엄마와 아빠가 스스로를 미워하지 않고 서로의 손을 꼭 잡아줄 수 있도록 운영하고 있습니다.",
      highlights: [
        "공식 웹 (dudung-4b1.pages.dev) 무료 공개 및 모바일·데스크톱 브라우저 지원",
        "실제 경험을 담은 제작자 메시지(‘절대 엄마의 잘못도, 아빠의 잘못도 아닙니다’) 수록",
        "밤하늘 ‘별의 정원’을 통해 비슷한 아픔을 겪은 가족들이 편지와 별빛으로 서로 위로하는 공간 운영",
      ],
    },
    techStack: ["HTML5 Canvas", "Vanilla JS", "Web Audio API", "Cloudflare Pages", "i18n (KO/EN/JA)"],
    metrics: [
      { label: "서비스 형태", value: "15분 무료 웹 게임" },
      { label: "수록 공간", value: "0~8장 & 별의 정원" },
      { label: "지원 언어", value: "한국어 · 영어 · 일본어" },
    ],
    icon: "Heart",
    appIcon: "/apps/icon-dudung.png",
    accentColor: "#8b5cf6",
    gradient: "from-purple-500/20 via-rose-500/10 to-transparent",
    demoUrl: "https://dudung-4b1.pages.dev/",
  },
  {
    id: "ditta",
    detailSlug: "ditta",
    name: "ditta",
    subName: "딛다",
    shortDescription: "혼자서도 방향 신호에 맞춰 연습하는 배드민턴 풋워크 코치",
    featuredDescription: "혼자서도 6방향 랜덤 신호에 맞춰 배드민턴 스텝을 연습해 보세요.",
    featuredCtaLabel: "딛다 보기",
    tagline: "혼자서도 방향 신호에 맞춰 연습하는 배드민턴 풋워크 코치",
    category: "Mobile App / Sports Tech",
    tags: ["Mobile App", "Sports Tech", "Google Play Release"],
    status: "Google Play 정식 배포",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "파트너 없이 혼자 배드민턴 실전 반응 속도와 스텝을 훈련하려는 동호인",
    previewImage: "/previews/ditta/training.jpg",
    previewImageAlt: "딛다 6방향 배드민턴 풋워크 훈련 실제 화면",
    screenshots: [
      {
        src: "/previews/ditta/training.jpg",
        alt: "딛다 6방향 풋워크 훈련 화면 — 후위 좌 백핸드 클리어 신호와 코트 표시",
        caption: "6방향 풋워크 훈련",
      },
      {
        src: "/previews/ditta/home.jpg",
        alt: "딛다 홈 화면 — 풋워크 훈련 코치 시작, 배드민턴 규칙 사전, 간이 점수판",
        caption: "맞춤 훈련 · 규칙 사전",
      },
      {
        src: "/previews/ditta/summary.jpg",
        alt: "딛다 훈련 완료 화면 — 총 훈련 시간, 동작 복습, 훈련 일기",
        caption: "동작 복습 · 훈련 일기",
      },
    ],
    primaryCtaLabel: "딛다 공식 홈페이지 바로가기",
    secondaryCtaLabel: "Google Play에서 설치",
    craftLabAnchor: "/craft#craft-ditta",
    craftLabLabel: "Craft Lab에서 6구역 풋워크 데모 바로 써보기",
    backgroundNotes: [
      "혼자 연습할 때 정해진 코스만 반복하면 실전 코트에서 반응이 늦어지는 문제를 해결하기 위해, 코트 6구역 무작위 신호 알고리즘을 설계했습니다.",
      "운동 중 스마트폰 화면을 정면으로 계속 보기 어렵기 때문에, 시각 신호와 함께 음성 안내 엔진을 결합해 소리만 듣고도 스텝에 반응할 수 있게 했습니다.",
      "딛다 공식 홈페이지(ditda.co.kr)에서는 딛다(ditta)와 스핀오프 배드민턴 게임 ‘하늘이 vs 라우니’의 소개와 소식을 함께 제공하고 있습니다.",
    ],
    summary:
      "혼자서 훈련하기 어려운 배드민턴 풋워크의 무작위성과 실전 반응성을 강화하는 모바일 트레이닝 파트너",
    problem: {
      title: "혼자서는 훈련할 수 없는 '랜덤한 실전 랠리'",
      description:
        "배드민턴은 예측 불가능한 상대의 셔틀콕 궤적에 즉각 반응하는 스텝이 핵심입니다. 하지만 혼자 연습할 때는 정해진 코스만 반복해 실전 코트에서 반응 속도가 급격히 떨어지는 한계가 있었습니다.",
      points: [
        "파트너 없이는 코트 6방향 랜덤 반응 훈련 불가",
        "훈련 시간, 세트 수, 반응 딜레이를 정밀하게 통제하기 어려움",
        "훈련 성취도 및 주간 누적 운동량 추적 부재",
      ],
    },
    solution: {
      title: "실시간 시청각 신호와 맞춤형 랜덤 알고리즘",
      description:
        "사용자의 핸디캡과 숙련도에 맞춰 6방향 신호 딜레이, 훈련 시간, 인터벌 휴식을 자유롭게 세팅하고 실전 반응 속도를 끌어올릴 수 있는 스마트 트레이닝 시스템을 구축했습니다.",
      features: [
        "코트 전/후/좌/우 6개 포인트 실시간 랜덤 시각·음성 신호 큐레이션",
        "초심자부터 상급자까지 조절 가능한 반응 속도 (0.8초 ~ 3.0초 딜레이 조절)",
        "훈련 루틴 저장 및 세션 완료 후 누적 스텝·칼로리 소모 데이터 리포트",
        "음성 안내 엔진 탑재로 화면을 정면으로 보지 않고도 스텝 반응 가능",
      ],
    },
    impact: {
      title: "Google Play 스토어 정식 출시 및 공식 홈페이지 운영",
      description:
        "파트너 없이 혼자 코트에 서는 동호인이 스마트폰 거치대 하나로 랜덤 스텝 훈련을 진행할 수 있도록 모바일 앱을 배포하고, 딛다와 ‘하늘이 vs 라우니’의 공식 홈페이지를 함께 운영하고 있습니다.",
      highlights: [
        "Google Play 스토어 정식 출시 및 배포 중 (패키지명: com.collco.ditta)",
        "딛다 · 하늘이 vs 라우니 공식 홈페이지(ditda.co.kr) 운영",
        "세션별 스텝 횟수 및 운동 시간 로컬 기록 기능 제공",
      ],
    },
    techStack: ["React Native / Expo", "TypeScript", "Web Audio API", "AsyncStorage", "Tailwind"],
    metrics: [
      { label: "배포 상태", value: "Google Play 라이브" },
      { label: "지원 방향", value: "코트 6구역 전방위" },
      { label: "딜레이 제어", value: "0.1초 단위 커스텀" },
    ],
    icon: "Activity",
    appIcon: "/apps/icon-ditta.png",
    accentColor: "#10b981",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    storeUrl: "https://play.google.com/store/apps/details?id=com.collco.ditta&pcampaignid=web_share",
    demoUrl: "https://ditda.co.kr/",
  },
  {
    id: "jangnal-gaja",
    detailSlug: "jangnal-gaja",
    name: "장날가자",
    subName: "전국 5일장 찾기",
    shortDescription: "오늘 내 주변에 열리는 5일장을 찾는 지도",
    featuredDescription: "오늘 내 주변에 열리는 5일장을 찾아보세요.",
    featuredCtaLabel: "장날가자 보기",
    tagline: "오늘 내 주변에 열리는 5일장을 찾아보세요.",
    category: "Mobile App / Local Life",
    tags: ["Mobile App", "Local Life", "Google Play Release"],
    status: "Google Play 정식 배포",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "여행지나 집 근처에서 오늘 실제로 열리는 전통 5일장을 찾고 싶은 방문객과 지역 주민",
    previewImage: "/previews/jangnal-gaja/map.jpg",
    previewImageAlt: "장날가자 주변 시장 지도 화면 — 오늘 열리는 장날과 전통시장 위치",
    ogImage: "/previews/jangnal-gaja/og.png",
    screenshots: [
      {
        src: "/previews/jangnal-gaja/map.jpg",
        alt: "장날가자 주변 시장 지도 화면 — 장날, 전통시장, 휴장 마커와 주변 추천 시장",
        caption: "주변 시장 찾기",
      },
      {
        src: "/previews/jangnal-gaja/schedule.jpg",
        alt: "장날가자 5일장 시장 목록 화면 — 오늘 장날과 다음 장날 일정",
        caption: "장날 확인하기",
      },
      {
        src: "/previews/jangnal-gaja/detail.jpg",
        alt: "장날가자 남구로시장 상세 화면 — 오늘 개장 여부, 온누리 가맹 정보, 길찾기 안내",
        caption: "시장 상세 · 길찾기",
      },
    ],
    primaryCtaLabel: "Google Play에서 설치",
    backgroundNotes: [
      "5일장은 끝자리 숫자(1/6일, 2/7일 등) 주기로 열리기 때문에 오래된 블로그 글만 보고 찾아갔다 헛걸음하는 문제가 잦았습니다. 날짜를 자동 계산해 ‘오늘 개장’ 여부를 즉시 보여주도록 설계했습니다.",
      "전국 450여 개 전통 오일장의 위치 좌표를 정리하고, 현재 위치 기준 가까운 장터를 바로 찾아 카카오맵·네이버지도 길찾기로 이어지게 했습니다.",
      "부모님 세대도 부담 없이 볼 수 있도록 불필요한 메뉴를 줄이고 큰 글씨와 직관적인 캘린더 중심으로 구성했습니다.",
    ],
    summary:
      "흩어져 있던 전국 450여 개 전통 5일장의 개장 일정과 위치, 장터 먹거리 정보를 스마트폰 하나로 쉽게 탐색",
    problem: {
      title: "검색해도 찾기 힘든 전국 오일장의 정확한 개장일",
      description:
        "전통 오일장은 끝자리 숫자에 따라 열리는 고유의 5일 주기(1/6, 2/7 등)를 따르지만, 인터넷 검색 시 오래된 블로그 정보나 잘못된 날짜로 인해 헛걸음하는 여행객과 로컬 주민들이 많았습니다.",
      points: [
        "지자체별로 파편화된 전통시장 개장 데이터",
        "오늘 내가 있는 여행지 주변에 열리는 장터 탐색 불가",
        "디지털 취약 계층(시니어)이 이용하기에 지나치게 복잡한 인터페이스",
      ],
    },
    solution: {
      title: "GPS 위치 기반 오늘 열리는 장날 실시간 자동 연산",
      description:
        "앱을 켜는 순간 GPS 기반으로 가장 가까운 장터의 오늘 개장 여부와 남은 일수를 직관적으로 계산해 주며, 큰 글씨 모드와 심플한 캘린더를 제공합니다.",
      features: [
        "현재 위치 기준 반경 N km 내 당일 개장 오일장 실시간 필터링",
        "전국 권역별(강원, 경기, 충청, 전라, 경상, 제주) 5일장 캘린더",
        "카카오맵/네이버지도 길찾기 원클릭 네비게이션 연동",
        "장터 대표 특산물 및 먹거리 큐레이션 정보 수록",
      ],
    },
    impact: {
      title: "Google Play 스토어 정식 출시 및 전국 오일장 데이터 수록",
      description:
        "복잡한 끝자리 장날 계산 없이 오늘 열리는 5일장과 주말 장터를 바로 확인할 수 있도록 Google Play 스토어에 정식 출시되어 운영 중입니다.",
      highlights: [
        "Google Play 스토어 정식 출시 및 배포 중 (패키지명: com.jangnal.gaja)",
        "전국 450여 개 전통 오일장 위치 좌표 및 장날 주기 데이터 수록",
        "오늘 개장·주말 개장 필터 및 지도 앱 길찾기 연동 제공",
      ],
    },
    techStack: ["React Native", "TypeScript", "Kakao Map API", "Public Data Portal", "Zustand"],
    metrics: [
      { label: "배포 상태", value: "Google Play 라이브" },
      { label: "등록 오일장", value: "450+ 개소" },
      { label: "위치 연산", value: "실시간 GPS" },
    ],
    icon: "MapPin",
    appIcon: "/apps/icon-jangnal.png",
    accentColor: "#f59e0b",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    storeUrl: "https://play.google.com/store/apps/details?id=com.jangnal.gaja",
  },
  {
    id: "reptilog",
    name: "랩티로그",
    subName: "ReptiLog",
    shortDescription: "파충류·양서류 피딩 기록과 병원 문진표를 챙기는 사육일지 앱",
    tagline: "파충류·양서류 집사를 위한 스마트 사육일지 & 데일리 케어 매니저",
    category: "Mobile App / Pet Care",
    tags: ["Mobile App", "Pet Care", "Google Play Release"],
    status: "Google Play 정식 출시",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "개체별 피딩·탈피·온습도 기록과 동물병원 문진 정리가 필요한 파충류·양서류 집사",
    summary:
      "파충류·양서류 집사를 위한 원터치 1초 퀵-로깅, 사육 루틴 알림, 성장 다이어리 및 수의사용 병원 문진표를 제공하는 스마트 케어 앱",
    problem: {
      title: "복잡한 피딩 주기와 수의사 문진에 필요한 사육 데이터의 파편화",
      description:
        "파충류와 양서류는 개체마다 먹이 주기, 온·습도, UVB 램프 교체일, 탈피/배변 주기가 모두 달라 수기 기록이나 일반 메모로는 누락이 잦고, 아플 때 동물병원 수의사에게 정확한 사육 이력을 전달하기 어려웠습니다.",
      points: [
        "개체별 피딩 주기 및 칼슘 더스팅 기록의 번거로움",
        "온·습도 유지 및 UVB 교체 등 주기적 케어 루틴 알림 부재",
        "동물병원 방문 시 수의사용 사육 보고서(문진표) 작성 곤란",
      ],
    },
    solution: {
      title: "1초 퀵-로깅 & 스마트 사육 루틴 & 병원 문진표 자동 생성",
      description:
        "터치 한 번으로 피딩/배변을 1초 만에 기록하고, 온·습도와 청소/UVB 알림, 성장 그래프, OLED 최적화 야간 다크모드 및 수의사 제출용 사육 리포트를 제공합니다.",
      features: [
        "원터치 퀵-로깅: 피딩 / 배변 / 탈피 1초 즉시 기록",
        "사육 루틴: 온·습도, 청소 주기, UVB 램프 교체 스마트 알림",
        "성장 다이어리: 체중·체장 인터랙티브 그래프 및 변화 추적",
        "야간 다크모드: 야간 피딩 시 눈부심 없는 OLED 특화 블랙 테마",
        "병원 문진표: 수의사에게 즉시 제출 가능한 전문 사육 보고서 생성",
      ],
    },
    impact: {
      title: "Google Play 정식 출시 및 글로벌 스토어 배포 범위 설정",
      description:
        "수기 메모나 엑셀 대신 스마트폰으로 사육 이력을 기록·관리할 수 있도록 Google Play 스토어에 정식 출시(글로벌 스토어 배포 국가 포함)되어 운영 중입니다.",
      highlights: [
        "Google Play 스토어 정식 출시 (패키지명: kr.reptilog.app, 글로벌 스토어 배포 설정)",
        "동물병원 방문 시 사육 이력을 정리해 보여줄 수 있는 문진표 생성 기능 제공",
        "도마뱀, 뱀, 개구리, 거북이 등 파충류·양서류 주요 종 기록 항목 지원",
      ],
    },
    techStack: ["React Native / Expo", "TypeScript", "Tailwind CSS", "Zustand", "Recharts", "Google Play Release"],
    metrics: [
      { label: "배포 상태", value: "Google Play 정식 출시" },
      { label: "기록 속도", value: "원터치 1초 로깅" },
      { label: "케어 지원", value: "파충·양서류 전종" },
    ],
    icon: "ShieldAlert",
    appIcon: "/apps/icon-raptilog.png",
    accentColor: "#8b5cf6",
    gradient: "from-purple-500/20 via-indigo-500/10 to-transparent",
    storeUrl: "https://play.google.com/store/apps/details?id=kr.reptilog.app&pcampaignid=web_share",
    demoUrl: "https://reptilog.vercel.app/",
  },
  {
    id: "goldfur",
    detailSlug: "goldfur",
    name: "황금모피",
    subName: "HWANG GEUM ATELIER",
    shortDescription: "35년 장인 부부의 작업과 제품을 소개하는 브랜드 웹사이트",
    featuredDescription: "35년 장인 부부의 작업과 대표 제품을 한곳에 담은 브랜드 웹사이트 사례입니다.",
    featuredCtaLabel: "황금모피 제작 사례 보기",
    tagline: "35년 장인 부부의 작업과 제품을 소개하는 브랜드 웹사이트",
    category: "Brand Web / Luxury Heritage",
    tags: ["Brand Web", "Luxury Heritage", "Bespoke Atelier"],
    status: "공식 사이트 운영",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "35년 동대문 공방의 비스포크 맞춤 모피를 알아보고 사전 예약 방문을 고민하는 고객",
    previewImage: "/previews/goldfur.png",
    previewImageAlt: "황금모피 공식 브랜드 웹사이트 첫 화면",
    primaryCtaLabel: "황금모피 사이트 보기",
    secondaryCtaLabel: "비슷한 웹사이트 제작 문의",
    secondaryCtaHref: "/studio",
    caseStudyNote:
      "이 사례는 콜코가 브랜드 웹사이트 기획·디자인·개발·운영 경험을 보여주기 위해 공개한 제작 사례입니다.",
    backgroundNotes: [
      "1990년부터 동대문 공방을 지켜온 부부 장인의 작업 이야기가 기존 쇼핑몰 형식에서는 충분히 전달되지 않는 점을 해결하고자, 브랜드 헤리티지와 룩북 중심의 공식 웹사이트로 구성했습니다.",
      "첫 화면에서 장인의 제작 철학과 대표 작품을 바로 확인하고, 100% 사전 예약제 공방 방문 안내와 스마트스토어 부티크로 자연스럽게 이어지도록 동선을 설계했습니다.",
      "모바일과 데스크톱 모두에서 사진의 질감과 타이포그래피가 안정적으로 보이도록 반응형 레이아웃과 기본 검색 메타태그를 함께 적용했습니다.",
    ],
    summary:
      "1990년부터 동대문 공방을 지켜온 35년 부부 장인의 비스포크 헤리티지와 엄선된 원피, 정밀 손바느질 테일러메이드 가치를 전하는 공식 웹사이트",
    problem: {
      title: "35년 장인정신의 수제 맞춤(Bespoke) 가치 온라인 전달 한계",
      description:
        "동대문 공방 직영으로 최상급 모피를 수제작해 온 35년의 역사와 비스포크 맞춤 가치가 기존의 획일적인 쇼핑몰 구조에서는 온전히 표현되지 못했습니다.",
      points: [
        "장인 부부의 35년 역사(Since 1990)와 핸드크래프트 스토리텔링 부재",
        "100% 사전 예약제 직영 아틀리에 방문 및 맞춤 주문 프로세스 안내 부족",
        "타임리스 럭셔리 감성을 살린 고화질 비주얼 룩북 큐레이션 필요",
      ],
    },
    solution: {
      title: "타임리스 럭셔리 아틀리에 브랜딩 & 인터랙티브 헤리티지 룩북",
      description:
        "엄선된 원피의 질감과 손바느질의 디테일을 전달하는 비주얼 아틀리에 룩북, 35년 공방 히스토리, 100% 사전 예약제 방문 시스템을 유려한 반응형 웹으로 구축했습니다.",
      features: [
        "감각적인 타이포그래피와 모션이 결합된 헤리티지 룩북 쇼룸",
        "1990년부터 이어진 35년 부부 장인의 비스포크(Bespoke) 헤리티지 스토리텔링",
        "동대문 공장 직영 방문 예약(100% 사전 예약제) 연동 시스템",
        "모바일·데스크톱 최적화의 반응형 럭셔리 비주얼 인터페이스",
      ],
    },
    impact: {
      title: "공식 브랜드 웹사이트 제작 및 운영 사례",
      description:
        "35년 동대문 공방의 제작 이야기와 대표 제품 룩북, 사전 예약 방문 안내를 한곳에서 살펴볼 수 있도록 공식 도메인에 구축해 운영하고 있습니다.",
      highlights: [
        "공식 도메인 (www.goldfur.co.kr) 배포 및 반응형 웹 운영",
        "브랜드 헤리티지, 대표 제품 룩북, 공방 방문 예약 안내 섹션 구성",
        "스마트스토어 부티크 및 상담 동선 연결 (콜코 제작·운영 경험 사례)",
      ],
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO & OpenGraph"],
    metrics: [
      { label: "공방 역사", value: "35년 (Since 1990)" },
      { label: "방문 방식", value: "100% 사전 예약제" },
      { label: "제작 공정", value: "Bespoke 테일러메이드" },
    ],
    icon: "Crown",
    accentColor: "#d97706",
    gradient: "from-amber-600/20 via-yellow-600/10 to-transparent",
    demoUrl: "https://www.goldfur.co.kr/",
  },
  {
    id: "haneul-rauni",
    name: "하늘이 vs 라우니",
    subName: "배드민턴 게임 대결",
    shortDescription: "원터치 타이밍으로 즐기는 캐주얼 배드민턴 아케이드 게임",
    tagline: "귀여운 다람쥐 라우니와 하늘다람쥐 하늘이의 스릴 넘치는 캐주얼 배드민턴 대결!",
    category: "Mobile Game / Casual Sports",
    tags: ["Mobile Game", "Casual Arcade", "Google Play Release"],
    status: "Google Play 정식 출시",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "복잡한 가상 패드 없이 한 손 터치로 가볍게 랠리를 즐기고 싶은 모바일 게이머",
    domainLabel: "Google Play Store",
    actionLabel: "Google Play",
    summary:
      "누구나 10초 만에 즐길 수 있는 직관적 원터치 스윙과 사랑스러운 캐릭터 모션 연출이 돋보이는 모바일 캐주얼 배드민턴 아케이드 게임",
    problem: {
      title: "모바일 스포츠 게임의 지나치게 복잡한 조작과 높은 진입 장벽",
      description:
        "배드민턴의 박진감 넘치는 랠리와 타구 쾌감을 즐기고 싶지만, 기존 스포츠 게임들은 수많은 가상 패드와 버튼으로 조작 피로도가 매우 높았습니다.",
      points: [
        "과도한 가상 패드 조작으로 인한 모바일 작은 화면에서의 컨트롤 미스",
        "남녀노소 누구나 가볍고 유쾌하게 즐길 수 있는 캐주얼 스포츠 게임의 부재",
        "셔틀콕의 타구 타이밍과 스매시 임팩트 손맛 구현의 난제",
      ],
    },
    solution: {
      title: "직관적인 타이밍 기반 원터치 스윙 엔진 & 사랑스러운 캐릭터 IP",
      description:
        "화면 터치 타이밍 하나로 하이클리어부터 드롭샷, 호쾌한 스매시까지 자유자재로 반응하는 셔틀콕 물리 엔진을 구축하고, 하늘이와 라우니 캐릭터의 아기자기한 모션을 결합했습니다.",
      features: [
        "원터치 타이밍 반응형 셔틀콕 궤적 및 다이내믹 랠리 물리 엔진",
        "사랑스러운 하늘다람쥐 '하늘이' & 줄무늬 다람쥐 '라우니' 캐릭터 애니메이션",
        "난이도별 AI 대전 모드 및 무한 랠리 스코어 어택 챌린지",
        "경쾌한 타구 사운드 효과와 손끝 햅틱 피드백 시스템",
      ],
    },
    impact: {
      title: "Google Play 정식 출시 및 캐주얼 스포츠 랠리 서비스",
      description:
        "비공개 테스트(Closed Test) 피드백을 바탕으로 랠리 밸런스와 안정성을 완벽히 검증하여 Google Play 정식 출시를 완료했습니다.",
      highlights: [
        "Google Play 정식 프로덕션 배포 완료 (com.collco.haneulrauni)",
        "비공개 테스트 참여자 피드백을 반영한 랠리 템포 및 물리 엔진 최적화",
        "원터치 스윙과 햅틱 손맛으로 누구나 가볍게 즐기는 캐주얼 아케이드 안착",
      ],
    },
    techStack: ["React Native / Game Engine", "TypeScript", "Google Play Games API", "Haptic Feedback"],
    metrics: [
      { label: "배포 상태", value: "Google Play 라이브" },
      { label: "조작 방식", value: "직관적 원터치 스윙" },
      { label: "패키지명", value: "com.collco.haneulrauni" },
    ],
    icon: "Gamepad2",
    appIcon: "/apps/icon-haneul-rauni.jpg",
    accentColor: "#38bdf8",
    gradient: "from-sky-500/20 via-blue-500/10 to-transparent",
    storeUrl: "https://play.google.com/store/apps/details?id=com.collco.haneulrauni",
  },
  {
    id: "fm-analyst",
    name: "FM 선수 데이터 분석기",
    subName: "Football Manager Role Scout",
    shortDescription: "풋볼매니저 전술 롤별 적합도와 레이더 차트를 비교하는 웹 도구",
    tagline: "풋볼매니저 전용 롤별 적합도 산출 및 선수 비교 레이더 차트 시각화 툴",
    category: "Web Service / Data Analytics",
    tags: ["Web Service", "Data Analytics", "Interactive Chart"],
    status: "라이브 서비스 (Live)",
    statusBadgeVariant: "info",
    releaseState: "live",
    targetUser: "전술 역할에 딱 맞는 선수를 수치로 비교하고 싶은 FM 전략 게이머",
    summary:
      "복잡한 30여 개 능력치 속에서 전술에 딱 맞는 선수를 즉시 발굴하는 축구 시뮬레이션 게이머 전용 분석 도구",
    problem: {
      title: "능력치 30개 일일이 비교하다 끝나는 스카우팅 피로도",
      description:
        "Football Manager(FM) 게임에서는 감독이 원하는 전술 역할(예: 딥라잉 플레이메이커, 인버티드 윙어)에 필요한 핵심 능력치 가중치가 모두 다릅니다. 게임 내 기본 인터페이스로는 선수 간 비교와 가중치 환산이 번거로웠습니다.",
      points: [
        "특정 롤(Role)에 완벽 부합하는 숨은 꿀영입 선수 발굴의 한계",
        "동일 포지션 선수 2~3명의 레이더 차트 비교 불가",
        "단순 평점이 아닌 가중치 기반 '롤 적합도 지수(0~100점)' 부재",
      ],
    },
    solution: {
      title: "수학적 가중치 엔진 & 다각형 레이더 비교 분석",
      description:
        "선수 능력치를 입력하거나 프리셋을 선택하면 롤별 필수/권장 능력치에 가중치를 부여해 정확한 적합도 스코어를 산출하고 아름다운 레이더 차트로 시각화합니다.",
      features: [
        "공격수, 미드필더, 수비수 등 40여 개 전술 롤별 정밀 가중치 알고리즘",
        "2~4인 선수 동시 오버레이 레이더 차트 비교 렌더링",
        "선수 가성비(능력치 대비 주급/몸값) 티어 리스트 자동 산출",
        "전술 템플릿(게겐프레싱, 티키타카 등)에 최적화된 선수 추천",
      ],
    },
    impact: {
      title: "전술 역할별 적합도 자동 계산 및 비교 차트 웹 제공",
      description:
        "선수 능력치를 일일이 대조하는 대신 전술 역할(Role)별 가중치 점수와 다각형 차트로 한눈에 비교할 수 있도록 웹 서비스로 운영 중입니다.",
      highlights: [
        "공식 서브도메인 (scout.soccerdatainsights.com) 라이브 웹 운영",
        "40여 개 전술 역할별 능력치 가중치 계산 및 즉시 점수화",
        "SVG/Canvas 기반 다각형 오버레이 레이더 차트 비교 제공",
      ],
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js / Canvas", "Zustand"],
    metrics: [
      { label: "서비스 상태", value: "공식 도메인 운영" },
      { label: "지원 롤(Roles)", value: "40+ 개 전술 역할" },
      { label: "비교 방식", value: "다각형 레이더 차트" },
    ],
    icon: "BarChart3",
    accentColor: "#06b6d4",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    demoUrl: "https://scout.soccerdatainsights.com/",
  },
  {
    id: "one-minute-quiz",
    name: "1분 퀴즈",
    subName: "Daily Mini Trivia",
    shortDescription: "설치·로그인 없이 매일 60초 만에 푸는 데일리 상식 퀴즈",
    tagline: "출퇴근길 가볍게 상식을 넓히는 무설치·무로그인 데일리 퀴즈 플랫폼",
    category: "Interactive Web / Casual",
    tags: ["Interactive Web", "Gamification", "Casual App"],
    status: "정식 배포 (Live)",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "출퇴근길 1분 동안 가볍게 상식을 넓히고 싶은 직장인·학생",
    summary:
      "바쁜 일상 속 단 60초, 군더더기 없는 인터랙션으로 매일 새로운 시사·상식·역사를 배우는 스낵 콘텐츠 웹앱",
    problem: {
      title: "퀴즈 한 번 풀려고 앱 다운로드와 회원가입을 해야 하는 불편함",
      description:
        "상식을 넓히고 두뇌를 깨우는 퀴즈를 즐기고 싶어도 기존 서비스들은 지나치게 많은 광고, 무거운 앱 설치, 복잡한 소셜 로그인을 요구해 출퇴근길 찰나의 순간에 즐기기 어려웠습니다.",
      points: [
        "지하철/버스에서 가볍게 즐기기엔 무거운 로딩과 로그인 절차",
        "불필요한 과금 유도와 화면을 가리는 무차별 배너 광고",
        "정답 여부만 알려주고 핵심 배경지식 해설이 부실한 퀴즈 콘텐츠",
      ],
    },
    solution: {
      title: "링크 클릭 즉시 시작되는 제로 허들 60초 인터랙션",
      description:
        "URL 접근 0.5초 만에 퀴즈가 시작되며, 즉각적인 햅틱 반응과 1줄 핵심 해설 카드, 카카오톡 퀴즈 챌린지 공유 기능을 통해 바이럴과 몰입감을 극대화했습니다.",
      features: [
        "무설치, 무로그인, 제로 레이턴시의 초경량 웹 인터페이스",
        "매일 자정 갱신되는 5문항 데일리 상식 팩 (역사, 과학, 시사, 대중문화)",
        "정답/오답 즉각 인터랙션 및 짧고 강력한 '오늘의 상식 팁' 제공",
        "친구에게 내 점수를 도전장 형태로 보낼 수 있는 소셜 공유 링크 생성",
      ],
    },
    impact: {
      title: "무설치·무로그인 데일리 상식 퀴즈 웹 운영",
      description:
        "앱 설치나 회원가입 과정 없이 링크 접속만으로 5문항 상식 퀴즈와 해설 카드를 바로 풀어볼 수 있도록 가벼운 웹 서비스로 운영하고 있습니다.",
      highlights: [
        "공식 도메인 (1bun-quiz.kr) 정식 웹 서비스 운영 중",
        "매일 5문항 상식 문제와 1줄 핵심 배경지식 해설 제공",
        "결과 점수 카드 및 친구 공유 링크 생성 기능 지원",
      ],
    },
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Web Share API", "Vercel Edge"],
    metrics: [
      { label: "서비스 상태", value: "공식 도메인 운영" },
      { label: "플레이 타임", value: "약 60초 소요" },
      { label: "접근 방식", value: "무설치 · 무로그인" },
    ],
    icon: "HelpCircle",
    accentColor: "#ec4899",
    gradient: "from-pink-500/20 via-rose-500/10 to-transparent",
    demoUrl: "https://1bun-quiz.kr/",
  },
  {
    id: "cashbook",
    name: "초간편 가계부",
    subName: "3초 입력 & 부부 공유 가계부",
    shortDescription: "금융 연동 없이 3초 안에 지출을 기록하는 오프라인 가계부",
    featuredDescription: "복잡한 금융 연동 없이 3초 안에 지출을 적고 급여일 예산을 관리해 보세요.",
    featuredCtaLabel: "초간편 가계부 보기",
    tagline: "복잡한 금융 연동 없이 3초 안에 입력을 끝내는 직관적인 오프라인 퍼스트 가계부",
    category: "Mobile App / Personal Finance",
    tags: ["Mobile App", "Personal Finance", "Google Play Release"],
    status: "Google Play 정식 출시",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "복잡한 금융 연동 없이 빠르게 지출을 적고 월급날 기준 예산을 관리하려는 사용자",
    previewImage: "/previews/cashbook/calendar.png",
    previewImageAlt: "초간편 가계부 급여일 예산 바와 감정 스탬프 캘린더 실제 화면",
    summary:
      "계산기 일체형 퀵 입력 모달, 급여일 기준 월간 예산 바, 아이콘·스탬프 중심 캘린더로 매일의 지출을 가장 가볍게 기록하는 가계부 앱",
    problem: {
      title: "금융 연동과 복잡한 분류에 지쳐 결국 포기하게 되는 가계부",
      description:
        "기존 가계부 앱들은 계좌·카드 연동 설정이 번거롭고, 지출 하나를 적으려 해도 여러 단계를 거쳐야 해 며칠 쓰다 그만두기 쉬웠습니다.",
      points: [
        "공인인증·마이데이터 등 무거운 금융 연동 과정의 피로감",
        "지출 한 건 기록에 많은 화면 전환과 입력이 필요한 번거로움",
        "1일 시작 고정 달력으로는 급여일 기준 한 달 예산을 파악하기 어려움",
      ],
    },
    solution: {
      title: "계산기 일체형 3초 퀵 입력 & 급여일 예산 바 & 스탬프 캘린더",
      description:
        "앱을 열자마자 계산기 일체형 모달로 3초 안에 입력을 끝내고, 내 급여일에 맞춘 월간 예산 바와 아이콘·감정 스탬프 캘린더로 한 달 흐름을 한눈에 보여줍니다.",
      features: [
        "계산기 일체형 퀵 입력 모달로 3초 안에 지출·수입 기록",
        "급여일 기준 월간 예산 진행 바와 잔여 예산 한눈에 확인",
        "아이콘·지출 감정 스탬프 중심의 직관적인 월간 캘린더",
        "고품질 3D·픽셀 아이콘 팩 및 감정 스탬프 테마 커스터마이징",
      ],
    },
    impact: {
      title: "Google Play 스토어 정식 출시 및 배포 중",
      description:
        "비공개 테스트 피드백을 바탕으로 3초 입력 흐름과 급여일 예산 바의 사용성을 다듬어 Google Play 스토어에 정식 출시했습니다.",
      highlights: [
        "Google Play 스토어 정식 출시 및 배포 중 (패키지명: com.collco.cashbook)",
        "복잡한 연동 없이 즉시 시작하는 오프라인 퍼스트 구조",
        "기본 플랫 아이콘 + 3D·픽셀 아이콘 팩 및 감정 스탬프 테마 구조",
      ],
    },
    techStack: ["React Native / Expo", "TypeScript", "Offline-First Storage", "Google Play Release"],
    metrics: [
      { label: "배포 상태", value: "Google Play 정식 출시" },
      { label: "입력 속도", value: "3초 퀵 입력" },
      { label: "패키지명", value: "com.collco.cashbook" },
    ],
    icon: "Sparkles",
    appIcon: "/apps/icon-cashbook.png",
    accentColor: "#10b981",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    storeUrl: "https://play.google.com/store/apps/details?id=com.collco.cashbook&pcampaignid=web_share",
  },
  {
    id: "soccer-data-insights",
    name: "사커 데이터 인사이트",
    subName: "Soccer Data Insights",
    shortDescription: "유럽 축구선수 시장가치 순위와 세후 주급을 계산하는 데이터 포털",
    tagline: "트랜스퍼마크트 & 카폴로지 공식 데이터 기반 글로벌 축구선수 시장가치 순위 및 세후 주급 계산기",
    category: "Web Service / Sports Analytics",
    tags: ["Web Service", "Football Data", "Transfermarkt", "Salary Calculator"],
    status: "공식 도메인 운영",
    statusBadgeVariant: "info",
    releaseState: "live",
    targetUser: "해외파 및 유럽 5대 리그 선수의 몸값과 세후 주급을 원화로 비교하려는 축구 팬",
    summary:
      "트랜스퍼마크트(Transfermarkt)와 카폴로지(Capology) 공식 데이터를 바탕으로 해외파 및 유럽 5대 리그 선수들의 실시간 시장가치(몸값) 순위와 리그별 세후 주급·연봉을 비교 계산하는 축구 데이터 인사이트 포털",
    problem: {
      title: "해외 축구선수의 파편화된 이적료, 주급, 국가별 세후 실수령액 정보",
      description:
        "유럽 리그별로 주급(Weekly Wage) 표기 방식과 세율, 보너스 조항이 제각각이고 파운드(£)·유로(€)·원화(₩) 환율 변동으로 인해 축구 팬과 미디어가 실제 선수의 몸값과 연봉 규모를 직관적으로 비교하기 어려웠습니다.",
      points: [
        "트랜스퍼마크트와 카폴로지 등 해외 전문 사이트 간 데이터 파편화",
        "영국/스페인/독일/프랑스 등 국가별 복잡한 소득세율 반영 세후 실수령액 산출 불가",
        "이강인, 손흥민, 김민재 등 주요 해외파 선수의 실시간 몸값 랭킹 비교 한계",
      ],
    },
    solution: {
      title: "공식 데이터 파이프라인 & 다국적 세후 주급 실시간 환산 엔진",
      description:
        "트랜스퍼마크트의 공인 시장가치 순위와 카폴로지의 정밀 주급 데이터를 통합 연동하여, 실시간 환율과 리그별 세율을 반영한 주급·연봉·세후 실수령액 자동 계산 시스템을 구축했습니다.",
      features: [
        "손흥민, 이강인, 김민재 등 유럽 5대 리그 주요 선수 실시간 시장가치(몸값) 순위",
        "유럽 리그별 소득세율을 반영한 세전/세후 주급 및 연봉 원화(KRW) 환산 계산기",
        "구단별 선수단 총 급여 규모 및 포지션별 시장가치 데이터 큐레이션",
        "반응형 웹 최적화로 모바일에서도 즉시 확인 가능한 가벼운 인터페이스",
      ],
    },
    impact: {
      title: "공식 도메인 운영 및 유럽 리그 선수단 아카이브 연동",
      description:
        "해외 축구 선수의 시장가치와 세후 주급을 원화(KRW) 기준으로 비교 계산할 수 있도록 공식 도메인에서 운영 중이며, 유럽 7개 리그 선수단 아카이브와 연동되어 있습니다.",
      highlights: [
        "공식 도메인 (soccerdatainsights.com) 라이브 웹 운영",
        "트랜스퍼마크트 & 카폴로지 데이터 기반 주급·시장가치 환산 제공",
        "유럽 7개 리그 · 132개 팀 선수단 조회 아카이브 메뉴 연동",
      ],
    },
    techStack: ["Next.js", "WordPress / Headless", "Data Scraping", "SEO & OpenGraph", "Tailwind CSS"],
    metrics: [
      { label: "서비스 상태", value: "공식 도메인 운영" },
      { label: "데이터 출처", value: "Transfermarkt & Capology" },
      { label: "환산 속도", value: "실시간 세후 주급 계산" },
    ],
    icon: "TrendingUp",
    accentColor: "#10b981",
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    demoUrl: "https://soccerdatainsights.com/",
  },
  {
    id: "datawriter",
    name: "데이터라이터",
    subName: "DataWriter",
    shortDescription: "2026년 4대보험 요율을 반영한 연봉 실수령액 1초 계산기",
    tagline: "2026년 최신 4대보험 요율과 간이세액표를 완벽 반영한 연봉 실수령액 계산기",
    category: "Web Service / Financial Utility",
    tags: ["Web Service", "Salary Calculator", "Tax & 4대보험", "SEO Utility"],
    status: "공식 도메인 운영",
    statusBadgeVariant: "success",
    releaseState: "live",
    targetUser: "2026년 최신 4대보험·간이세액표 기준으로 세후 실수령액을 바로 확인하려는 직장인·구직자",
    summary:
      "2026년 인상된 국민연금 요율(4.75%)과 최신 건강보험·소득세 간이세액표를 정밀 반영하여, 비과세 식대부터 내 통장에 찍히는 실제 월급까지 1초 만에 산출하는 급여 계산 플랫폼",
    problem: {
      title: "매년 바뀌는 4대보험 요율과 비과세 공제로 헷갈리는 내 실제 월급",
      description:
        "계약 연봉과 실제로 통장에 입금되는 금액 사이에는 국민연금, 건강보험, 장기요양보험, 고용보험 및 근로소득세와 지방소득세가 복잡하게 얽혀 있어 근로자나 구직자가 자신의 실수령액을 정확히 알기 어려웠습니다.",
      points: [
        "2026년 변동된 4대보험 요율(국민연금 등)이 반영되지 않은 부정확한 기존 계산기들",
        "비과세 식대(20만원 등)와 부양가족 수에 따른 공제액 계산의 번거로움",
        "불필요한 광고와 무거운 UI로 출퇴근길이나 모바일에서 조회하기 힘든 불편함",
      ],
    },
    solution: {
      title: "2026년 최신 세법 정밀 반영 & 제로 딜레이 1초 실수령액 연산기",
      description:
        "연봉이나 월급을 입력하는 즉시 4대보험 공제액과 소득세를 세목별로 투명하게 분리해 보여주고, 2026년 연봉 구간별 실수령액 표까지 깔끔한 표와 인터페이스로 제공합니다.",
      features: [
        "2026년 최신 국민연금(4.75%)·건강보험 요율 및 근로소득 간이세액표 자동 적용",
        "연봉 및 월급 기준 비과세 식대, 부양가족 수 맞춤형 실시간 공제액 산출",
        "연봉 2,000만원부터 1억원 이상까지 한눈에 비교하는 연봉별 실수령액 표 제공",
        "복잡한 로그인 없는 1초 즉시 계산 및 검색엔진(SEO) 최적화",
      ],
    },
    impact: {
      title: "공식 도메인 운영 및 2026년 4대보험·간이세액표 반영",
      description:
        "연봉 계약이나 이직 준비 시 세후 월 실수령액과 4대보험 공제 내역을 로그인 없이 바로 계산하고 구간별 표로 비교할 수 있도록 웹 서비스로 운영 중입니다.",
      highlights: [
        "공식 도메인 (www.datawriter.co.kr) 라이브 웹 운영",
        "2026년 국민연금(4.75%)·건강보험 요율 및 간이세액표 계산식 적용",
        "비과세 식대·부양가족 수 설정 및 연봉 구간별 실수령액 비교표 제공",
      ],
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Tax Calculation Engine", "SEO & OpenGraph"],
    metrics: [
      { label: "서비스 상태", value: "공식 도메인 운영" },
      { label: "세법 기준", value: "2026 최신 4대보험" },
      { label: "계산 속도", value: "입력 즉시 1초 산출" },
    ],
    icon: "Calculator",
    accentColor: "#3b82f6",
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    demoUrl: "https://www.datawriter.co.kr/",
  },
];

export function getProductCounts() {
  const total = PRODUCTS.length;
  const testing = PRODUCTS.filter((p) => p.releaseState === "testing").length;
  const live = total - testing;
  const mobile = PRODUCTS.filter((p) => p.category.includes("Mobile")).length;
  const web = PRODUCTS.filter(
    (p) => p.category.includes("Web") || p.category.includes("Brand")
  ).length;
  const googlePlay = PRODUCTS.filter((p) => Boolean(p.storeUrl)).length;
  return { total, live, testing, mobile, web, googlePlay };
}

export function getFeaturedProduct(featuredId: string): Product | undefined {
  if (!featuredId) return undefined;
  return PRODUCTS.find((p) => p.id === featuredId);
}

export function getDetailProducts(): Product[] {
  return PRODUCTS.filter((p) => Boolean(p.detailSlug));
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.detailSlug === slug);
}

