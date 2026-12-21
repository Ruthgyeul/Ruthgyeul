import type { DocsDictionary } from "../../dictionary";

export const docs = {
  intro: {
    eyebrow: "API 레퍼런스",
    body: "각 섹션은 {shape}를 반환하는 읽기 전용 {method} 엔드포인트입니다. 옆의 예시는 엔드포인트가 제공하는 것과 같은 데이터로 만들어집니다.",
    language: "값의 언어는 {param}로 고를 수 있습니다 ({values}). 키는 언어와 관계없이 같습니다.",
    baseUrl: "기본 URL",
  },
  nav: {
    label: "엔드포인트",
    introduction: "소개",
    about: "이 API에 대하여",
    endpoints: "엔드포인트",
  },
  example: {
    fullResponse: "전체 응답",
    partialResponse: "전체 {total}개 중 {shown}개 표시",
    openJson: "JSON 열기",
  },
  github: {
    excerpt: "일부 발췌 · 공개 저장소만 · 1시간 캐시",
    fetching: "실시간 데이터를 불러오는 중…",
    unavailable: "사용 불가",
    source: "GitHub 기여 캘린더와 REST API, 이 사이트를 거쳐 제공",
    scope: "포크가 아닌 공개 저장소만 — 비공개 작업은 표시하지 않습니다",
  },
  resources: {
    profile: {
      title: "프로필 조회",
      summary: "제가 누구이고 무엇에 집중하는지. 버전이 바뀌어도 형식이 유지됩니다.",
    },
    experience: {
      title: "경력 목록",
      summary: "팀, 개발자 커뮤니티, 앰배서더 프로그램. 최신순.",
    },
    projects: {
      title: "프로젝트 목록",
      summary: "소스 코드가 공개된 개인·팀 프로젝트.",
    },
    awards: {
      title: "수상 목록",
      summary: "해커톤과 대회 수상 결과, 그리고 제가 맡은 역할.",
    },
    stack: {
      title: "기술 스택 조회",
      summary: "매일 쓰는 언어, 프레임워크, 인프라와 다음에 배울 것.",
    },
    education: {
      title: "학력 목록",
      summary: "학위와 장기 프로그램. 중요한 순.",
    },
    activities: {
      title: "활동 목록",
      summary: "참여한 동아리, 커뮤니티, 행사. 최신순.",
    },
    github: {
      title: "GitHub 활동 조회",
      summary: "실시간 기여, 연속 기여, 언어, 공개 저장소. 1시간 동안 캐시됩니다.",
    },
    contact: {
      title: "연락하기",
      summary:
        "협업, 인턴십, 풀스택·Web3 프로젝트 제안을 환영합니다. 아래 프로필 중 어디로든 연락하시면 가장 빠르게 답변드립니다.",
    },
  },
} as const satisfies DocsDictionary;
