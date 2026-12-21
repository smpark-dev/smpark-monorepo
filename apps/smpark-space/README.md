# smpark-space

> 면접과 시험 공부를 기초부터 정리하는 공부 기록 서비스 — **다시 만드는 중**

[https://smpark.dev](https://smpark.dev)

## 지금 상태

예전 포트폴리오 사이트를 **공부 기록 서비스**로 다시 만들고 있습니다.

- 남아 있는 것: 임시 홈, 로그인(smpark-login 연동), 별이 흐르는 배경(Canvas)
- 지운 것: 포트폴리오 페이지, 감정 일기, 갤러리. 예전 코드는 Git 기록에서 볼 수 있습니다.

## 만들 서비스

분야(네트워크, 운영체제, JavaScript, 프론트엔드, 백엔드 …) → 챕터 → 질문 순서로 공부합니다.

1. 챕터 노트: 기초 개념 → 왜 필요한가 → 종류와 특성 → 트레이드오프
2. 단계별 질문(기초 → 실무 → 심화)에 직접 답 쓰기
3. 모범 답안과 핵심 키워드로 스스로 채점
4. AI로 검증할 수 있게 질문·키워드·내 답을 묶어 복사
5. 로그인하면 내 답, 채점 결과, 복습할 질문이 저장됨

| 데이터 | 저장 위치 |
|---|---|
| 노트, 질문, 모범 답안 | 이 저장소 안 파일(MDX) |
| 내 답, 채점, 복습 상태 | 리소스 서버 DB (사용자 번호 `sub` 기준) |
| 사용자 신원(이름, 이메일) | 인증 서버(smpark-login) |

## 구조 (Feature-Sliced Design)

```
app/                 # Next.js 라우트(얇은 진입점만 둔다)
src/
├── app/             # 레이아웃, 프로바이더, 전역 스타일
├── pages/           # 페이지 컴포넌트 (home, login)
├── widgets/         # 여러 기능을 묶은 UI 블록 (header)
├── features/        # 기능 단위 (auth: NextAuth 설정, 로그인 버튼)
└── shared/          # 공용 UI, 미들웨어, 폰트, 유틸
proxy.ts             # 로그인이 필요한 경로 보호 (Next 16의 middleware)
pages/pages.md       # src/pages를 Next 페이지 라우터로 오인하지 않게 하는 빈 폴더
```

## 기술

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS, TanStack Query
- NextAuth 4 + smpark-login(OAuth 2.0, PKCE)
- 배경: Canvas API + `requestAnimationFrame`(백그라운드 탭에서는 브라우저가 멈춰 CPU를 쓰지 않음)

## 실행

```bash
yarn nx dev smpark-space
```

```bash
yarn nx build smpark-space
```

```bash
yarn jest -c apps/smpark-space/jest.config.js
```

## 로그인 테스트 계정

smpark-login으로 실제 OAuth 흐름을 확인할 수 있습니다.

- ID: `tester`
- Password: `1234`

## 관련 문서

- [OAuth 서버(smpark-login)](../smpark-oauth2.0/README.md)
- [리소스 서버](../smpark-resource/README.md)
