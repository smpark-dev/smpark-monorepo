# smpark-resource

OAuth 인증 서버(`smpark-oauth2.0`)가 발급한 access 토큰을 검증하고, 갤러리 이미지, 공부 기록, 상담 채팅을 다루는 리소스 서버입니다.

**토큰 비밀키를 갖지 않습니다.** 토큰은 인증 서버가 공개한 공개키(JWKS)로만 검증하고, 사용자 정보는 인증 서버의 `GET /oauth/userinfo`가 줍니다. DB에는 자기 데이터인 공부 기록(`study_records`)과 주인만 보는 면접 노트(`owner_notes`), 상담 채팅(`chat_rooms`, `chat_messages`, `chat_sessions`)만 두고, 인증 서버의 컬렉션은 읽지 않습니다.

## API

| 메서드·주소              | 하는 일                                                                        | 쓰는 곳      |
| ------------------------ | ------------------------------------------------------------------------------ | ------------ |
| `GET /service/image`     | 갤러리 이미지 목록(base64 + 흐린 미리보기). 처음 한 번 만들고 다시 씀          | space 갤러리 |
| `GET /study/records`     | 내 공부 기록. `?topic=&chapter=`를 붙이면 그 장만                              | space 서버   |
| `PUT /study/records`     | `{topic, chapter, item, value}` 저장(204). `value`가 비면 지움                 | space 서버   |
| `GET /study/owner-notes` | 주인만 보는 면접 노트. 주인이 아니면 `{owner: false, account, notebook: null}` | space 서버   |
| `PUT /study/owner-notes` | 면접 노트를 통째로 바꿈(204). 주인이 아니면 403                                | space 서버   |

`Authorization: Bearer <access 토큰>`이 필요합니다(채팅은 아래처럼 따로 준 토큰을 씁니다).

공부 기록의 `item`은 `answer:<질문 id>`(내 답), `quiz`(빈칸 채우기 결과), `memo`(메모) 가운데 하나입니다.

- 기록의 주인은 요청에 적힌 값이 아니라 **검증한 토큰의 `sub`** 입니다. 남의 기록을 가리킬 방법이 없습니다.
- **정해 둔 앱(`STUDY_CLIENT_ID`)에 발급한 토큰만** 받습니다. 이 인증 서버에는 누구나 앱을 등록할 수 있고 모든 토큰의 `aud`가 이 서버라서, 확인하지 않으면 다른 앱도 개인 메모를 읽을 수 있습니다. 다른 앱의 토큰은 403입니다.
- 구글·깃허브로 로그인한 사람은 인증 서버의 토큰이 없어, **space 서버가 서명한 증명서**(Ed25519, 1분)를 받습니다. `sub`가 `google:`이나 `github:`로 시작하는 것만 받으므로, space의 열쇠로 인증 서버의 사용자인 척할 수 없습니다.
- DB나 `STUDY_CLIENT_ID` 설정이 하나라도 없으면 주소 자체를 만들지 않습니다(404).

> 예전에 있던 `GET /auth/scope`(사용자 정보)는 없앴습니다. 인증 서버의 `users` 컬렉션을 직접 읽는 공유 DB 결합이었기 때문입니다. 사용자 정보는 사용자를 관리하는 인증 서버의 `GET /oauth/userinfo`가 줍니다.

## 상담 채팅

방문자 여러 명이 저마다 말을 걸고 관리자 한 명이 답하는 1:N 채팅입니다. 방문자끼리는 서로 보이지 않습니다. **브라우저가 바로 부릅니다**(등록한 주소에서만).

| 메서드·주소                               | 하는 일                                                           | 토큰        |
| ----------------------------------------- | ----------------------------------------------------------------- | ----------- |
| `GET /smpChat/v1/chatService.js`          | 방문자 채팅창 파일. 다른 사이트가 `<script>`로 부름               | 없음        |
| `GET /smpChat/v1/chatManager.js`          | 답하는 화면 파일. 답하는 사람일 때만 위의 파일이 이어서 부름      | 없음        |
| `POST /chat/rooms`                        | `{clientId, page?}`로 방을 만들고 `{roomId, token}`을 줌(201)     | 없음        |
| `GET /chat/room/messages`                 | 최근 30개. `?after=<순번>`은 그다음부터, `?before=<순번>`은 그 앞 | 방문자      |
| `WS /chat/room/socket`                    | 보내기, 읽음, 새 소식(아래 표)                                    | 방문자      |
| `POST /chat/manage/session`               | 채팅만 되는 한 시간짜리 토큰을 줌(201). space 서버가 부름         | access 토큰 |
| `GET /chat/manage/rooms`                  | 방 목록(최근 말한 순서, 안 읽은 수)                               | 관리자      |
| `GET /chat/manage/rooms/:roomId/messages` | 대화 읽기                                                         | 관리자      |
| `POST /chat/manage/rooms/:roomId/done`    | `{seq}`까지는 답하지 않아도 된다고 적기(204)                      | 관리자      |
| `POST /chat/manage/rooms/:roomId/block`   | `{blocked}`로 막기·풀기(204)                                      | 관리자      |
| `WS /chat/manage/socket`                  | 답하기, 읽음, 자기 사이트의 모든 방 소식                          | 관리자      |

