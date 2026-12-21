import type { ActivitiesDictionary } from "../../dictionary";

export const activities = {
  "gdgoc-inha-lead": {
    org: "GDGoC INHA",
    role: "코어 리드 · 기술팀",
    highlights: ["챕터 기술팀을 이끌고 있습니다."],
  },
  "gdgoc-inha": {
    org: "GDGoC INHA",
    role: "코어 멤버 · 기술팀 FE",
    highlights: [
      "챕터 Next.js 웹사이트 개편을 이끌었습니다. 프론트엔드 파일 구조를 재정리하고 코드를 모듈화했으며, JavaScript에서 TypeScript로의 전환을 제안하고 진행했습니다.",
      "AWS 개발 서버와 운영 서버를 분리하고, Docker 기반 CI/CD 구축과 리소스 최적화를 주도했습니다.",
      "팀의 Git 브랜치 전략과 커밋 컨벤션을 정했습니다.",
      "챕터 프로젝트 쇼케이스인 Solution Challenge 갤러리의 1차 개발을 마쳤습니다 (2025년 봄).",
      "챕터 행사 운영을 도왔습니다.",
    ],
  },
  "blockchain-valley": {
    org: "Blockchain Valley 6기",
    role: "개발팀 시니어",
    highlights: [
      "DAO·DID 프로젝트의 Solidity 스마트 컨트랙트와 dApp을 개발했습니다.",
      "블록체인 학술대회에서 팀 프로젝트를 발표했습니다. KOBAC 2025에서 GroovyBet으로 Zetachain상을 받았습니다.",
    ],
  },
  "net-zero-hackathon": {
    org: "2024 INHA SW NET-ZERO 공동 해커톤",
    role: "운영진",
    highlights: ["운영진으로 공동 해커톤을 기획하고 운영했습니다."],
  },
  igrus: {
    org: "IGRUS (인하대 프로그래밍 학술 동아리)",
    role: "기술부 운영진",
    highlights: [
      "동아리원을 위한 스터디와 세미나를 운영했습니다.",
      "동아리 행사와 프로그래밍 대회 운영을 도왔습니다.",
      "동아리원의 기술 질문에 답하고 멘토링했습니다.",
    ],
  },
} as const satisfies ActivitiesDictionary;
