# smpchat

사이트를 찾은 여러 사람이 주인 한 명에게 묻는 1:N 상담 채팅입니다. 방문자끼리는 서로 보이지 않습니다. 2021년에 순수 JavaScript로 만든 [smpchat](https://github.com/smpark-dev/smpchat-library)을 TypeScript로 고쳐 쓴 것입니다.

- **방문자 채팅창**: 라이브러리 없이 만든 파일 하나입니다. 리소스 서버(`apps/smpark-resource`)가 내려 주고, 어느 사이트든 `<script>` 한 줄로 붙입니다.
- **관리자 화면**: 답하는 사람이 쓰는 React 화면입니다. 지금은 space의 `/my/chat`이 씁니다.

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

채팅 서버의 주소는 따로 적지 않습니다. 파일을 내려 준 서버를 씁니다. 사이트 번호와 주소(Origin)는 채팅 서버에 등록해야 하며, 지금은 서버의 설정에 적은 한 곳만 됩니다.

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

| 원본                                                                                        | 지금                                                                       |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `window.smpChat.setting.chatService`, `init`, `setPosition`, `logout`                       | 그대로. 비밀 키(`apiKey`)와 socket.io는 넘기지 않는다                      |
| `drawClientHTML`, `toggleChatView`, `changeDialogAreaHeight`                                | 그대로 이어 `drawChatHTML.ts`에. 디자인은 새로 하고 Shadow DOM에 그린다    |
| `contentsHTML`의 `drawNotice`, `drawDialog`, `drawSystemMessage`                            | 그대로 이어 `contentsHTML.ts`에. 비슷한 함수 여섯 개를 셋으로 합쳤다       |
| `SocketReceive`의 `start`, `connect`, `message`, `prevDialog`, `observe`, `error`           | 그대로 이어 `SocketReceive.ts`에. 화면의 글자를 다시 읽지 않고 상태를 쓴다 |
| `messageSend`, `ctrlCursorPosition`, `drawAlarm.icon`, `resize`, `scrollBottom`, `argCheck` | 이름과 하는 일을 이었다                                                    |
| CSS 이름 `smpChat__section`, `smpChat__dialog__…`, `smp_active`                             | 그대로                                                                     |
| `severConn`, `socketConn`, `socketSend`                                                     | `core/`로 새로 썼다. 토큰, 놓친 글 받기, 다시 보내기가 들어갔다            |
| 서버 켜고 끄기, 색 바꾸기, 알림 소리, "깃허브"라고 치면 나오는 링크                         | 뺐다. 색은 CSS 변수로 바꾼다                                               |
| 사진 보내기                                                                                 | 아직 없다                                                                  |

## 구조

```
build.mjs         # widget을 파일 하나로 묶는다(dist/libs/smpark-chat/chatService.js)
src/
├── core/         # 화면을 모르는 핵심: 연결, 다시 연결, 놓친 글, 차례대로 보내기, 방 토큰
├── widget/       # 방문자 채팅창(순수 TypeScript). ChatService가 나머지를 잇는다
├── manager/      # 관리자 화면(React)
└── styles/       # 둘이 함께 쓰는 색, 대화 모양, 그림
```

`widget`과 `manager`는 `core`를 쓰고, `core`는 둘을 모릅니다.

| 상황                  | 하는 일                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------- |
| 처음 온 사람          | 단추만 보여 준다. 첫 글을 보낼 때 방을 만들고 연결한다                                   |
| 연결이 끊김           | 1초, 2초, 4초…(최대 30초) 안에서 저마다 다르게 기다렸다 다시 연결한다                    |
| 다시 연결됨           | "준비됐다"는 말을 들은 뒤에 마지막 순번 다음을 묻는다. 먼저 물으면 그 사이의 글이 빠진다 |
| 보낸 글의 답이 없음   | 다시 연결해 같은 번호로 또 보낸다. 서버가 같은 번호를 한 번만 저장한다                   |
| 여러 글을 빨리 보냄   | 앞 글이 저장된 뒤에 다음 글을 보낸다. 순서가 바뀌지 않는다                               |
| 탭을 1분 넘게 가려 둠 | 연결을 놓고, 다시 보면 바로 연결한다                                                     |
| 방이 지워짐(90일)     | 새 방을 만들어 보내던 글을 보낸다                                                        |

## 관리자 화면

```tsx
import { ChatManager, createManager, watchPage } from '@smpark/chat/manager';
```

`createManager`가 연결 하나로 모든 방의 소식을 받고, `ChatManager`가 목록과 대화를, `ManagerButton`이 답할 것의 수를 보여 줍니다. 연결을 여는 토큰은 붙이는 앱의 서버가 받아 옵니다. 붙인 예는 `apps/smpark-space/src/features/chat-manager`에 있습니다.

## 검사

```bash
yarn nx build smpark-chat
```

```bash
yarn jest -c libs/smpark-chat/jest.config.js
```

단위 테스트는 `core`를 봅니다. 화면은 `apps/smpark-space/e2e`의 `chat.e2e.ts`와 `chat-manager.e2e.ts`가 실제 브라우저로 보고, React가 없고 CSS가 거친 다른 사이트에 붙는지도 여기서 확인합니다.
