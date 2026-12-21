import type { MetaDictionary } from "../../dictionary";

export const meta = {
  description:
    "이재아 — 웹 제품을 처음부터 끝까지 만드는 풀스택 개발자입니다. Next.js·React 화면, Node.js·Spring 백엔드, Solidity 스마트 컨트랙트와 클라우드 인프라를 다룹니다. 인하대학교 컴퓨터공학과 재학.",
  keywords: [
    "이재아",
    "Jaeah Lee",
    "Ruthgyeul",
    "풀스택 개발자",
    "프론트엔드",
    "백엔드",
    "Web3",
    "블록체인",
    "스마트 컨트랙트",
    "Solidity",
    "dApp",
    "클라우드",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
    "인하대학교",
    "포트폴리오",
  ],
  knowsAbout: [
    "Web3",
    "블록체인",
    "스마트 컨트랙트",
    "Solidity",
    "클라우드 컴퓨팅",
    "풀스택 개발",
    "프론트엔드 개발",
    "백엔드 개발",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Spring",
  ],
  docs: {
    title: "API 레퍼런스",
    description:
      "{name}의 프로필, 경력, 프로젝트, 수상, 활동과 실시간 GitHub 활동을 읽기 전용 JSON API로 정리한 문서입니다.",
  },
} as const satisfies MetaDictionary;
