# smpark-space

> 배운 것을 잊지 않도록, 기초부터 다져 두는 공부 기록 서비스

[https://smpark.dev](https://smpark.dev)

## 무엇을 할 수 있나

- 되는 것: 분야 → 챕터 노트 → 단계별 질문(내 답 쓰기, 모범 답안 펼쳐 보기, AI 검증용 복사), 장 전체 그림과 빈칸 채우기, 직접 재 본 "원리 파고들기", 내 기록 모아 보기(`/my`), 로그인(smpark·구글·깃허브), 채팅으로 질문하기
- 화면: 어두운·밝은 테마 전환(선택은 브라우저에 저장), 오른쪽 목차, 용어를 누르면 풀이와 발음
- 브랜드: 세 줄 Inconsolata 대문자 로고(smpark-login 화면과 같음), 코랄색 이름표, Josefin 얇은 대문자 제목.
  읽는 페이지의 헤더에는 지구 → 화성 길 위의 로켓이 스크롤에 따라 움직여 읽은 정도를 보여 준다

## 공부하는 순서

분야(네트워크, 운영체제, JavaScript, 프론트엔드, 백엔드 …) → 챕터 → 질문 순서로 공부합니다.

1. 챕터 노트: 기초 개념 → 왜 필요한가 → 종류와 특성 → 트레이드오프
2. 단계별 질문(기초 → 실무 → 심화)에 직접 답 쓰기
3. 모범 답안과 핵심 키워드로 스스로 채점
4. AI로 검증할 수 있게 질문·키워드·내 답을 묶어 복사
5. 내 답과 빈칸 채우기 결과가 저절로 저장되고, 틀린 칸만 다시 풀 수 있음

| 데이터                                 | 저장 위치                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 노트, 질문, 모범 답안                  | 이 저장소 안 파일(MDX)                                                                           |
| 내 답, 빈칸 채우기 결과                | 로그인하면 리소스 서버 DB(사용자 번호 `sub` 기준), 로그인하지 않았으면 그 브라우저(localStorage) |
| 내 메모(본인에게만 보임)               | 리소스 서버 DB. 로그인했을 때만 쓸 수 있음                                                       |
| 내 프로젝트 면접 노트(주인에게만 보임) | 리소스 서버 DB. 이 저장소는 공개라 넣지 않음                                                     |
| 최근에 본 장과 읽던 곳                 | 그 브라우저(localStorage)                                                                        |
| 사용자 신원(이름, 이메일)              | 인증 서버(smpark-login)                                                                          |

### 기록이 저장되는 길

```
브라우저 → /api/study/records (space 서버) → /study/records (리소스 서버) → MongoDB
```

- access 토큰은 브라우저에 주지 않습니다. space 서버가 로그인 쿠키에서 꺼내 붙입니다(`src/shared/study-api/server`).
- 구글·깃허브로 로그인하면 인증 서버의 토큰이 없으므로, space가 `google:<번호>`처럼 적은 1분짜리 증명서에 서명해 붙입니다(`accountToken.ts`). 서명 키 `STUDY_SIGNING_KEY`가 없으면 브라우저에 저장합니다.
- 로그인한 방법마다 기록이 따로입니다. 구글로 쓴 기록은 smpark 계정에서 보이지 않습니다.
- 토큰이 만료됐으면 401을 받은 브라우저가 세션을 다시 읽어 갱신한 뒤 한 번 더 보냅니다.
- 리소스 서버 주소(`SMPARK_RESOURCE_BASE_URI`)가 없거나 그쪽 기능이 꺼져 있으면 브라우저에 저장합니다. 서버가 잠깐 멈춘 때는 넘어가지 않고 다시 시도하게 합니다(기록이 사라진 것처럼 보이지 않게).
- 면접 노트(`/my/project`, 장 아래쪽)도 같은 길로 읽습니다. 주인(`STUDY_OWNER_SUB`)이 아니면 리소스 서버가 내용을 보내지 않습니다. 주인은 그 화면에서 노트 파일(JSON)을 올려 바꿉니다.
- 로그인하기 전에 브라우저에 쓴 기록은 "내 계정으로 옮기기"를 눌러야 옮겨집니다.

### 채팅

```
브라우저 ⇄ 웹소켓 ⇄ 리소스 서버 → MongoDB
```

- 화면 구석의 채팅은 리소스 서버가 내려 주는 파일(`/smpChat/v1/chatService.js`)입니다. 다른 사이트가 쓰는 것과 같은 파일이고, 방문자에게는 묻는 창을, 채팅 관리자에게는 답하는 화면을 스스로 그립니다. `src/features/chat`이 불러오고, `src/widgets/site-chat`이 화면에 달며, `/my/chat`은 답하는 화면에 자리를 내줍니다.
- 채팅에 답하는 사람에게는 그 자리에 "받은 질문"과 답할 것의 수가 보입니다. 누르면 보던 페이지 위에 창이 열리고, 크게 보려면 "내 기록"에서 `/my/chat`으로 들어갑니다. 화면 테스트를 돌리려면 `yarn nx build smpark-chat`도 먼저 해야 합니다.
- 다른 기능과 달리 space 서버를 거치지 않고 브라우저가 리소스 서버와 바로 이어집니다. 그래서 `SMPARK_RESOURCE_BASE_URI`를 CSP에 더합니다.
- `SMPARK_RESOURCE_BASE_URI`와 `SPACE_SMPARK_CLIENT_ID`는 **빌드할 때** 화면에 들어갑니다. 둘 중 하나라도 없으면 단추가 보이지 않습니다.

### 보안 헤더(CSP)

`next.config.mjs`에서 모든 응답에 붙입니다. 바깥 스크립트, 바깥으로 보내는 요청, 다른 사이트의 iframe을 막습니다. 노트가 정적 페이지라 nonce를 쓰지 못해 인라인 스크립트는 허용합니다. nonce를 쓰려면 모든 페이지를 요청마다 새로 그려야 합니다.

## 콘텐츠 쓰는 법

노트와 질문은 DB가 아니라 이 폴더의 파일입니다. 빌드할 때 페이지로 미리 만들어집니다(SSG).

```
content/
├── index.ts                    # 분야 목록
├── glossary.ts                 # 용어 사전(쉬운 풀이 + 면접에서 말할 발음)
└── network/
    ├── index.ts                # 분야 정보 + 챕터 목록
    └── 01-web-request/
        ├── note.mdx            # 노트 본문(마크다운 + React 컴포넌트)
        ├── deep.mdx            # 원리 파고들기(선택). 직접 재고 돌려 본 결과
        ├── picture.tsx         # 비유 절에 넣는 그림(선택)
        ├── whole.tsx           # 장 전체 그림. "빈칸 채우기"도 이것으로 만든다
        └── chapter.ts          # 챕터 정보 + 질문(단계, 모범 답안, 핵심 키워드, 꼬리 질문, 근거)
```

챕터를 추가하려면:

1. `content/<분야>/<번호-이름>/`을 만든다(`01-web-request`를 복사해서 시작).
2. `content/<분야>/index.ts`의 `chapters`에 한 줄 추가한다.
3. `yarn jest -c apps/smpark-space/jest.config.js`로 검사한다.

| 누가 잡나        | 무엇을                                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| TypeScript(빌드) | 질문에 필요한 칸이 빠졌는지 (`src/entities/study/model/types.ts`)                                                           |
| 콘텐츠 테스트    | 폴더를 만들고 등록을 빠뜨렸는지, id가 겹치는지, 꼬리 질문이 없는 질문을 가리키는지, 노트의 `<Term id>`가 용어 사전에 있는지 |

질문은 다른 곳에서 베끼지 않고 직접 쓰고, 근거 문서(MDN, RFC 등) 링크를 단다.

### 노트 쓰는 원칙: 기초 지식이 없어도 읽히게

- 맨 앞에 비유와 흐름 그림을 두고, 각 단계는 **한 줄로 → 왜 필요할까요? → 어떻게 할까요?** 순서로 쓴다.
- 처음 나오는 용어는 `<Term id="...">`로 감싸고 풀이는 `content/glossary.ts`에 한 번만 적는다.
- 처음 읽을 때 몰라도 되는 내용은 `<Deep title="...">`로 접어 둔다.
- 챕터마다 중요도(`importance`: core 필수 / frequent 자주 나옴 / good 알아 두면 좋음)를 단다. 목록과 챕터 위쪽에 표시된다.
- "원리 파고들기"(`deep.mdx`)를 쓰는 법은 [`content/README.md`](content/README.md)에 있다.
- 노트는 누구나 읽는 글이다. 특정 프로젝트 이야기 대신 "실무에서는"에 일반적인 사례를 쓴다.

노트 본문(MDX)에서 import 없이 쓸 수 있는 컴포넌트(`mdx-components.tsx`에 등록):

| 컴포넌트                             | 쓰임                         |
| ------------------------------------ | ---------------------------- |
| `<Flow steps={[...]} label="..." />` | 단계 흐름 그림               |
| `<OneLine>...</OneLine>`             | "한 줄로" 요약 상자          |
| `<Term id="resolver">리졸버</Term>`  | 누르면 풀이·발음이 뜨는 용어 |
| `<Deep title="...">...</Deep>`       | 접어 둔 심화 내용            |

## 구조 (Feature-Sliced Design)

```
app/                 # Next.js 라우트(얇은 진입점만 둔다)
content/             # 공부 콘텐츠(노트·질문)와 그것을 읽는 함수(queries.ts, 서버에서만)
mdx-components.tsx   # 노트 본문(MDX) 태그별 스타일
src/
├── app/             # 레이아웃, 프로바이더, 전역 스타일
├── pages/           # 페이지 컴포넌트 (home, login, topics, topic, chapter, my, my-chat, my-project, error, not-found)
├── widgets/         # 여러 기능을 묶은 UI 블록 (site-header, reading-layout, site-chat)
├── features/        # 기능 단위 (auth, theme-toggle, picture-quiz: 빈칸 채우기, answer-question, write-memo, move-records, reading-history, project-notes: 면접 노트, chat: 채팅 붙이기, star-slider)
├── entities/        # 도메인 데이터 (study: 분야·챕터·질문의 모양, glossary: 용어 팝업, record: 공부 기록)
└── shared/          # 공용 UI(노트용 Flow·OneLine·Deep 포함), 테마, 폰트
proxy.ts             # 로그인한 사람이 /login을 열면 홈으로 (Next 16의 middleware)
e2e/                 # 실제 브라우저로 눌러 보는 화면 테스트
pages/pages.md       # src/pages를 Next 페이지 라우터로 오인하지 않게 하는 빈 폴더
```

### 지키는 규칙

어기면 PR 검사에서 실패한다.

- **위층만 아래층을 불러온다**: `app → pages → widgets → content → features → entities → shared`. 기능·데이터·페이지는 같은 층의 다른 조각도 부르지 않는다. (`eslint.config.mjs`)
- **서버에서만 쓰는 파일은 `import 'server-only'`를 적는다**: 모든 장의 데이터(`content/queries.ts`), 용어 사전, 로그인 설정, 서명 코드. 브라우저 코드가 부르면 빌드가 실패한다.
- **새로 쓴 글자는 글꼴에 넣는다**: 본문 글꼴은 사이트에서 쓰는 글자만 담았다. 검사에서 빠진 글자가 나오면 `node apps/smpark-space/scripts/fonts.mjs`로 다시 만든다.
- **페이지마다 처음 받는 자바스크립트는 압축 기준 250KB까지**: 넘으면 무엇이 새로 들어갔는지 먼저 본다. (`scripts/check-js-size.mjs`)

패키지는 저장소 루트의 `package.json`에서 관리한다. 이 폴더의 `package.json`은 Vercel이 Next.js 앱임을 알아보는 데 쓴다.

## 기술

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- MDX(@next/mdx, 공식) + remark-gfm(표 문법) + rehype-slug(제목에 id, 목차용)
- Tailwind CSS(색은 CSS 변수로 두고 `<html data-theme>`로 다크·라이트 전환), TanStack Query
- NextAuth 4 + smpark-login(OAuth 2.0, PKCE)
- 배경: Canvas API + `requestAnimationFrame`(백그라운드 탭에서는 브라우저가 멈춰 CPU를 쓰지 않음). 밝은 테마에서는 그리지 않음

## 환경 변수

로컬은 Next.js가 읽는 `.env` 파일, 배포는 Vercel의 환경 변수에 넣는다. 값은 저장소에 올리지 않는다.

| 이름                                                   | 설명                                                                             |
| ------------------------------------------------------ | -------------------------------------------------------------------------------- |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET`                      | 이 사이트의 주소, 로그인 쿠키를 암호화할 비밀값                                  |
| `SMPARK_OAUTH_BASE_URI`                                | 인증 서버 주소                                                                   |
| `SMPARK_CLIENT_REDIRECT_URI`                           | 인증 서버에 등록한 콜백 주소                                                     |
| `SPACE_SMPARK_CLIENT_ID`, `SPACE_SMPARK_CLIENT_SECRET` | 인증 서버에 등록한 앱. 번호는 채팅의 사이트 번호로도 쓴다                        |
| `SPACE_GOOGLE_CLIENT_ID`, `SPACE_GOOGLE_CLIENT_SECRET` | 구글 로그인                                                                      |
| `SPACE_GITHUB_CLIENT_ID`, `SPACE_GITHUB_CLIENT_SECRET` | 깃허브 로그인                                                                    |
| `SMPARK_RESOURCE_BASE_URI`                             | 리소스 서버 주소. 없으면 기록을 브라우저에 두고 채팅을 끈다                      |
| `STUDY_SIGNING_KEY`                                    | 구글·깃허브 로그인의 증명서에 서명할 비밀키([만드는 법](../../deploy/README.md)) |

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

화면 테스트는 빌드한 뒤에 돌린다. 처음 한 번은 `yarn playwright install chromium`이 필요하다.

```bash
yarn playwright test -c apps/smpark-space/playwright.config.ts
```

## 관련 문서

- [OAuth 서버(smpark-login)](../smpark-oauth2.0/README.md)
- [리소스 서버](../smpark-resource/README.md)
