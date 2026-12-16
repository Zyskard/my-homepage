// 페이지에 들어가는 내용은 모두 이 파일에서 고치면 됩니다.

// 네이버지도 검색 링크
export const naverMap = (query: string) =>
  `https://map.naver.com/p/search/${encodeURIComponent(query)}`;

export const profile = {
  name: "손두경",
  nameEn: "Son Dookyung",
  role: "신경외과 전문의",
  tagline: "몸을 고치고, 길을 달리고, 낯선 곳으로 떠납니다.",
};

export const identities = [
  {
    emoji: "🩺",
    label: "Spine Surgeon",
    title: "양방향 척추내시경 수술",
    body: "작은 절개로 큰 회복을. 양방향 척추내시경 수술(UBE)로 환자들이 다시 일상으로 돌아가도록 돕습니다.",
    highlight: "Biportal Endoscopic Spine Surgery",
    accent: "from-sky-500 to-indigo-500",
  },
  {
    emoji: "🏃",
    label: "Runner",
    title: "Sub-3을 꿈꾸는 열정 러너",
    body: "풀코스 마라톤 3시간 벽을 향해 달리고 있습니다. 새벽 러닝과 꾸준한 훈련이 일상의 리듬입니다.",
    // 개인 최고 기록(PB): 기록을 경신하면 여기만 고치면 됩니다.
    records: [
      { distance: "10km", time: "39:51", race: "2025 성우하이텍 환경마라톤" },
      { distance: "Half", time: "1:25:20", race: "2025 시즌오프마라톤" },
      { distance: "Full", time: "3:06:36", race: "2026 부산브릿지마라톤" },
    ],
    highlight: "🎯 Sub-3까지 6분 37초",
    accent: "from-orange-500 to-rose-500",
  },
  {
    emoji: "🧳",
    label: "Traveler",
    title: "아마추어 여행 전문가",
    body: "유명 관광지보다 현지인의 골목을 좋아합니다. 다음 여행지와 맛집 리스트는 늘 업데이트 중입니다.",
    highlight:
      "✈️ 다음 여행지: 야마구치 유다온천 ♨️ · 흰 여우 전설이 깃든 온천 마을 · 족욕 산책과 시인 나카하라 주야의 고향",
    accent: "from-emerald-500 to-teal-500",
    link: {
      href: "https://my.flightradar24.com/Zyskatd",
      label: "내 비행 기록 보기",
      source: "Flightradar24",
    },
  },
  {
    emoji: "🏢",
    label: "Investor",
    title: "부동산 투자법인 대표",
    body: "부동산 투자법인을 이끌며, 긴 호흡으로 가치 있는 자산을 찾고 키워갑니다.",
    // 투자 물건: 새 물건이 생기면 아래 목록에 이어서 추가하면 됩니다.
    properties: [
      {
        name: "투자 1호",
        address: "부산 부산진구 전포동 307-17",
        floors: [
          { floor: "1F", name: "바밤바", instagram: "babambar_busan", mapQuery: "부산 전포동 바밤바" },
          { floor: "2F", name: "애주성", instagram: "aeju_seong", mapQuery: "부산 전포동 애주성" },
        ],
      },
    ],
    accent: "from-amber-500 to-yellow-500",
  },
];