| 웹소켓으로 오가는 것                      | 방향 | 뜻                                                     |
| ----------------------------------------- | ---- | ------------------------------------------------------ |
| `{type:'auth', token}`                    | 보냄 | 연결하고 5초 안에 맨 먼저 보낸다                       |
| `{type:'ready'}`                          | 받음 | 이제부터 새 소식이 온다                                |
| `{type:'send', id, text, page?, roomId?}` | 보냄 | `id`는 보낸 쪽이 만든 UUID. `roomId`는 관리자만 적는다 |
| `{type:'sent', roomId, message}`          | 받음 | 저장됐다                                               |
| `{type:'read', seq, roomId?}`             | 보냄 | 이 순번까지 읽었다                                     |
| `{type:'message' \| 'read', roomId, …}`   | 받음 | 새 글, 상대가 읽은 자리                                |
| `{type:'error', id?, error, retryAfter?}` | 받음 | 실패. `id`는 실패한 글                                 |

- **채팅 파일 둘**은 `libs/smpark-chat`을 묶은 것이고 서버를 빌드할 때 함께 만듭니다. 5분 동안 캐시하고 그 뒤에는 바뀌었는지만 묻습니다(ETag). 쓰는 법이 달라져 예전 코드가 깨질 때만 `v2`를 만듭니다.
- **받는 순서**: 연결을 열고 → `ready`를 받은 다음 → HTTP로 `?after=<마지막 순번>`의 놓친 글을 묻습니다. 거꾸로 하면 묻고 나서 연결되기 전까지 온 글이 빠집니다. 같은 글이 두 번 올 수 있으니 `id`로 거릅니다.
- **순번**은 방마다 1부터 하나씩이고, `(방, 순번)` 유일 인덱스가 겹침을 막습니다. 같은 `id`로 다시 보내면 처음 저장한 글을 돌려줍니다. 한 연결에서 온 것은 보낸 차례대로 처리합니다.
- **웹소켓은 `ws`로 받습니다.** 표준만 구현한 부품이라 브라우저의 내장 `WebSocket`과 바로 통하고, 화면에 라이브러리를 넣지 않아도 됩니다. 다시 연결하기와 놓친 글 받기는 위의 순번으로 직접 합니다.
- **토큰을 첫 메시지로 받는 이유**: 브라우저의 `WebSocket`은 머리말을 붙일 수 없고, 주소에 적으면 서버 기록에 남습니다.
- **Origin은 서버가 직접 확인합니다.** CORS는 웹소켓을 막아 주지 않습니다. 등록하지 않은 주소는 연결 전에 403입니다.
- **연결 관리**: 25초마다 ping을 보내 답이 없으면 끊고, 30분마다 끊어 토큰을 다시 확인합니다. 닫힘 번호는 `4401`(토큰), `4429`(연결이 너무 많음), `1001`(다시 연결하면 됨), `1008`(너무 빨리 보냄), `1009`(너무 큼)입니다.
- **한도**: 글 1,000자, 방마다 10초에 10개, 한 주소에서 방은 한 시간에 5개, 연결은 방(관리자는 사이트)마다 5개, 한 주소에서 1분에 30번. HTTP는 429와 `Retry-After`로, 웹소켓은 `too_many_requests`와 `retryAfter`(초)로 알립니다.
- **보관**: 마지막 말에서 90일이 지난 방과, 보낸 지 90일이 지난 글은 DB가 지웁니다. 말을 걸지 않은 방은 하루 뒤에 지웁니다. 토큰은 해시만 저장합니다.
- 지금 사이트는 `STUDY_CLIENT_ID` 하나, 관리자는 `STUDY_OWNER_SUB` 한 명입니다(`src/main.ts`). 둘 중 하나라도 없으면 주소를 만들지 않습니다(404).

