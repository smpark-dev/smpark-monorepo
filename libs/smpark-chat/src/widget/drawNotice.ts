import { createElement } from '../ui/dom';

import type { ChatDom } from './drawChatHTML';
import type { Content } from './options';

/** 창 위의 이름과, 아직 한마디도 하지 않았을 때 보이는 안내 */
export const drawNotice = (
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
