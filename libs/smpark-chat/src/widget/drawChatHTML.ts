import dialogCSS from '../styles/dialog.css';
import themeCSS from '../styles/theme.css';

import { createElement, createIcon, scrollBottom } from './dom';
import sectionCSS from './section.css';

export type ChatDom = ReturnType<typeof drawClientHTML>;

/** 채팅창의 뼈대를 만든다. 글은 contentsHTML이 채운다 */
const drawClientHTML = (domId?: string) => {
  /*****************************  layout  *****************************/
  /* common */
  // 붙인 사이트의 CSS와 서로 섞이지 않게 울타리(Shadow DOM) 안에 그린다
  const host = createElement('div', 'smpChat');
  const root = host.attachShadow({ mode: 'open' });
  const layout = createElement('div', 'smpChat');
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
  const chatView = createElement('div', 'smpChat__dialog__chatView', {
    role: 'log',
    'aria-label': '대화',
    tabindex: '0',
  });
  const blocked = createElement('p', 'smpChat__dialog__blocked', { role: 'status' });
  const footer = createElement('form', 'smpChat__dialog__footer');
  const msgBox = createElement('div', 'smpChat__dialog__msgBox');
  const message = createElement('textarea', 'smpChat__dialog__msgTextArea', {
    rows: '1',
    placeholder: '메시지 쓰기',
    'aria-label': '메시지',
  });
  const send = createElement('button', 'smpChat__dialog__sendImg', {
    type: 'submit',
    'aria-label': '보내기',
  });

  /*****************************  append  *****************************/
  /* common */
  icon.append(createIcon('chat'), label, alarm);
  close.append(createIcon('close'));
  titles.append(logo, connectState);
  navbar.append(profileImage, titles, close);

  /* dialog */
  send.append(createIcon('send'));
  msgBox.append(message, send);
  footer.append(msgBox);
  section.append(navbar, notice, chatView, blocked, footer);

  /* smpchat */
  layout.append(section, icon);
  root.append(layout);

  /*****************************  set  *****************************/
  alarm.hidden = true;
  chatView.hidden = true;
  blocked.hidden = true;
  send.disabled = true;
  // <style>을 끼워 넣지 않는다. 인라인 스타일을 막는 사이트(CSP)에서도 모양이 나온다
  const sheet = new CSSStyleSheet();
  sheet.replaceSync([themeCSS, dialogCSS, sectionCSS].join('\n'));
  root.adoptedStyleSheets = [sheet];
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
    footer,
    message,
    send,
  };
};

/** 손으로 만지는 기기인지. 자판의 Enter와 커서의 쓰임이 다르다 */
export const checkPlatform = () => window.matchMedia('(pointer: coarse)').matches;

const toggleChatView = ({ icon, section, close, chatView, message, footer }: ChatDom) => {
  const changeActive = (active: boolean) => {
    icon.classList.toggle('smp_active', active);
    section.classList.toggle('smp_active', active);
    icon.setAttribute('aria-expanded', String(active));
  };

  icon.addEventListener('click', iconOnClickHandler);
  close.addEventListener('click', closeOnClickHandler);
  section.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.isComposing) closeOnClickHandler();
    // 채팅에 쓰는 글자가 붙인 사이트의 단축키를 누르지 않게 한다
    e.stopPropagation();
  });

  function iconOnClickHandler() {
    changeActive(true);
    scrollBottom(chatView);
    // 손으로 만지는 기기에서는 열자마자 자판이 화면을 가리지 않게 창으로만 옮긴다
    const target = checkPlatform() || footer.hidden ? section : message;
    target.focus({ preventScroll: true });
  }

  function closeOnClickHandler() {
    changeActive(false);
    // 닫으면 연 단추로 돌아간다. 키보드로 쓰는 사람이 자리를 잃지 않는다
    icon.focus({ preventScroll: true });
  }
};

/** 쓴 만큼 입력 칸이 자란다(최대 높이는 CSS). 대화 칸은 남은 자리를 알아서 채운다 */
const changeDialogAreaHeight = ({ message, send }: ChatDom) => {
  message.addEventListener('input', () => {
    message.style.height = 'auto';
    message.style.height = `${message.scrollHeight}px`;
    send.disabled = !message.value.trim();
  });
};

export const drawChatHTML = (domId?: string): ChatDom => {
  const dom = drawClientHTML(domId);
  toggleChatView(dom);
  changeDialogAreaHeight(dom);
  return dom;
};
