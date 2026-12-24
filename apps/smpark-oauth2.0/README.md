# 🔐 OAuth 2.0 서버

> RFC 6749의 인가 코드(Authorization Code) 흐름을 직접 구현한 인증 서버

[![Live Demo](https://img.shields.io/badge/Live_Demo-auth.smpark.dev-red?style=for-the-badge)](https://auth.smpark.dev)
[![RFC 6749](https://img.shields.io/badge/Spec-RFC_6749-red?style=flat-square)](https://datatracker.ietf.org/doc/html/rfc6749)

**Tech Stack:** `Node.js` `Express 5` `TypeScript` `MongoDB` `Redis` `JWT` `inversify` `Jest`

## 한눈에 보기

- **무엇을**: 다른 서비스가 "smpark 계정으로 로그인"을 붙일 수 있게 해 주는 서버 (Google 로그인과 같은 역할)
- **실제 사용**: 공부 사이트([smpark.dev](https://smpark.dev))의 로그인과 [채팅](../../libs/smpark-chat/README.md)의 관리자 확인이 이 서버를 쓴다
- **구조**: 클린 아키텍처(domain → application → infrastructure / interface-adapters)
- **검증**: 실제 HTTP 요청을 보내는 통합 테스트와 단위 테스트
- **만든 과정**: 직접 설계·구현한 서버를 Claude Code와 함께 개선했다 → [프로젝트 이력](../../docs/project-history.md)

## 왜 직접 만들었나

> 프론트엔드 개발자가 보안을 제대로 이해하려면 서버까지 구현해 봐야 한다

- 앱과 서버 양쪽에서 무엇을 지켜야 하는지 알고 싶었다.
- 토큰 저장, CORS, CSP처럼 실무에서 만나는 문제를 직접 겪고 풀어 보았다.
- 클린 아키텍처와 DDD를 실제 서비스에 적용해 보았다.

## 동작 흐름

```
1. 앱(웹사이트)     → GET  /oauth/authorize   사용자를 로그인·동의 화면으로 보냄 (PKCE 해시 포함)
2. 사용자           → 로그인 → 동의(아이디·이메일·이름 중 공유할 범위 선택)
3. OAuth 서버       → 앱의 redirect_uri로 code 전달 (state 포함)
4. 앱 서버          → POST /oauth/token       code와 PKCE 원래 값을 access·refresh 토큰으로 교환
5. 앱 서버          → GET  /oauth/userinfo     토큰으로 사용자 정보 조회(동의한 항목만)
6. 앱              → 리소스 서버 API 호출(Authorization: Bearer <access 토큰>)
```

| 엔드포인트                           | 하는 일                                       |
| ------------------------------------ | --------------------------------------------- |
| `GET /oauth/authorize`               | 요청 검증 → 로그인 상태면 동의 화면           |
| `POST /oauth/authorize`              | 동의 화면 안의 로그인                         |
| `POST /oauth/consent`                | 동의 저장 → code 발급 → redirect_uri로 이동   |
| `POST /oauth/token`                  | code 또는 refresh 토큰으로 토큰 발급          |
| `POST /oauth/revoke`                 | refresh 토큰 폐기(RFC 7009)                   |
| `GET /oauth/userinfo`                | access 토큰 주인의 정보(동의한 항목만)        |
| `GET /.well-known/jwks.json`         | access 토큰 검증용 공개키(JWKS)               |
| `GET, PUT /oauth/register`           | 앱 등록 화면·저장                             |
| `PATCH /oauth/credential`            | client_id, client_secret 발급                 |
| `GET /oauth/chat/sites/:clientId`    | 채팅을 쓰는 사이트인지와 그 주소(없으면 404)  |
| `GET /oauth/chat/manager`            | access 토큰의 주인이 채팅에 답하는 사람인지   |
| `GET /oauth/chat/login`              | 채팅 관리자가 로그인하고 자기 사이트로 돌아감 |
| `/register` `/login` `/verify-email` | 가입, 로그인, 이메일 인증                     |

API 문서: [Swagger UI](https://auth.smpark.dev/api-docs/)

## 주요 설계

### 1. 토큰을 용도별로 나눠 저장

| 토큰                   | 쓰는 곳                     | 서명         | 저장                                                  |
| ---------------------- | --------------------------- | ------------ | ----------------------------------------------------- |
| **로그인 토큰**        | 이 서버의 화면(로그인 유지) | 비밀키       | access: `smpark-auth` 쿠키(httpOnly) / refresh: Redis |
| **OAuth access 토큰**  | 외부 앱의 API 호출          | RS256 개인키 | 저장하지 않음                                         |
| **OAuth refresh 토큰** | access 토큰 다시 받기       | 비밀키       | MongoDB에 해시만                                      |

- **access 토큰은 공개키로 검증한다.** 리소스 서버는 `/.well-known/jwks.json`의 공개키만 쓰므로, 그쪽이 털려도 토큰을 위조할 수 없다.
- **용도를 `aud` 값으로 구분한다.** 외부 앱용 토큰을 로그인 쿠키로 쓸 수 없다.
- **refresh 토큰은 쓸 때마다 새것으로 바뀐다(회전).** 이미 쓴 토큰이 10초 넘게 지나 다시 오면 훔친 것으로 보고, 같은 로그인에서 나온 토큰을 모두 폐기한다. 10초의 여유는 동시에 보낸 요청을 도둑으로 오해하지 않으려는 것이다.
- **refresh 토큰은 발급받은 앱만 쓸 수 있다**(RFC 6749 6절).

### 2. 보안

- **PKCE 필수(S256)**: 로그인을 시작한 앱만 아는 값이 있어야 code를 토큰으로 바꿔 준다. code를 가로채도 쓸 수 없다.
- **code는 한 번만**: 찾기와 지우기를 한 번에 해서, 같은 code를 두 요청이 동시에 쓸 수 없다.
  ```ts
  const result = await this.collection.findOneAndDelete({ code, client_id });
  ```
- **동적 CSP**: 등록된 앱 주소만 폼 전송·스크립트를 허용하고, 다른 사이트의 iframe에는 뜨지 않게 한다.
- **state**: 요청 위조(CSRF)를 막도록 앱이 보낸 state를 그대로 돌려준다.
- **비밀번호와 client_secret**: 비밀번호는 argon2로, client_secret은 SHA-256 해시로 저장한다. client_secret은 발급한 화면에서 한 번만 보인다.
- **로그인 잠금**: 5번 틀리면 15분 동안 막는다.
- **계정 열거 방지**: 아이디가 없을 때와 비밀번호가 틀릴 때 같은 응답을 준다.
- **요청 수 제한**: IP마다 1분에 50회.
- **이메일 인증**: 가입 후 인증해야 로그인할 수 있고, 일주일 안에 인증하지 않은 가입은 지운다 → [문서](docs/email-verification.md)

### 3. 클린 아키텍처

```
src/
├── domain/              엔티티, 값 객체, 저장소 인터페이스, DomainError (바깥을 모름)
├── application/         유스케이스: 흐름을 조립
├── infrastructure/      MongoDB, Redis, JWT, 메일 등 실제 구현
└── interface-adapters/  컨트롤러, DTO, 라우트 (HTTP)
```

- 의존 방향은 안쪽으로만: 도메인은 HTTP 상태 코드도 모른다. "중복", "인증 실패" 같은 **종류**만 던지고, 숫자(409, 401)는 에러 처리기가 정한다.
- DI는 inversify. 테스트에서는 MongoDB·Redis·메일을 메모리 구현으로 바꿔 끼운다.

### 4. 채팅 메일 알림

채팅 서버(`smpark-resource`)에 1분마다 물어, 3분 넘게 아무도 보지 않은 질문이 있으면 채팅 관리자에게 메일을 보낸다. 한 사이트에 10분에 한 번까지만 보내고, 같은 대화는 관리자가 볼 때까지 다시 알리지 않는다.

- `CHAT_SERVER_URL`(채팅 서버의 주소)이 없으면 끈다. 배포할 때는 Docker 내부 주소를 넣는다.
- access 토큰을 서명하는 개인키로 자기를 증명한다. 채팅 서버는 이미 아는 공개키로 확인한다.
- **메일이 나간 뒤에** 알렸다고 적는다. 그사이 서버가 꺼지면 한 번 더 갈 수 있지만, 알림이 사라지지는 않는다.
- 같은 때에 **로그인한 방문자**가 3분 넘게 보지 않은 답도 물어, 확인된 이메일로 답이 왔다고 알린다. 방문자가 직접 적은 주소는 받지 않는다. 남의 주소로 메일을 보내게 할 수 있기 때문이다.
- 서버가 한 대라는 것을 전제로 한다. 여러 대면 같은 메일이 겹치므로 한 대만 보내게 정해야 한다.

## 연동 예시

```js
// 0. PKCE(필수): 로그인마다 code_verifier를 새로 만들고, 해시(S256)만 인가 요청에 보낸다
//    (NextAuth를 쓰면 provider에 checks: ['pkce', 'state']만 넣으면 자동으로 처리된다)
const base64url = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const codeVerifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
const codeChallenge = base64url(
  new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier))),
);

// 1. 로그인 화면으로 보내기
location.href =
  'https://auth.smpark.dev/oauth/authorize?' +
  new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope: 'id email name',
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  });

// 2. (앱 서버) code를 토큰으로 교환 - 앱 인증은 Basic 헤더로
const res = await fetch('https://auth.smpark.dev/oauth/token', {
  method: 'POST',
  headers: {
    Authorization: `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    grant_type: 'authorization_code',
    code,
    redirect_uri: REDIRECT_URI,
    code_verifier: codeVerifier, // 0단계에서 만든 값
  }),
});

// 3. 사용자 정보 조회(동의한 항목만, sub는 항상)
await fetch('https://auth.smpark.dev/oauth/userinfo', {
  headers: { Authorization: `Bearer ${accessToken}` },
});
```

## 로컬 실행

```bash
# MongoDB, Redis (Docker)
docker run -d -p 27017:27017 mongo:7 && docker run -d -p 6379:6379 redis:7

# apps/smpark-oauth2.0/.env.development 작성 후 (필요한 값은 deploy/README.md의 "필요한 GitHub 설정" 참고)
yarn nx dev smpark-oauth2.0

# 테스트
yarn nx test smpark-oauth2.0
```

## 배운 점

- **표준은 읽는 것보다 확인하는 게 어렵다.** code 재사용이나 refresh 토큰의 앱 확인 같은 세부 규칙은 테스트로 확인해야 지켜지는지 알 수 있었다.
- **보안은 한 겹으로 끝나지 않는다.** CSP, state, 요청 제한, 토큰 용도 구분이 각각 다른 공격을 막는다.
- **구조는 모양보다 규칙.** 폴더를 나누는 것보다 "안쪽은 바깥을 모른다"는 의존 방향을 지키는 게 핵심이었다.

## 링크

- 🔐 [Live Demo](https://auth.smpark.dev) · 📖 [API 문서](https://auth.smpark.dev/api-docs/)
- 🗂️ [프로젝트 이력](../../docs/project-history.md) · 🚀 [배포 구성](../../deploy/README.md)
- 📚 [공부 사이트 기술 문서](../smpark-space/README.md) · 🗄️ [리소스 서버 기술 문서](../smpark-resource/README.md)
