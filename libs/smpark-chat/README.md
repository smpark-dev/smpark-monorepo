# smpchat

사이트를 찾은 여러 사람이 주인 한 명에게 묻는 1:N 상담 채팅입니다. 방문자끼리는 서로 보이지 않습니다. 2021년에 순수 JavaScript로 만든 [smpchat](https://github.com/smpark-dev/smpchat-library)을 TypeScript로 고쳐 쓴 것입니다.

묻는 창과 답하는 화면을 모두 라이브러리 없이 만들어, 리소스 서버(`apps/smpark-resource`)가 내려 줍니다. 사이트가 React인지 아닌지는 상관없습니다.

- **`chatService.js`**: 어느 사이트든 `<script>` 한 줄로 부릅니다. 방문자에게 묻는 창을 답니다.
- **`chatManager.js`**: 답하는 화면입니다. 답하는 사람으로 확인됐을 때만 `chatService.js`가 이어서 부릅니다. 방문자는 받지 않습니다.

## 붙이는 법

```html
<script
  async
  src="https://api.example.com/smpChat/v1/chatService.js"
  data-client-id="내 사이트 번호"
  data-title="가게 이름"
  data-subtitle="보통 하루 안에 답해요"
  data-greeting="무엇이 궁금하세요?"
  data-starters="배송 문의|반품 문의"
></script>
```

채팅 서버의 주소는 따로 적지 않습니다. 파일을 내려 준 서버를 씁니다. 사이트 번호와 주소(Origin)는 smpark 인증 서버에 앱으로 등록합니다(아래 "답하는 화면").

| 속성                                | 뜻                                          | 기본값               |
| ----------------------------------- | ------------------------------------------- | -------------------- |
| `data-client-id`                    | 사이트 번호(공개되어도 되는 값)             | 꼭 필요              |
| `data-title`, `data-subtitle`       | 창 위의 이름과 그 아래 한 줄                | `문의하기`, 없음     |
| `data-greeting`, `data-description` | 첫 화면의 인사와 설명                       | `무엇이 궁금하세요?` |
| `data-avatar`, `data-picture`       | 프로필 그림, 첫 화면의 그림 주소            | 없음                 |
| `data-starters`                     | 누르면 입력 칸에 들어가는 문구. `\|`로 나눔 | 없음                 |
| `data-label`                        | 단추의 글자                                 | `질문하기`           |
| `data-side`, `data-offset`          | `right`·`left`, 화면 끝에서 떨어진 거리(px) | `right`, `24`        |
| `data-dom-id`                       | 채팅을 넣을 요소의 id                       | 문서의 끝            |

화면을 옮겨도 새로고침하지 않는 사이트(React 등)는 `data-client-id`를 빼고 직접 만듭니다.

```js
const chat = new window.smpChat.setting.chatService('내 사이트 번호', { title: '가게 이름' });
chat.init(); // 단다. init('요소의 id')도 된다
chat.setContent({ starters: ['이 상품이 궁금해요'] }); // 글과 그림을 바꾼다
chat.setPosition({ side: 'left', offset: 40 }); // 자리를 옮긴다
chat.setManager({ roomId: '방의 id' }); // 답하는 화면을 바꾼다(아래)
chat.logout(); // 연결을 끊고 뗀다. 나눈 대화는 남아 있다
```

색과 모양은 CSS 변수로 바꿉니다. 정하지 않으면 사이트의 `color-scheme`에 맞춰 밝거나 어둡게 보입니다.

```css
:root {
  --smpchat-color: #1f6fb0;
  --smpchat-radius: 18px;
  --smpchat-z-index: 40;
}
```

그 밖에 `-on-color`, `-surface`, `-surface-2`, `-text`, `-muted`, `-border`, `-link`, `-accent`, `-on-accent`, `-font`, `-message-font`가 있습니다.

CSP를 쓰는 사이트는 `script-src`에 `https://api.example.com`을, `connect-src`에 `https://api.example.com wss://api.example.com`을 더합니다. `style-src`는 건드리지 않아도 됩니다.

## 원본에서 이어 온 것과 바꾼 것

| 원본                                                                                        | 지금                                                                                                    |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `window.smpChat.setting.chatService`, `init`, `setPosition`, `logout`                       | 그대로. 비밀 키(`apiKey`)와 socket.io는 넘기지 않는다                                                   |
| `drawClientHTML`, `toggleChatView`, `changeDialogAreaHeight`                                | 그대로 이어 `drawChatHTML.ts`에. 디자인은 새로 하고 Shadow DOM에 그린다                                 |
| `type === 'manager' ? drawManagerHTML() : drawClientHTML()`                                 | 그대로 하나를 고른다. 다만 브라우저가 적은 아이디가 아니라 토큰으로 확인하고, 답하는 화면은 그때 받는다 |
| `drawManagerHTML`, `drawPreview`, `joinRoom`, `leaveRoom`, `effectSelect`                   | 그대로 이어 `manager/`에. 목록의 이벤트 위임도 이었다                                                   |
| `contentsHTML`의 `drawDialog`, `drawSystemMessage` 등                                       | 그대로 이어 `contentsHTML.ts`에. 비슷한 함수 여섯 개를 셋으로 합쳐 두 화면이 함께 쓴다                  |
| `SocketReceive`의 `start`, `connect`, `message`, `prevDialog`, `observe`, `error`           | 그대로 이어 `SocketReceive.ts`와 `DialogView.ts`에. 화면의 글자를 다시 읽지 않고 상태를 쓴다            |
| `messageSend`, `ctrlCursorPosition`, `drawAlarm.icon`, `resize`, `scrollBottom`, `argCheck` | 이름과 하는 일을 이었다                                                                                 |
| CSS 이름 `smpChat__section`, `smpChat__dialog__…`, `smp_active`                             | 그대로                                                                                                  |
| `severConn`, `socketConn`, `socketSend`                                                     | `core/`로 새로 썼다. 토큰, 놓친 글 받기, 다시 보내기가 들어갔다                                         |
| 서버 켜고 끄기, 색 바꾸기, 알림 소리, "깃허브"라고 치면 나오는 링크                         | 뺐다. 색은 CSS 변수로 바꾼다                                                                            |
| 사진 보내기                                                                                 | 아직 없다                                                                                               |

## 구조

```
build.mjs         # widget과 manager를 저마다 파일 하나로 묶는다(dist/libs/smpark-chat)
src/
├── core/         # 화면을 모르는 핵심: 연결, 다시 연결, 놓친 글, 차례대로 보내기, 방 토큰
├── ui/           # 두 화면이 함께 쓰는 것: 대화 그리기(DialogView, contentsHTML), 입력(messageSend), 색
├── widget/       # chatService.js. 사이트가 쓰는 창구(ChatService)와 묻는 창
└── manager/      # chatManager.js. 답하는 화면(ChatManager, drawManagerHTML, drawPreview)
```

`widget`과 `manager`는 `ui`와 `core`를 쓰고, `core`는 화면을 모릅니다. `widget`은 `manager`의 타입만 알고, 코드는 실행 중에 받아 옵니다.

| 상황                  | 하는 일                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| 처음 온 사람          | 단추만 보여 준다. 첫 글을 보낼 때 방을 만들고 연결한다                                               |
| 연결이 끊김           | 1초, 2초, 4초…(최대 30초) 안에서 저마다 다르게 기다렸다 다시 연결한다                                |
| 다시 연결됨           | "준비됐다"는 말을 들은 뒤에 마지막 순번 다음을 묻는다. 먼저 물으면 그 사이의 글이 빠진다             |
| 보낸 글의 답이 없음   | 다시 연결해 같은 번호로 또 보낸다. 서버가 같은 번호를 한 번만 저장한다                               |
| 여러 글을 빨리 보냄   | 앞 글이 저장된 뒤에 다음 글을 보낸다. 순서가 바뀌지 않는다                                           |
| 탭을 1분 넘게 가려 둠 | 연결을 놓고, 다시 보면 바로 연결한다                                                                 |
| 방이 지워짐(90일)     | 새 방을 만들어 보내던 글을 보낸다                                                                    |
| 자리를 비움           | 로그인한 방문자가 답을 3분 넘게 보지 않으면 메일이 가고, 그 링크(`?smpchat=open`)로 오면 창이 열린다 |

## 답하는 화면

먼저 smpark 인증 서버의 앱 등록 화면에서 홈페이지 주소와 채팅 관리자의 아이디를 저장합니다. 사이트 번호는 그 앱의 Client ID입니다. 로그인하는 길은 사이트에 서버가 있는지에 따라 둘입니다.

### 서버가 없는 사이트

더 적을 것이 없습니다. 사이트 주소 뒤에 `?smpchat=login`을 붙여 들어가면 smpark로 로그인하고 보던 화면으로 돌아와, 묻는 창 대신 답하는 화면이 보입니다. 앱 등록 화면에도 이 주소로 가는 링크가 있습니다. 이 브라우저에서 일주일 이어지고, 답하는 화면의 "로그아웃"으로 끝냅니다.

| 순서 | 하는 일                                                                                |
| ---- | -------------------------------------------------------------------------------------- |
| 1    | 채팅창이 비밀 값을 만들어 이 탭에만 두고, 그 해시만 들고 로그인하러 간다(PKCE)         |
| 2    | 인증 서버가 로그인과 관리자인지를 확인하고, 1분짜리 표를 붙여 등록한 주소로 돌려보낸다 |
| 3    | 채팅창이 표와 비밀 값을 채팅 토큰으로 바꾼다. 비밀 값이 없으면 표를 훔쳐도 쓸 수 없다  |

사이트의 화면 코드도 이 토큰을 읽을 수 있습니다. 그래서 채팅만 되는 토큰을 쓰고, 사용자 정보까지 읽을 수 있는 access 토큰은 사이트에 넘기지 않습니다.

### 서버가 있는 사이트

이미 smpark로 로그인하는 사이트라면 `getToken`을 적습니다. 따로 로그인하지 않아도 됩니다. 붙이기 전에 답하는 사람인지 물어, 토큰이 오면 답하는 화면을, `undefined`가 오면 묻는 창을 답니다.

```js
const chat = new window.smpChat.setting.chatService('내 사이트 번호', {
  title: '가게 이름',
  getToken: async () => (await fetch('/my-server/chat-token')).text(),
});
chat.init();
```

`getToken`은 붙이는 사이트의 서버가 채팅 서버에서 받아 온 한 시간짜리 토큰을 돌려줍니다. 그 서버는 관리자가 smpark로 로그인해 받은 access 토큰으로 `POST /chat/manage/session`을 부릅니다. 화면을 보여 주는 것과 별개로, 대화는 채팅 서버가 토큰을 확인하고 줍니다. 그래서 브라우저에서 `getToken`을 꾸며도 남의 대화는 볼 수 없습니다.

방문자도 smpark로 로그인하는 사이트라면 `linkAccount`를 함께 적습니다. 방의 토큰을 받아 사이트의 서버가 그 사람의 access 토큰으로 `PUT /chat/room/account`를 부르면, 답이 왔을 때 가입한 이메일로 알립니다. `account`에 그 사람의 번호를 적으면 대화를 계정마다 따로 기억합니다. 적지 않으면 한 브라우저에서 계정을 바꿔도 앞 사람의 대화가 보입니다. 로그인하지 않은 방문자에게 로그인을 권하려면 `signIn`에 로그인 화면으로 가는 함수를 적습니다.

이은 방문자는 답하는 사람에게 `방문자 4821` 대신 smpark 아이디로 보입니다. 묻기 전에 알 수 있게 `description`에 적어 주세요.

### 화면의 자리

따로 정하지 않으면 구석의 "받은 질문" 단추가 창을 엽니다. 답하는 화면을 한 페이지로 두려면 `manager`(또는 나중에 `setManager`)에 적습니다.

| 값          | 뜻                                                                     |
| ----------- | ---------------------------------------------------------------------- |
| `place`     | 답하는 페이지에서 화면을 채워 넣을 요소                                |
| `onClose`   | `place`를 쓸 때 닫기 단추를 누르면 부른다. 없으면 단추가 보이지 않는다 |
| `roomId`    | 열어 둘 방                                                             |
| `onJoin`    | 사람이 방을 고르거나 목록으로 돌아가면 부른다                          |
| `pageTitle` | 방문자가 보던 주소를 알아보기 쉬운 말로 바꾼다                         |

붙인 예는 `apps/smpark-space/src/features/chat`과 `src/pages/my-chat`에 있습니다.

## 검사

```bash
yarn nx build smpark-chat
```

```bash
yarn jest -c libs/smpark-chat/jest.config.js
```

단위 테스트는 `core`를 봅니다. 화면은 `apps/smpark-space/e2e`의 `chat.e2e.ts`와 `chat-manager.e2e.ts`가 실제 브라우저로 보고, React가 없고 CSS가 거친 다른 사이트에 묻는 창과 답하는 화면이 붙는지도 여기서 확인합니다.
