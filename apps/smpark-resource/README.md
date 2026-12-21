# smpark-resource

OAuth 인증 서버(`smpark-oauth2.0`)가 발급한 access 토큰을 검증하고, 사용자 정보와 갤러리 이미지를 주는 리소스 서버입니다.

## API

| 메서드·주소 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `GET /auth/scope` | 사용자가 그 앱에 **동의한 항목만** 담은 사용자 정보(`id`, `email`, `name`) | space의 NextAuth `userinfo` |
| `GET /service/image` | 갤러리 이미지 목록(base64 + 흐린 미리보기). 처음 한 번 만들고 다시 씀 | space 갤러리 |

두 주소 모두 `Authorization: Bearer <access 토큰>`이 필요합니다.

## 기술 스택

| 영역 | 사용 |
|---|---|
| 웹 | Koa 3, @koa/router 16, @koa/cors |
| 토큰 검증 | jose 6 (JWKS, RS256) |
| DB | MongoDB 드라이버 7 (인증 서버와 같은 DB의 `users` 컬렉션을 읽기만 함) |
| 이미지 | sharp (흐린 미리보기 생성) |
| 테스트 | Jest + supertest |
| 빌드 | Nx + esbuild (ESM 번들) |

## 구조

API가 두 개뿐인 작은 서버라 의존성 주입 도구 없이 **계층만 나눕니다**. 바깥 계층이 안쪽을 부르고, 안쪽은 바깥을 모릅니다.

```
요청 → middleware(오류 처리 → CORS → 토큰 검증) → routes → handlers → services → repository → MongoDB
```

| 위치 | 하는 일 |
|---|---|
| `src/main.ts` | DB 연결 → 의존성 만들기 → `createApp` → 포트 열기 → 종료 신호 처리 |
| `src/app.ts` | 앱 조립(Composition Root). 필요한 것(`AppDeps`)을 인자로 받는다 |
| `src/routes/` | 주소 ↔ 핸들러 연결만 |
| `src/handlers/` | 요청에서 값을 꺼내 서비스를 부르고 응답에 담는다 |
| `src/services/` | 업무 규칙(동의한 항목만 주기, 토큰 검증, 이미지 목록) |
| `src/repository/` | 저장소 인터페이스(`IUserRepository`)와 MongoDB 구현 |
| `src/middleware/` | 토큰 검증, 오류 응답(한 곳) |
| `src/errors/` | `ApiError(상태, 코드, 메시지)` |
| `src/configs/` | 환경 변수, MongoDB 연결, 종료 처리 |

테스트에서는 `createApp`에 가짜 저장소·이미지 서비스·토큰 검증기를 넣어 DB 없이 전체 흐름을 돌립니다.

## 토큰 검증

- 인증 서버의 **공개키**(`OAUTH_JWKS_URI`의 JWKS)로 검증합니다. **비밀키는 갖지 않으므로**, 이 서버가 털려도 토큰을 위조할 수 없습니다.
- 공개키는 jose가 받아서 캐시합니다. 모르는 `kid`(키 이름)가 오면 다시 받아 옵니다(키 교체 대응).
- **RS256만** 받습니다. 토큰 헤더의 `alg`를 믿지 않으므로 `none`이나 HS256으로 바꾼 위조 토큰은 거절됩니다.
- 발급자(`iss` = `OAUTH_ISSUER`)를 확인하고, **받을 서버(`aud`)가 `smpark-resource`인지** 확인합니다(RFC 9068). 어느 앱에 준 토큰인지는 `client_id` 항목에 있습니다. `exp`·`sub`도 반드시 있어야 합니다.
- 실패하면 `401`과 `WWW-Authenticate: Bearer ...`를 돌려줍니다(RFC 6750). 서명·발급자·만료 중 무엇이 틀렸는지는 밝히지 않습니다.

## 오류 응답

