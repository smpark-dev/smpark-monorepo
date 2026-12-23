import { createCheck, createElement, createHiddenText } from './dom';

import type { MessageRow } from '../core/groupMessages';
import type { ChatSide } from '../core/types';

/** 글 하나. 보는 사람(side)이 쓴 글이 오른쪽에 온다. 글자는 textContent로만 넣어, 보낸 글이 HTML로 실행되지 않게 한다 */
const drawDialog = ({ message }: MessageRow, side: ChatSide) => {
  const container = createElement('div', 'smpChat__dialog__container');
  const content = createElement('p', 'smpChat__dialog__content');
  content.textContent = message.text;
  container.classList.toggle('smpChat__dialog__containerRight', message.from === side);
  container.append(content);
  return container;
};

/** 글 옆의 시각과 읽음 표시. 이어서 쓴 글에는 마지막 하나에만 둔다 */
const drawTime = (
  container: HTMLElement,
  { message, time, last }: MessageRow,
  side: ChatSide,
  read: boolean,
  onResend: () => void,
) => {
  container.querySelector('.smpChat__dialog__time')?.remove();
  container.classList.toggle('smpChat__dialog__last', last);
  if (!last) return;

  const state = createElement('span', 'smpChat__dialog__time');
  if (message.status === 'sending') {
    state.textContent = '보내는 중';
  } else if (message.status === 'failed') {
    const resend = createElement('button', 'smpChat__dialog__resend', { type: 'button' });
    resend.textContent = '다시 보내기';
    resend.addEventListener('click', onResend);
    state.classList.add('smpChat__dialog__failed');
    state.append('보내지 못했어요', resend);
  } else {
    const date = createElement('time', '', { datetime: message.sentAt });
    date.textContent = time;
    state.append(date);
    if (message.from === side) {
      state.append(createCheck(read), createHiddenText(read ? '읽음' : '보냄'));
    }
  }
  container.append(state);
};

const drawSystemMessage = (text: string) => {
  const content = createElement('p', 'smpChat__dialog__systemBar');
  content.textContent = text;
  return content;
};

export const contentsHTML = { drawDialog, drawTime, drawSystemMessage };
