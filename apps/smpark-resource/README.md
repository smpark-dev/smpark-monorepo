# smpark-resource

OAuth 인증 서버가 발급한 access 토큰으로 사용자 정보·이미지를 주는 리소스 서버(Koa).

## 구조

API가 두 개뿐인 작은 서버라 의존성 주입 도구 없이 **계층만 나눈다**. 바깥 계층이 안쪽을 부르고, 안쪽은 바깥을 모른다.

```
요청 → middleware(오류 처리 → CORS → 토큰 검증) → routes → handlers → services → repository → MongoDB
```

| 폴더 | 하는 일 |
|---|---|
| `main.ts` | DB 연결 → 의존성 만들기 → `createApp` → 포트 열기 |
| `app.ts` | 앱 조립(Composition Root). 필요한 것(`AppDeps`)을 인자로 받는다 |
| `routes/` | 주소 ↔ 핸들러 연결만 |
| `handlers/` | 요청에서 값을 꺼내 서비스를 부르고 응답에 담는다 |
| `services/` | 업무 규칙(동의한 항목만 주기, 토큰 검증, 이미지 목록) |
| `repository/` | 저장소 인터페이스(`IUserRepository`)와 MongoDB 구현 |
| `middleware/` | 토큰 검증, 오류 응답(한 곳) |
| `errors/` | `ApiError(상태, 코드, 메시지)` |

## 토큰 검증

- 인증 서버의 공개키(`OAUTH_JWKS_URI`, JWKS)로 검증한다. 비밀키는 갖지 않는다.
- RS256만 받고, 발급자(`OAUTH_ISSUER`)를 확인하며, `exp`·`sub`·`aud`가 반드시 있어야 한다.
- 실패하면 `401` + `WWW-Authenticate: Bearer ...`(RFC 6750)

## 오류 응답

모든 오류는 `{ "error": "...", "error_description": "..." }` 모양이다.

| 상황 | 상태 | error |
|---|---|---|
| 토큰 없음·형식 틀림 | 401 | `invalid_request` |
| 서명·발급자·만료 문제 | 401 | `invalid_token` |
| 토큰 주인이 없음 | 404 | `not_found` |
| 예상 못 한 오류 | 500 | `server_error` (내부 메시지는 응답에 넣지 않음) |

## 테스트

```bash
yarn nx test smpark-resource
```

DB·이미지 폴더 대신 가짜 저장소를 `createApp`에 넣어 전체 흐름을 확인한다(`src/tests/app.test.ts`).
