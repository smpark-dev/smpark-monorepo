import { MAX_TEXT_LENGTH } from '../core/outbox';

import { checkPlatform } from './dom';

type FooterDom = {
  footer: HTMLFormElement;
  message: HTMLTextAreaElement;
  send: HTMLButtonElement;
};

/** 쓴 만큼 입력 칸이 자란다(최대 높이는 CSS). 대화 칸은 남은 자리를 알아서 채운다 */
const changeDialogAreaHeight = ({ message, send }: FooterDom) => {
  message.addEventListener('input', () => {
    message.style.height = 'auto';
    message.style.height = `${message.scrollHeight}px`;
    send.disabled = !message.value.trim();
  });
};

/** 입력 칸의 글자를 바꾼다. 높이와 단추도 그에 맞춘다 */
export const setMessage = (message: HTMLTextAreaElement, text: string) => {
  message.value = text;
  message.dispatchEvent(new Event('input'));
};

/** 입력 칸을 쓸 수 있게 한다. sendChat은 보냈으면(보낼 글이 있으면) true를 돌려준다 */
export const messageSend = (dom: FooterDom, sendChat: (text: string) => boolean) => {
  const { message, footer } = dom;
  const isMobile = checkPlatform();
  changeDialogAreaHeight(dom);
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
    if (sendChat(message.value)) setMessage(message, '');
  }
};
