# 공부 노트

개념을 그림 한 장과 짧은 문답으로 정리한 노트입니다. 각 파일은 외부 파일 없이 브라우저로 바로 열리는 HTML 한 장입니다(글꼴만 Google Fonts에서 불러옴).

내려받아 브라우저로 여세요(GitHub에서는 코드로 보입니다). 글로 읽으려면 공부 사이트의 [OAuth 2.0과 OIDC](https://smpark.dev/topics/backend/oauth-oidc) 장에 있습니다.

| 주제 | 파일                               | 내용                                                                                       |
| ---- | ---------------------------------- | ------------------------------------------------------------------------------------------ |
| PKCE | [pkce/flow.html](pkce/flow.html)   | 단계별 순서도, 공격 모드(code 가로채기), 브라우저에서 S256 직접 계산                       |
| PKCE | [pkce/notes.html](pkce/notes.html) | 열쇠·자물쇠 모양·번호표가 어디에 보관되고 어느 길로 가는지 한 장 + 자주 헷갈리는 질문 10개 |

## 용어

- **열쇠** = `code_verifier`: 앱이 로그인마다 만드는 비밀 값
- **자물쇠 모양** = `code_challenge`: 열쇠의 SHA-256 해시(base64url, 43자)
- **번호표** = `code`: 인증 서버가 주는 일회용 인가 코드

관련 구현: `apps/smpark-oauth2.0/src/domain/code/value-objects/CodeChallenge.ts`, `apps/smpark-space/src/features/auth/config/nextAuthOptions.ts`
