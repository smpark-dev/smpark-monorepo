# SMPark

> 성능과 사용자 경험에 집중하는 프론트엔드 개발자입니다.
> 인증 서버와 배포까지 직접 만들어 보며 서비스 전체를 이해하려 합니다.

[![Portfolio](https://img.shields.io/badge/Portfolio-smpark.dev-blue?style=for-the-badge&logo=react)](https://smpark.dev)
[![GitHub](https://img.shields.io/badge/GitHub-smpark--dev-black?style=for-the-badge&logo=github)](https://github.com/smpark-dev/smpark-monorepo)

## 핵심 성과

- **성능**: Lighthouse 100점, LCP 4.5초 → 0.7초
- **사용자 경험**: 60fps Canvas 애니메이션, 반응형 디자인
- **인증 서버 직접 구현**: OAuth 2.0 인가 코드 흐름, 토큰 관리, 테스트 66개
- **개발 환경**: Nx 모노레포, GitHub Actions CI/CD, Docker 배포

## 프로젝트

### 🎨 [포트폴리오 웹사이트](https://smpark.dev)

React(Next.js) 성능 최적화를 보여 주는 포트폴리오 사이트

- Lighthouse 100점(성능, SEO, 접근성, 권장사항), LCP 0.7초, FCP 0.3초
- Canvas 애니메이션, Intersection Observer로 필요한 순간에만 그리기
- 로그인은 아래 OAuth 서버를 사용

`Next.js` `TypeScript` `Tailwind CSS` `Canvas API` → [기술 문서](apps/smpark-space/README.md)

### 🔐 [OAuth 2.0 서버](apps/smpark-oauth2.0/README.md)

다른 서비스에 "smpark 계정으로 로그인"을 붙일 수 있게 해 주는 인증 서버

- RFC 6749 인가 코드 흐름: 로그인, 동의 화면, code 발급, 토큰 발급·재발급
- 보안: 동적 CSP, state, 요청 수 제한, 토큰 용도 구분, 이메일 인증
- 클린 아키텍처, 테스트로 결함 11개를 찾아 수정

`Node.js` `Express` `MongoDB` `Redis` `JWT` → [기술 문서](apps/smpark-oauth2.0/README.md)

## 기술 스택

| 분야          | 기술                                     |
| ------------- | ---------------------------------------- |
| 프론트엔드    | React, Next.js, TypeScript               |
| 상태·폼       | Zustand, TanStack Query, React Hook Form |
| 스타일·빌드   | Tailwind CSS, Vite                       |
| 백엔드·인프라 | Node.js, Docker, GitHub Actions, AWS     |

## 일하는 방식

- **성능 최적화**: 사용자가 체감하는 속도를 숫자로 재고 개선합니다.
- **팀 생산성**: 모노레포와 CI/CD처럼 팀 전체가 편해지는 환경을 만듭니다.
- **끝까지 완주**: 시작한 일은 배포와 문서까지 마무리합니다.

## 문서

- 🎨 [포트폴리오 기술 문서](apps/smpark-space/README.md): FSD 구조와 성능 최적화 과정
- 🔐 [OAuth 서버 기술 문서](apps/smpark-oauth2.0/README.md): 흐름, 보안, 구조
- 🗂️ [프로젝트 이력](docs/project-history.md): 단계별로 누가 무엇을 만들고 고쳤는지 (git 기록 기준)
- 🚀 [배포 구성](deploy/README.md): Lightsail + Cloudflare Tunnel

## Contact

- **Portfolio**: [smpark.dev](https://smpark.dev)
- **GitHub**: [github.com/smpark-dev](https://github.com/smpark-dev)
- **Email**: smpark7723@gmail.com
