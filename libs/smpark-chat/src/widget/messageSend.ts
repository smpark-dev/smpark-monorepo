import { MAX_TEXT_LENGTH } from '../core/outbox';

import { checkPlatform } from './drawChatHTML';

import type { Chat } from '../core/createChat';
import type { ChatDom } from './drawChatHTML';

export const messageSend = (chat: Chat, { message, footer }: ChatDom) => {
  const isMobile = checkPlatform();
  message.maxLength = MAX_TEXT_LENGTH;
  message.enterKeyHint = isMobile ? 'enter' : 'send';

  message.addEventListener('keydown', sendMsgEventHandler);
  footer.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage();
    message.focus();
  });

  function sendMsgEventHandler(e: KeyboardEvent) {
    // 휴대폰의 Enter는 줄을 바꾼다. 보내기는 단추로 한다
    if (e.key !== 'Enter' || e.shiftKey || isMobile) return;
    // 한글을 조합하는 중의 Enter는 글자를 끝맺는 것이다. 여기서 보내면 마지막 글자가 한 번 더 남는다
    if (e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    if (e.ctrlKey) ctrlCursorPosition();
    else sendMessage();
  }

  /** Ctrl + Enter로도 줄을 바꾼다(Shift + Enter는 브라우저가 바꿔 준다) */
  function ctrlCursorPosition() {
    message.setRangeText('\n', message.selectionStart, message.selectionEnd, 'end');
    message.dispatchEvent(new Event('input'));
  }

  function sendMessage() {
    if (!chat.send(message.value)) return;
    message.value = '';
    message.dispatchEvent(new Event('input'));
  }
};
