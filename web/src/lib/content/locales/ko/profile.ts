import type { ProfileDictionary } from "../../dictionary";

export const profile = {
  name: "이재아",
  headline: "풀스택 개발자",
  availability: "새로운 기회에 열려 있습니다",
  currently: "GDGoC INHA 기술팀 리드",
  bio: "Next.js 화면부터 Node.js·Spring API, Solidity 컨트랙트, 그 아래의 서버까지 웹 제품을 처음부터 끝까지 만드는 풀스택 개발자입니다. 인하대학교 컴퓨터공학과에 재학 중입니다.",
  focusAreas: {
    "full-stack": "풀스택",
    web3: "Web3",
    cloud: "클라우드",
  },
  projects: {
    "server-monitor": {
      summary:
        "직접 운영하는 Ubuntu 서버의 CPU, 메모리, 디스크, 온도, 네트워크를 실시간으로 보여 주고 웹훅으로 알림을 보내는 대시보드.",
      role: "개발",
    },
    "server-discord-bot": {
      summary: "채팅으로 홈 서버를 모니터링하고 관리하는 Discord 봇.",
      role: "개발",
    },
    "tts-discord-bot": {
      summary: "음성 채널에서 대신 말해 주는 TTS(텍스트 음성 변환) Discord 봇.",
      role: "개발",
    },
    "stockprice-generator": {
      summary: "랜덤 워크와 GBM(기하 브라운 운동) 모델로 모의 주가 시계열을 생성하는 npm 패키지.",
      role: "개발",
    },
    "gdgoc-homepage": {
      summary: "인하대학교 Google Developer Group on Campus(GDGoC INHA)의 공식 홈페이지.",
      role: "프론트엔드",
    },
    "solution-gallery": {
      summary: "GDGoC INHA Solution Challenge 프로젝트 갤러리.",
      role: "프론트엔드",
    },
    inpick: {
      summary: "관심사 기반 대학원 교수 매칭 AI 서비스.",
      role: "프론트엔드",
    },
    groovybet: {
      summary: "Solidity 스마트 컨트랙트 기반에 리스크 관리 기능을 갖춘 이슈 베팅 플랫폼.",
      role: "백엔드",
    },
  },
  awards: {
    "ai-hackathon-2025": {
      contest: "2025 AI 해커톤",
      title: "AI가 그리는 혁신 비즈니스",
      note: "최우수상 (1위) · 스마트 컨트랙트",
    },
    "kobac-2025": {
      contest: "2025 Korea Blockchain Academic Conference",
      title: "GroovyBet",
      note: "Zetachain상 · 백엔드",
    },
    "gdgoc-marathon-2": {
      contest: "GDGoC Project Marathon 2nd",
      title: "IN!PICK",
      note: "우수상 (2위) · 프론트엔드",
    },
    "sw-convergence-hackathon-10": {
      contest: "제10회 대한민국 SW융합 해커톤",
      title: "충청남도지사상",
      note: "우수상 (2위) · AWS/백엔드",
    },
  },
  experience: {
    "gdgoc-inha-lead": { org: "GDGoC INHA 코어 리드", role: "기술팀 리드" },
    "gdgoc-inha": { org: "GDGoC INHA 코어 멤버", role: "기술팀 FE" },
    arbitrum: { org: "Arbitrum", role: "앰배서더" },
    hyperbolic: { org: "Hyperbolic", role: "앰배서더" },
    "blockchain-valley": { org: "Blockchain Valley 6기", role: "개발팀 시니어" },
    "alpaco-mentor": { org: "2024 알파코 청소년 디지털 문제해결 프로젝트", role: "심화 프로그램 멘토" },
    "net-zero-hackathon": { org: "2024 INHA SW NET-ZERO 공동 해커톤", role: "운영진" },
    igrus: { org: "IGRUS (인하대 프로그래밍 학술 동아리)", role: "기술부 운영진" },
  },
  education: {
    inha: {
      org: "인하대학교",
      title: "컴퓨터공학과 학사 (24학번)",
      note: "학부 2학년 재학 중",
    },
  },
} as const satisfies ProfileDictionary;