## 기술 스택

| 영역      | 사용                                         |
| --------- | -------------------------------------------- |
| 웹        | Koa 3, @koa/router 16, @koa/cors, ws(웹소켓) |
| 토큰 검증 | jose 6 (JWKS, RS256)                         |
| 저장      | MongoDB(처음 쓸 때 연결)                     |
| 이미지    | sharp (흐린 미리보기 생성)                   |
| 테스트    | Jest + supertest                             |
| 빌드      | Nx + esbuild (ESM 번들)                      |

## 구조

API가 몇 개뿐인 작은 서버라 의존성 주입 도구 없이 **계층만 나눕니다**. 바깥 계층이 안쪽을 부르고, 안쪽은 바깥을 모릅니다.

```
요청 → middleware(오류 처리 → CORS → 토큰 검증) → routes → handlers → services → repositories
```

| 위치                | 하는 일                                                                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/main.ts`       | 의존성 만들기 → `createApp` → 포트 열기 → 종료 신호 처리                                                                     |
| `src/app.ts`        | 앱 조립(Composition Root). 필요한 것(`AppDeps`)을 인자로 받는다                                                              |
| `src/routes/`       | 주소 ↔ 핸들러 연결만                                                                                                         |
| `src/handlers/`     | 요청에서 값을 꺼내 서비스를 부르고 응답에 담는다. 웹소켓은 `chatSocket.ts`                                                   |
| `src/services/`     | 토큰 검증 규칙, 이미지 목록(캐시), 공부 기록 규칙(형식·길이·개수), 채팅 규칙(`chatService`)·실시간 전달(`chatHub`)·횟수 제한 |
| `src/repositories/` | 공부 기록과 채팅을 MongoDB에 읽고 쓴다                                                                                       |
| `src/middleware/`   | 토큰 검증, 앱 확인, 오류 응답(한 곳)                                                                                         |
| `src/errors/`       | `ApiError(상태, 코드, 메시지)`                                                                                               |
| `src/configs/`      | 환경 변수, 종료 처리                                                                                                         |

테스트에서는 `createApp`에 가짜 이미지 서비스·토큰 검증기를 넣어 전체 흐름을 돌립니다.

## 토큰 검증

- 인증 서버의 **공개키**(`OAUTH_JWKS_URI`의 JWKS)로 검증합니다. **비밀키는 갖지 않으므로**, 이 서버가 털려도 토큰을 위조할 수 없습니다.
- 공개키는 jose가 받아서 캐시합니다. 모르는 `kid`(키 이름)가 오면 다시 받아 옵니다(키 교체 대응).
- **RS256만** 받습니다. 토큰 헤더의 `alg`를 믿지 않으므로 `none`이나 HS256으로 바꾼 위조 토큰은 거절됩니다.
- 발급자(`iss` = `OAUTH_ISSUER`)를 확인하고, **받을 서버(`aud`)가 `smpark-resource`인지** 확인합니다(RFC 9068). 어느 앱에 준 토큰인지는 `client_id` 항목에 있습니다. `exp`·`sub`도 반드시 있어야 합니다.
- 실패하면 `401`과 `WWW-Authenticate: Bearer ...`를 돌려줍니다(RFC 6750). 서명·발급자·받을 서버·만료 중 무엇이 틀렸는지는 밝히지 않습니다.
- 토큰 주인이 지금도 있는지는 확인하지 않습니다(사용자 정보는 인증 서버에만 있음). access 토큰은 수명이 짧아 탈퇴한 사용자의 토큰도 곧 만료됩니다.

## 오류 응답

모든 오류는 `{ "error": "...", "error_description": "..." }` 모양이고, `src/middleware/errorHandler.ts` 한 곳에서 만듭니다.

| 상황                                          | 상태            | error                                                              |
| --------------------------------------------- | --------------- | ------------------------------------------------------------------ |
| 토큰 없음·형식 틀림                           | 401             | `invalid_request`                                                  |
| 서명·발급자·받을 서버·만료 문제               | 401             | `invalid_token`                                                    |
| 다른 앱에 발급한 토큰으로 공부 기록 요청      | 403             | `insufficient_scope`                                               |
| 형식이 틀린 요청 / 너무 큰 요청 / JSON이 아님 | 400 / 413 / 415 | `invalid_request`                                                  |
| 등록하지 않은 주소에서 채팅 / 막힌 방문자     | 403             | `origin_not_allowed` / `blocked`                                   |
| 채팅 한도를 넘음                              | 429             | `too_many_requests`                                                |
| 예상 못 한 오류                               | 500             | `server_error` (내부 메시지는 응답에 넣지 않고 서버 로그에만 남김) |

CORS는 허용한 출처(`localhost:3000`, `smpark.dev`, `staging.smpark.dev`)에만 허용 헤더를 돌려줍니다. space가 `withCredentials`로 부르기 때문에 `credentials`를 켜 둡니다.

## 환경 변수

`NODE_ENV`에 따라 `apps/smpark-resource/.env.development` / `.env.staging` / `.env.production`을 읽습니다. 배포 환경에서는 GitHub Actions가 `resource.env`를 만들어 넘깁니다(`.github/workflows/deploy.yml`).

| 이름                        | 설명                                                                                                          | 예                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `NODE_ENV`                  | `development` / `staging` / `production`                                                                      | `development`                               |
| `APP_PORT`                  | 열 포트                                                                                                       | `5005`                                      |
| `OAUTH_JWKS_URI`            | 인증 서버의 공개키 주소. 배포에서는 Docker 내부 주소                                                          | `http://oauth:<포트>/.well-known/jwks.json` |
| `OAUTH_ISSUER`              | 토큰 발급자. 인증 서버의 `OAUTH_ISSUER`와 같은 값                                                             |                                             |
| `STUDY_MONGO_DATABASE_URI`  | 공부 기록을 둘 MongoDB 주소                                                                                   |                                             |
| `STUDY_MONGO_DATABASE_NAME` | 공부 기록을 둘 DB 이름                                                                                        |                                             |
| `STUDY_CLIENT_ID`           | 공부 기록을 쓸 수 있는 앱(space)의 `client_id`                                                                |                                             |
| `STUDY_SPACE_PUBLIC_KEY`    | space 증명서를 확인할 공개키(SPKI DER의 base64). 없으면 smpark 계정만 받음                                    |                                             |
| `STUDY_OWNER_SUB`           | 주인만 보는 면접 노트를 보고 채팅에 답할 계정(토큰의 `sub`). 없으면 노트는 아무에게도 보이지 않고 채팅은 꺼짐 |                                             |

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

