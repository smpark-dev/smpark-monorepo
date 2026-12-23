import { createCheck, createElement, createHiddenText } from './dom';

import type { MessageRow } from '../core/groupMessages';
import type { ChatDom } from './drawChatHTML';
import type { Content } from './options';

/** 창 위의 이름과, 아직 한마디도 하지 않았을 때 보이는 안내 */
const drawNotice = (
  { label, logo, connectState, profileImage, notice }: ChatDom,
  content: Content,
  onPick: (starter: string) => void,
) => {
  const { title = '문의하기', subtitle = '', greeting = '무엇이 궁금하세요?' } = content;
  label.textContent = content.label ?? '질문하기';
  logo.textContent = title;
  connectState.textContent = subtitle;
  profileImage.hidden = !content.avatar;
  if (content.avatar) profileImage.src = content.avatar;

  const words = createElement('div', '');
  const noticeTitle = createElement('p', 'smpChat__notice__title');
  const noticeText = createElement('p', 'smpChat__notice__text');
  noticeTitle.textContent = greeting;
  noticeText.textContent = content.description ?? '';
  words.append(noticeTitle, noticeText);
  notice.replaceChildren(words);

  if (content.picture) {
    notice.prepend(createElement('img', '', { src: content.picture, alt: '' }));
  }
  if (content.starters?.length) {
    const list = createElement('ul', 'smpChat__notice__starters', { role: 'list' });
    content.starters.forEach((starter) => {
      const item = createElement('li', '');
      const button = createElement('button', '', { type: 'button' });
      button.textContent = starter;
      button.addEventListener('click', () => onPick(starter));
      item.append(button);
      list.append(item);
    });
    notice.append(list);
  }
};

/** 글 하나. 글자는 textContent로만 넣어, 보낸 글이 HTML로 실행되지 않게 한다 */
const drawDialog = ({ message }: MessageRow) => {
  const container = createElement('div', 'smpChat__dialog__container');
  const content = createElement('p', 'smpChat__dialog__content');
  content.textContent = message.text;
  container.classList.toggle('smpChat__dialog__containerRight', message.from === 'visitor');
  container.append(content);
  return container;
};

/** 글 옆의 시각과 읽음 표시. 이어서 쓴 글에는 마지막 하나에만 둔다 */
const drawTime = (
  container: HTMLElement,
  { message, time, last }: MessageRow,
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
    if (message.from === 'visitor') {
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

export const contentsHTML = { drawNotice, drawDialog, drawTime, drawSystemMessage };
