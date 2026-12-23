import dialogCSS from '../ui/dialog.css';
import {
  checkPlatform,
  createChatView,
  createElement,
  createFooter,
  createIcon,
  createLayout,
  scrollBottom,
} from '../ui/dom';
import sectionCSS from '../ui/section.css';
import themeCSS from '../ui/theme.css';
import { toggleChatView } from '../ui/toggleChatView';

import mailCSS from './mail.css';
import noticeCSS from './notice.css';
import { createReplyMail } from './replyMail';

export type ChatDom = ReturnType<typeof drawClientHTML>;

/** 채팅창의 뼈대를 만든다. 글은 drawNotice와 contentsHTML이 채운다 */
const drawClientHTML = (domId?: string) => {
  /*****************************  layout  *****************************/
  /* common */
  const { host, layout } = createLayout([themeCSS, dialogCSS, sectionCSS, noticeCSS, mailCSS]);
  const icon = createElement('button', 'smpChatIcon', {
    type: 'button',
    'aria-haspopup': 'dialog',
    'aria-expanded': 'false',
  });
  const label = createElement('span', 'smpChat__icon__label');
  const alarm = createElement('span', 'smpChat__message__alarm');
  const section = createElement('section', 'smpChat__section smpChat__view', {
    role: 'dialog',
    'aria-labelledby': 'logo',
    tabindex: '-1',
  });
  const navbar = createElement('div', 'smpChat__section__navbar');
  const profileImage = createElement('img', 'smpChat__section__profileImage', { alt: '' });
  const titles = createElement('div', '');
  const logo = createElement('h2', 'smpChat__section__logo', { id: 'logo' });
  const connectState = createElement('p', 'smpChat__section__state', { role: 'status' });
  const close = createElement('button', 'smpChat__section__close', {
    type: 'button',
    'aria-label': '채팅 닫기',
  });

  /* dialog */
  const notice = createElement('div', 'smpChat__dialog__notice');
  const chatView = createChatView();
  const blocked = createElement('p', 'smpChat__dialog__blocked', { role: 'status' });
  const replyMail = createReplyMail();
  const { footer, message, send } = createFooter();

  /*****************************  append  *****************************/
  /* common */
  icon.append(createIcon('chat'), label, alarm);
  close.append(createIcon('close'));
  titles.append(logo, connectState);
  navbar.append(profileImage, titles, close);

  /* dialog */
  section.append(navbar, notice, chatView, blocked, replyMail.mail, footer);

  /* smpchat */
  layout.append(section, icon);

  /*****************************  set  *****************************/
  alarm.hidden = true;
  chatView.hidden = true;
  blocked.hidden = true;
  ((domId && document.getElementById(domId)) || document.body).append(host);

  return {
    host,
    layout,
    icon,
    label,
    alarm,
    section,
    profileImage,
    logo,
    connectState,
    close,
    notice,
    chatView,
    blocked,
    ...replyMail,
    footer,
    message,
    send,
  };
};

export const drawChatHTML = (domId?: string): ChatDom => {
  const dom = drawClientHTML(domId);
  const { section, chatView, footer, message } = dom;
  toggleChatView(dom, () => {
    scrollBottom(chatView);
    // 손으로 만지는 기기에서는 열자마자 자판이 화면을 가리지 않게 창으로만 옮긴다
    const target = checkPlatform() || footer.hidden ? section : message;
    target.focus({ preventScroll: true });
  });
  return dom;
};