| 파일                              | 확인하는 것                                                                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/tests/validateToken.test.ts` | 정상 토큰 통과, 헤더 없음, 다른 키로 서명, **알고리즘 바꿔치기(HS256 위조)**, 다른 발급자, 만료, **다른 서버용 `aud`**, `aud` 없음, Bearer 형식 아님 |
| `src/tests/app.test.ts`           | 이미지 목록, 토큰 없음 401, 없앤 `/auth/scope`는 404, 500에서 내부 메시지 숨김, CORS 허용·차단                                                       |
| `src/tests/imageService.test.ts`  | 이미지 파일만 변환, **처음 한 번만 만들고 다시 씀**(동시 요청 포함), 실패는 저장하지 않고 다시 시도                                                  |
| `src/tests/studyRecords.test.ts`  | 메모리 MongoDB로 저장·덮어쓰기·지우기, **남의 기록이 섞이지 않음**, 다른 앱의 토큰 403, 틀린 형식·큰 요청 거절, 설정이 없으면 404                    |
| `src/tests/chat.test.ts`          | 실제 포트와 메모리 MongoDB로 주고받기, 남의 방·다른 사이트 차단, 동시에 보낸 글의 순번, 다시 보내기, 놓친 글 받기, 한도, **연결된 채로 종료**        |

- 테스트용 "가짜 인증 서버"(키 생성 + JWKS 흉내)는 `src/tests/helpers/tokens.ts`에 있습니다.
- jose 6은 ESM 전용 패키지이고 MongoDB 드라이버도 안에서 `import()`를 씁니다. Jest가 이를 읽을 수 있게 `project.json`의 test에서 `--experimental-vm-modules`를 켭니다. 서버 실행은 원래 ESM이라 영향이 없습니다.

## 알려진 한계

| 항목           | 지금                                                        | 필요해지면                          |
| -------------- | ----------------------------------------------------------- | ----------------------------------- |
| 요청 횟수 제한 | 채팅에만 있음. 이미지는 응답이 캐시되어 부담이 작음         | 추가                                |
| 서버 대수      | 채팅의 실시간 전달과 횟수 제한이 메모리에 있어 한 대만 된다 | Redis로 옮김                        |
| 채팅 관리자    | 환경 변수의 한 명                                           | 인증 서버에 등록한 관리자 목록을 씀 |
