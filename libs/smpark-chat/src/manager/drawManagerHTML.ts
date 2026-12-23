import dialogCSS from '../ui/dialog.css';
import { createChatView, createElement, createFooter, createIcon, createLayout } from '../ui/dom';
import sectionCSS from '../ui/section.css';
import themeCSS from '../ui/theme.css';

import managerCSS from './manager.css';

export type ManagerDom = ReturnType<typeof drawManagerHTML>;

const createButton = (className: string, text = '') => {
  const button = createElement('button', className, { type: 'button' });
  button.textContent = text;
  return button;
};

/** 답하는 사람의 화면. 왼쪽은 말을 건 사람의 목록(connect), 오른쪽은 대화(dialog) */
export const drawManagerHTML = (href?: string) => {
  /*****************************  layout  *****************************/
  /* common */
  const { host, layout } = createLayout([themeCSS, dialogCSS, sectionCSS, managerCSS]);
  const icon = href
    ? createElement('a', 'smpChatIcon', { href })
    : createElement('button', 'smpChatIcon', {
        type: 'button',
        'aria-haspopup': 'dialog',
        'aria-expanded': 'false',
      });
  const label = createElement('span', 'smpChat__icon__label');
  const alarm = createElement('span', 'smpChat__message__alarm');
  const waiting = createElement('span', 'smpChat__hidden', { role: 'status' });
  const section = createElement('section', 'smpChat__section smpChat__view smpChat__manager', {
    'aria-labelledby': 'logo',
    tabindex: '-1',
  });
  const connectState = createElement('p', 'smpChat__dialog__offline', { role: 'status' });

  /* connect */
  const connect = createElement('div', 'smpChat__section__connect');
  const connNav = createElement('div', 'smpChat__connect__navbar');
  const close = createButton('smpChat__section__close');
  const logo = createElement('h2', '', { id: 'logo' });
  const account = createButton('smpChat__connect__account');
  const filter = createElement('div', 'smpChat__connect__filter', {
    role: 'group',
    'aria-label': '보여 줄 대화',
  });
  const filterAll = createButton('', '전체');
  const filterWaiting = createButton('', '답할 것');
  const connList = createElement('ul', 'smpChat__connect__list', {
    role: 'list',
    'aria-label': '대화 목록',
  });
  const connEmpty = createElement('p', 'smpChat__dialog__empty');

  /* dialog */
  const dialog = createElement('section', 'smpChat__section__managerDialog', {
    'aria-label': '대화',
    tabindex: '-1',
  });
  const dialogNav = createElement('div', 'smpChat__dialog__navbar');
  const goback = createButton('smpChat__dialog__gobackImg');
  const navInfo = createElement('div', 'smpChat__dialog__navInfo');
  const navName = createElement('h3', '');
  const navPage = createElement('p', '');
  const finish = createButton('smpChat__dialog__action', '끝내기');
  const block = createButton('smpChat__dialog__action');
  const problem = createElement('p', 'smpChat__dialog__problem', { role: 'alert' });
  const chatView = createChatView();
  const dialogEmpty = createElement('p', 'smpChat__dialog__empty');
  const { footer, message, send } = createFooter();

  /*****************************  append  *****************************/
  /* common */
  label.textContent = '받은 질문';
  icon.append(createIcon('chat'), label, alarm);

  /* connect */
  close.append(createIcon('close'));
  logo.textContent = '받은 질문';
  filter.append(filterAll, filterWaiting);
  connNav.append(close, account, logo, filter);
  connect.append(connNav, connList, connEmpty);

  /* dialog */
  goback.append(createIcon('back'));
  navInfo.append(navName, navPage);
  dialogNav.append(goback, navInfo, finish, block);
  dialog.append(dialogNav, problem, chatView, dialogEmpty, footer);

  /* smpchat */
  section.append(connect, dialog, connectState);
  layout.append(section, icon, waiting);

  /*****************************  set  *****************************/
  close.setAttribute('aria-label', '받은 질문 닫기');
  goback.setAttribute('aria-label', '목록으로');
  alarm.hidden = true;

  return {
    host,
    layout,
    icon,
    alarm,
    waiting,
    section,
    connectState,
    close,
    account,
    filterAll,
    filterWaiting,
    connList,
    connEmpty,
    dialog,
    dialogNav,
    goback,
    navName,
    navPage,
    finish,
    block,
    problem,
    chatView,
    dialogEmpty,
    footer,
    message,
    send,
  };
};
