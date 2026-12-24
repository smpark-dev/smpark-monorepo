# SMPark

> 성능과 사용자 경험에 집중하는 프론트엔드 개발자입니다.
> 인증 서버와 배포까지 직접 만들어 보며 서비스 전체를 이해하려 합니다.

[![Site](https://img.shields.io/badge/Site-smpark.dev-blue?style=for-the-badge&logo=react)](https://smpark.dev)
[![GitHub](https://img.shields.io/badge/GitHub-smpark--dev-black?style=for-the-badge&logo=github)](https://github.com/smpark-dev/smpark-monorepo)

공부 사이트, 그 사이트의 로그인을 맡는 인증 서버, 기록과 채팅을 맡는 리소스 서버를 한 저장소에서 만들고 운영합니다.

## 프로젝트

### 📚 [공부 사이트](https://smpark.dev)

개발 기초를 노트로 읽고, 질문에 직접 답을 써 보며 익히는 사이트

- 네트워크, JavaScript, 데이터베이스 등 13개 분야. 장마다 쉬운 설명과 실제로 재 본 "원리 파고들기"
- 모든 노트는 빌드할 때 미리 만든 페이지. 처음 받는 자바스크립트가 정한 크기를 넘으면 검사에서 실패
- 로그인하면 내 답과 메모가 저장되고, 다른 기기에서도 이어짐

`Next.js` `React` `TypeScript` `Tailwind CSS` `MDX` → [기술 문서](apps/smpark-space/README.md)

### 🔐 [OAuth 2.0 인증 서버](https://auth.smpark.dev)

다른 서비스에 "smpark 계정으로 로그인"을 붙일 수 있게 해 주는 서버

- 인가 코드 흐름과 PKCE, 공개키로 검증하는 access 토큰, 한 번 쓰면 바뀌는 refresh 토큰
- 이메일 인증, 로그인 잠금, 동적 CSP
- 클린 아키텍처. 결함 11개를 실패하는 테스트로 재현한 뒤 수정

`Express` `TypeScript` `MongoDB` `Redis` `inversify` → [기술 문서](apps/smpark-oauth2.0/README.md)

### 💬 채팅 라이브러리

어느 사이트든 `<script>` 한 줄로 붙이는 1:N 실시간 채팅

- 묻는 창과 답하는 화면 모두 화면 라이브러리 없이 TypeScript로 작성. React를 쓰지 않는 사이트에도 붙음
- Shadow DOM으로 붙인 사이트의 CSS와 섞이지 않음
- 연결이 끊겨도 놓친 글을 순번으로 다시 받고, 같은 글은 한 번만 저장

`TypeScript` `WebSocket` `Shadow DOM` → [기술 문서](libs/smpark-chat/README.md)

### 🗄️ 리소스 서버

공부 기록과 채팅을 저장하고 전달하는 API 서버

- 비밀키 없이 인증 서버의 공개키로만 토큰을 검증
- 채팅의 실시간 전달, 횟수 제한, 90일 보관

`Koa` `TypeScript` `ws` `MongoDB` → [기술 문서](apps/smpark-resource/README.md)

## 전체 구조

```mermaid
flowchart LR
  B[브라우저] --> S["공부 사이트<br/>smpark.dev (Vercel)"]
  B --> A["인증 서버<br/>auth.smpark.dev"]
  B <-->|채팅 웹소켓| R["리소스 서버<br/>api.smpark.dev"]
  S -->|로그인| A
  S -->|내 기록| R
  R -->|공개키 받기| A
  A --> D[(MongoDB)]
  A --> C[(Redis)]
  R --> D
```

## 저장소 구성

| 위치                   | 내용                                                                  |
| ---------------------- | --------------------------------------------------------------------- |
| `apps/smpark-space`    | 공부 사이트. Vercel이 배포                                            |
| `apps/smpark-oauth2.0` | 인증 서버                                                             |
| `apps/smpark-resource` | 리소스 서버. 채팅 파일도 여기서 내려 줌                               |
| `libs/smpark-chat`     | 채팅 라이브러리                                                       |
| `deploy`               | 두 서버의 배포 구성(AWS Lightsail, Docker Compose, Cloudflare Tunnel) |

Nx로 묶고, 패키지는 루트의 `package.json` 하나로 관리합니다. PR마다 GitHub Actions가 검사하고, `develop`은 staging으로 `main`은 운영으로 배포합니다.

```bash
yarn install
```

```bash
yarn nx dev smpark-space
```

환경 변수 등 앱마다 필요한 준비는 각 기술 문서에 있습니다.

## 문서

- 🗂️ [프로젝트 이력](docs/project-history.md): 단계별로 누가 무엇을 만들고 고쳤는지 (git 기록 기준)
- 🚀 [배포 구성](deploy/README.md): 서버 구조, 필요한 설정, 되돌리는 법
- 🔑 [PKCE 그림 노트](docs/study/README.md): 로그인 코드를 훔쳐도 쓸 수 없는 까닭

## Contact

- **Site**: [smpark.dev](https://smpark.dev)
- **GitHub**: [github.com/smpark-dev](https://github.com/smpark-dev)
- **Email**: smpark7723@gmail.com
