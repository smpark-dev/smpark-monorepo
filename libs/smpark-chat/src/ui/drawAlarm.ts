import { createHiddenText } from './dom';

/** 단추나 목록에 수를 보여 준다. label은 화면 읽기 프로그램이 읽는다 */
const icon = (alarm: HTMLElement, count: number, label: string) => {
  alarm.hidden = count === 0;
  if (count === 0) {
    alarm.replaceChildren();
    return;
  }
  const number = document.createElement('span');
  number.setAttribute('aria-hidden', 'true');
  number.textContent = count > 99 ? '99+' : String(count);
  alarm.replaceChildren(createHiddenText(label), number);
};

export const drawAlarm = { icon };