모든 오류는 `{ "error": "...", "error_description": "..." }` 모양이고, `src/middleware/errorHandler.ts` 한 곳에서 만듭니다.

| 상황 | 상태 | error |
|---|---|---|
| 토큰 없음·형식 틀림 | 401 | `invalid_request` |
| 서명·발급자·만료 문제 | 401 | `invalid_token` |
| 토큰은 유효하지만 사용자가 없음 | 404 | `not_found` |
| 예상 못 한 오류 | 500 | `server_error` (내부 메시지는 응답에 넣지 않고 서버 로그에만 남김) |

CORS는 허용한 출처(`localhost:3000`, `smpark.dev`, `staging.smpark.dev`)에만 허용 헤더를 돌려줍니다. space가 `withCredentials`로 부르기 때문에 `credentials`를 켜 둡니다.

## 환경 변수

`NODE_ENV`에 따라 `apps/smpark-resource/.env.development` / `.env.staging` / `.env.production`을 읽습니다. 배포 환경에서는 GitHub Actions가 `resource.env`를 만들어 넘깁니다(`.github/workflows/deploy.yml`).

| 이름 | 설명 | 예 |
|---|---|---|
| `NODE_ENV` | `development` / `staging` / `production` | `development` |
| `APP_PORT` | 열 포트 | `5005` |
| `MONGO_DATABASE_URI` | MongoDB 주소(인증 서버와 같은 DB) | `mongodb://localhost:27017` |
| `MONGO_DATABASE_NAME` | DB 이름 | |
| `OAUTH_JWKS_URI` | 인증 서버의 공개키 주소. 배포에서는 Docker 내부 주소 | `http://oauth:<포트>/.well-known/jwks.json` |
| `OAUTH_ISSUER` | 토큰 발급자. 인증 서버의 `OAUTH_ISSUER`와 같은 값 | |

## 실행

```bash
yarn nx dev smpark-resource
```

```bash
yarn nx build smpark-resource --configuration=staging
```

```bash
yarn nx test smpark-resource
```

- 개발 실행은 인증 서버가 함께 떠 있어야 토큰을 검증할 수 있습니다(JWKS를 받아 와야 하므로).
- 배포는 Docker 이미지로 Lightsail에 올라가고, Compose 안에서 인증 서버와 같은 네트워크를 씁니다(`deploy/docker-compose.yml`).

## 테스트

| 파일 | 확인하는 것 |
|---|---|
| `src/tests/validateToken.test.ts` | 정상 토큰 통과, 헤더 없음, 다른 키로 서명, **알고리즘 바꿔치기(HS256 위조)**, 다른 발급자, 만료, **다른 서버용 `aud`**, `aud` 없음, Bearer 형식 아님 |
| `src/tests/app.test.ts` | 동의한 항목만 응답, 사용자 없음 404, 이미지 목록, 500에서 내부 메시지 숨김, CORS 허용·차단 |
| `src/tests/imageService.test.ts` | 이미지 파일만 변환, **처음 한 번만 만들고 다시 씀**(동시 요청 포함), 실패는 저장하지 않고 다시 시도 |

- 테스트용 "가짜 인증 서버"(키 생성 + JWKS 흉내)는 `src/tests/helpers/tokens.ts`에 있습니다.
- jose 6은 **ESM 전용 패키지**라, CommonJS로 도는 Jest가 읽을 수 있게 `jest.config.ts`에서 jose만 변환합니다(`transformIgnorePatterns`). 서버 실행은 원래 ESM이라 영향이 없습니다.

## 알려진 한계와 개선 후보

| 항목 | 지금 | 개선한다면 |
|---|---|---|
| DB 결합 | 인증 서버의 `users` 컬렉션을 직접 읽는다(공유 DB) | 인증 서버에 사용자 조회 API를 두거나 OIDC의 사용자 정보로 대체 |
| 요청 횟수 제한 | 없음(인증 서버에만 있음) | 필요해지면 추가 |
