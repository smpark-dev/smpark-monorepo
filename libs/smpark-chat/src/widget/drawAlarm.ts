import { createHiddenText } from './dom';

import type { ChatDom } from './drawChatHTML';

/** 닫아 둔 동안 온 답의 수를 단추에 보여 준다 */
const icon = ({ alarm }: ChatDom, count: number) => {
  alarm.hidden = count === 0;
  if (count === 0) {
    alarm.replaceChildren();
    return;
  }
  const number = document.createElement('span');
  number.setAttribute('aria-hidden', 'true');
  number.textContent = count > 99 ? '99+' : String(count);
  alarm.replaceChildren(createHiddenText(`, 안 읽은 답 ${count}개`), number);
};

export const drawAlarm = { icon };
