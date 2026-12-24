# 백엔드 배포

OAuth 서버(`smpark-oauth2.0`)와 리소스 서버(`smpark-resource`)를 AWS Lightsail 서버 한 대에 Docker Compose로 올린다.
웹사이트(`smpark-space`)는 Vercel이 배포하므로 여기서 다루지 않는다.

## 흐름

```
develop에 push → staging.yml ─┐
main에 push    → production.yml ─┴→ deploy.yml
    1. verify : lint, test
    2. deploy : build → Docker 이미지 push(태그: <환경>-<커밋 7자리>)
                → SSH로 서버 접속 → 설정 파일 전송 → docker compose pull / up -d
                → OAuth 서버 응답 확인(실패하면 로그 출력 후 실패 처리)
```

## 서버 구조

```
~/smpark/
├── staging/       # docker compose 프로젝트 이름: smpark-staging
│   ├── docker-compose.yml   (이 폴더의 파일을 그대로 복사)
│   ├── .env                 (이미지 태그, 포트)
│   ├── oauth.env            (OAuth 서버 설정)
│   └── resource.env         (리소스 서버 설정)
└── production/    # docker compose 프로젝트 이름: smpark-production
```

- 컨테이너 포트는 `127.0.0.1`에만 열린다. 외부 요청은 Cloudflare Tunnel(`cloudflared` 서비스)이 받아서 아래 포트로 넘긴다.

| 주소                      | 서버 내부 포트           |
| ------------------------- | ------------------------ |
| `auth.smpark.dev`         | 4000 (production OAuth)  |
| `api.smpark.dev`          | 5000 (production 리소스) |
| `staging-auth.smpark.dev` | 4001 (staging OAuth)     |
| `staging-api.smpark.dev`  | 5001 (staging 리소스)    |

- Redis는 환경마다 따로 뜨고 외부에 포트를 열지 않는다.
- staging과 운영을 함께 배포해도 서버에서는 하나씩 차례로 한다(`~/smpark/.deploy.lock`). 두 배포가 같은 서버의 이미지를 정리하기 때문이다.

## 필요한 GitHub 설정

**Environments(`staging`, `production`) Secrets**

- DB: `MONGO_DATABASE_URI`, `MONGO_DATABASE_NAME`, `MONGO_DATABASE_SESSION_COLLECTION`, `MONGO_DATABASE_SESSION_KEY`
- 토큰: `OAUTH_ACCESS_PRIVATE_KEY`, `OAUTH_REFRESH_SECRET_KEY`, `LOGIN_ACCESS_SECRET_KEY`, `LOGIN_REFRESH_SECRET_KEY` (로그인 키는 OAuth 키와 다른 값)
  - `OAUTH_ACCESS_PRIVATE_KEY`: access 토큰 서명용 RSA 개인키(2048비트 이상). PEM을 base64로 한 줄로 만들어 넣는다. 환경마다 다른 키를 쓴다.
  - 리소스 서버는 토큰 비밀키를 받지 않는다. 공개키를 OAuth 서버의 `/.well-known/jwks.json`에서 Docker 내부 주소로 받아 온다.
- 공부 기록 DB(선택): `STUDY_MONGO_DATABASE_URI`, `STUDY_MONGO_DATABASE_NAME`. 없으면 위 DB의 `study_records` 컬렉션을 쓴다.

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out oauth-access.pem
base64 -i oauth-access.pem | tr -d '\n' | pbcopy   # 맥: 화면에 띄우지 않고 클립보드로 복사
rm oauth-access.pem                                 # Secret에 넣은 뒤 파일은 지운다
```

- 메일: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- Docker Hub: `DOCKER_USERNAME`, `DOCKER_TOKEN`
- 서버 접속: `SSH_HOST`, `SSH_USERNAME`, `SSH_PRIVATE_KEY`(배포 전용 키), `SSH_KNOWN_HOSTS`

**Repository Secrets**: `LOGIN_COOKIE_EXPIRES_IN`, `OAUTH_ACCESS_TOKEN_EXPIRES_IN`, `OAUTH_REFRESH_TOKEN_EXPIRES_IN`, `OAUTH_CODE_EXPIRES_IN`, `MAIL_FROM`(선택. 메일에 보일 이름과 주소. 공개 저장소의 배포 기록에 주소가 찍히지 않게 Variables에 넣지 않는다)

**Repository Variables**: `OAUTH_ISSUER`, `OAUTH_APP_PORT`, `RESOURCE_APP_PORT`, `STUDY_CLIENT_ID`(space의 client_id. 없으면 공부 기록 기능이 꺼진다), `STUDY_SPACE_PUBLIC_KEY`(space 증명서의 공개키. 없으면 구글·깃허브 로그인의 기록은 브라우저에만 둔다), `STUDY_OWNER_SUB`(주인만 보는 면접 노트를 보고 채팅에 답할 사람의 smpark 로그인 아이디. 없으면 채팅이 꺼진다)와 각각의 `STAGING_` 버전

## 자주 쓰는 명령 (서버에서)

```bash
# 상태 확인
cd ~/smpark/production && docker compose -p smpark-production ps

# 로그 보기
docker compose -p smpark-production logs --tail 100 oauth

# 이전 버전으로 되돌리기: .env의 IMAGE_TAG를 이전 태그로 바꾼 뒤
docker compose -p smpark-production up -d
```

## 컨테이너의 권한

앱은 관리자(root)가 아니라 일반 사용자 `node`로 돌고, 리눅스 권한(capabilities)도 모두 뺀다. 쓸 수 있는 곳은 로그 볼륨뿐이다. `oauth-log-owner`는 예전에 root로 만든 로그의 주인을 바꾸고 바로 끝나는 컨테이너라, `ps -a`에서 `Exited (0)`이면 정상이다.

## 서버 초기 설정 (새 서버를 만들 때 한 번)

1. Ubuntu 24.04 LTS, 시스템 업데이트: `sudo apt-get update && sudo apt-get upgrade -y`
2. Docker 설치: `curl -fsSL https://get.docker.com | sudo sh` 후 `sudo usermod -aG docker ubuntu`
3. 스왑 2GB, `vm.swappiness=10`
4. Docker 로그 크기 제한: `/etc/docker/daemon.json`에 `{"log-driver":"json-file","log-opts":{"max-size":"10m","max-file":"3"}}`
5. Cloudflare Tunnel: `cloudflared` 설치 후 서비스로 등록(토큰은 Cloudflare 대시보드에서 발급)
6. 배포 전용 SSH 키의 공개 키를 `~/.ssh/authorized_keys`에 등록

### 구글·깃허브 로그인의 기록 저장 켜기

space가 증명서에 서명할 열쇠 한 쌍을 만든다. staging과 운영은 서로 다른 쌍을 쓴다.

```bash
node -e "const{privateKey:a,publicKey:b}=require('crypto').generateKeyPairSync('ed25519');console.log('STUDY_SIGNING_KEY\n'+a.export({type:'pkcs8',format:'der'}).toString('base64')+'\n\nSTUDY_SPACE_PUBLIC_KEY\n'+b.export({type:'spki',format:'der'}).toString('base64'))"
```

1. `STUDY_SPACE_PUBLIC_KEY`(공개키)를 GitHub Variables에 넣고(staging은 `STAGING_` 붙임) 백엔드를 다시 배포한다.
2. `STUDY_SIGNING_KEY`(비밀)를 Vercel 환경 변수에만 넣고 space를 다시 배포한다. 순서를 바꾸면 그사이 구글·깃허브 로그인은 기록을 불러오지 못한다.
