# @smpark/chat

사이트를 찾은 여러 사람이 주인 한 명에게 묻는 1:N 상담 채팅입니다. 방문자끼리는 서로 보이지 않습니다. 서버는 `apps/smpark-resource`에 있습니다.

## 붙이는 법

```tsx
import { SmpChat } from '@smpark/chat/react';

<SmpChat
  url='https://api.example.com'
  clientId='내 사이트 번호'
  title='가게 이름'
  subtitle='보통 하루 안에 답해요'
  greeting='무엇이 궁금하세요?'
/>;
```

아직 npm에는 올리지 않았습니다. 이 저장소에서는 `tsconfig.json`의 `paths`로 불러옵니다. 채팅 서버에 사이트 번호와 주소(Origin)를 등록해야 연결됩니다.

| 속성                      | 뜻                                                | 기본값        |
| ------------------------- | ------------------------------------------------- | ------------- |
| `url`, `clientId`         | 채팅 서버의 주소, 사이트 번호(공개되어도 되는 값) | 꼭 필요       |
| `title`, `greeting`       | 창 위의 이름, 첫 화면의 인사                      | 꼭 필요       |
| `subtitle`, `description` | 이름 아래 한 줄, 인사 아래 설명                   | 없음          |
| `avatar`, `picture`       | 프로필 그림, 첫 화면의 그림                       | 없음          |
| `starters`                | 누르면 입력 칸에 들어가는 시작 문구               | 없음          |
| `position`, `offset`      | `right`·`left`, 화면 끝에서 떨어진 거리(px)       | `right`, `24` |
| `label`                   | 단추의 글자                                       | `질문하기`    |

색과 모양은 CSS 변수로 바꿉니다. 정하지 않으면 사이트의 `color-scheme`에 맞춰 밝거나 어둡게 보입니다.

```css
:root {
  --smpchat-color: #1f6fb0;
  --smpchat-radius: 18px;
  --smpchat-z-index: 40;
}
```

그 밖에 `-on-color`, `-surface`, `-surface-2`, `-text`, `-muted`, `-border`, `-link`, `-accent`, `-on-accent`, `-font`, `-message-font`가 있습니다.

## 구조

```
src/
├── core/    # React를 모르는 핵심: 연결, 다시 연결, 놓친 글, 차례대로 보내기, 방 토큰
└── react/   # 단추(SmpChat)와 창(ChatPanel). 창과 핵심은 runtime.ts로 묶어 필요할 때 내려받는다
```

| 상황                  | 하는 일                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------- |
| 처음 온 사람          | 단추만 내려받는다. 첫 글을 보낼 때 방을 만든다                                           |
| 연결이 끊김           | 1초, 2초, 4초…(최대 30초) 안에서 저마다 다르게 기다렸다 다시 연결한다                    |
| 다시 연결됨           | "준비됐다"는 말을 들은 뒤에 마지막 순번 다음을 묻는다. 먼저 물으면 그 사이의 글이 빠진다 |
| 보낸 글의 답이 없음   | 다시 연결해 같은 번호로 또 보낸다. 서버가 같은 번호를 한 번만 저장한다                   |
| 여러 글을 빨리 보냄   | 앞 글이 저장된 뒤에 다음 글을 보낸다. 순서가 바뀌지 않는다                               |
| 탭을 1분 넘게 가려 둠 | 연결을 놓고, 다시 보면 바로 연결한다                                                     |
| 방이 지워짐(90일)     | 새 방을 만들어 보내던 글을 보낸다                                                        |

## 검사

```bash
yarn jest -c libs/smpark-chat/jest.config.js
```

화면은 `apps/smpark-space/e2e/chat.e2e.ts`가 실제 브라우저로 봅니다.
