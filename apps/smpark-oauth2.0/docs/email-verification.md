# 이메일 인증

가입한 사용자는 메일로 받은 링크를 눌러야 로그인할 수 있다.

## 흐름

1. `POST /register` → 사용자 저장(`emailVerified: false`) → 인증 링크 메일 발송
2. 인증 전 `POST /login` → `403 이메일 인증이 필요합니다`
   (비밀번호가 맞을 때만 알려 준다. 틀리면 기존과 같이 401)
3. 메일의 `GET /verify-email?token=...` → 인증 완료 화면
4. 링크가 만료됐거나 못 받았으면 `POST /verify-email/resend { email }`
   - 가입 여부와 상관없이 같은 응답을 준다(계정 열거 방지)
   - 다시 보내면 이전 링크는 무효가 된다

## 토큰

- 32바이트 무작위 값. DB(`email_verifications`)에는 SHA-256 해시만 저장한다.
- 24시간 유효. 한 번 쓰면 지워진다(`findOneAndDelete`).
- 만료된 문서는 TTL 인덱스(`expiresAt`)로 MongoDB가 자동 삭제한다.

## 인증하지 않은 가입

일주일 동안 인증하지 않은 계정은 지워진다(`users_unverified_ttl` 인덱스). 이메일은 한 계정만 쓸 수 있어서, 그대로 두면 남의 이메일로 먼저 가입한 사람이 주인의 가입을 계속 막는다.
인증 전에는 로그인할 수 없으므로 함께 지울 데이터는 없다. 이 기능 전에 가입하고 인증하지 않은 계정에는 기한이 없어 그대로 남는다.

## 기존 사용자

`emailVerified` 필드가 없는 사용자(이 기능 전에 가입)는 인증된 것으로 본다.
따로 데이터 변경(마이그레이션)은 필요 없다.

## SMTP 설정 (Resend)

환경 변수(`.env.*`, 운영은 GitHub Secrets → 배포 시 .env로 기록):

| 변수        | 값                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `SMTP_HOST` | `smtp.resend.com`                                                                              |
| `SMTP_PORT` | `465` (TLS)                                                                                    |
| `SMTP_USER` | `resend`                                                                                       |
| `SMTP_PASS` | Resend의 API 키(보내기 권한만 준다)                                                            |
| `MAIL_FROM` | 받는 사람에게 보일 이름과 주소(`이름 <주소>`). 주소의 도메인은 Resend에서 인증한 것이어야 한다 |

설정이 없을 때:

- 개발(`NODE_ENV=development`): 메일을 보내지 않고 인증 링크를 서버 로그에 남긴다.
- 운영(`production`): 발송 시 500 에러(서버 로그에 원인 기록). 가입은 저장되므로 설정 후 재발송하면 된다.

## 테스트

`tests/helpers/InMemoryMailService.ts`가 실제 발송 대신 보낸 메일을 모아 두고,
테스트는 거기서 링크를 꺼내 클릭한다. (`tests/integration/email-verification.test.ts`)
