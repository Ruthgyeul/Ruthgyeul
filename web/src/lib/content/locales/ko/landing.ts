import type { LandingDictionary } from "../../dictionary";

export const landing = {
  headline: "화면부터 그 뒤의 API, 그리고 이를 돌리는 서버까지 — 웹 제품을 처음부터 끝까지 만듭니다.",
  subhead:
    "앞단은 Next.js와 React, 뒷단은 Node.js와 Spring, 온체인은 Solidity로 만들고 AWS, Cloudflare 또는 직접 운영하는 서버에 배포합니다.",
  primaryAction: "전체 레퍼런스 보기",
  workTitle: "작업 분야",
  calloutTitle: "나머지는 레퍼런스에 있습니다.",
  calloutAction: "레퍼런스 열기",
  workAreas: {
    frontend: {
      layer: "프론트엔드",
      title: "웹 프론트엔드",
      body: "TypeScript와 Tailwind로 만드는 Next.js·React 앱 — GDGoC INHA 홈페이지와 Solution Gallery, 실시간 서버 대시보드, 그리고 이 사이트.",
    },
    backend: {
      layer: "백엔드",
      title: "백엔드 & 인프라",
      body: "Node.js, NestJS, Spring으로 만든 API를 Docker로 컨테이너화해 AWS·Cloudflare 또는 직접 운영하는 Ubuntu 서버에 배포합니다.",
    },
    "on-chain": {
      layer: "온체인",
      title: "스마트 컨트랙트 & dApp",
      body: "Hardhat으로 테스트하고 배포하는 Solidity 컨트랙트 — Blockchain Valley의 DAO·DID 작업, GroovyBet, 해커톤 1위 수상작.",
    },
  },
  stats: {
    ordinal: { other: "{count}위" },
    topPlacement: { label: "최고 수상", detail: "{title} · {year}" },
    awards: { label: "해커톤 수상", detail: "{year}년부터 스마트 컨트랙트·백엔드·프론트엔드 역할로 수상" },
    projects: { label: "공개 프로젝트", detail: "개인 {personal} · 팀 {team}" },
    stack: { label: "언어 & 도구", learning: "다음 학습: {items}", inUse: "꾸준히 사용 중" },
  },
} as const satisfies LandingDictionary;
