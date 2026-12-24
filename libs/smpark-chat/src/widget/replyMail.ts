import { createElement, setText } from '../ui/dom';

import type { Chat } from '../core/createChat';
import type { Options } from './options';

/** 자리를 비워도 답이 왔는지 메일로 알 수 있다고 알리는 줄. 한마디라도 보낸 뒤에 보인다 */
export const createReplyMail = () => {
  const mail = createElement('div', 'smpChat__dialog__mail');
  const text = createElement('p', '', { role: 'status' });
  const change = createElement('button', 'smpChat__dialog__mailButton', { type: 'button' });
  mail.append(text, change);
  mail.hidden = true;
  return { mail, text, change };
};

export type ReplyMailDom = ReturnType<typeof createReplyMail>;

type Line = { guide: string; label: string; press: () => unknown };

/**
 * 메일은 로그인한 곳이 확인한 주소로만 보낸다. 주소를 적게 하면 남의 주소로 메일을 보내게 할 수 있다.
 * 로그인하지 않았으면 로그인을 권하고, 알릴 방법이 없는 사이트에서는 줄을 보이지 않는다
 */
export const replyMail = (
  { mail, text, change }: ReplyMailDom,
  chat: Chat,
  { linkAccount, signIn }: Pick<Options, 'linkAccount' | 'signIn'>,
) => {
  let failed = false;

  const setMail = async (next: 'on' | 'off') => {
    change.disabled = true;
    failed = !(await chat.setMail(next));
    change.disabled = false;
    draw();
    // 잠긴 동안 잃은 자리를 돌려준다. 키보드로 쓰는 사람이 처음부터 다시 찾지 않게 한다
    if (!mail.hidden) change.focus({ preventScroll: true });
  };
  const lineOf = (): Line | undefined => {
    const state = chat.getState();
    if (state.mail === 'on') {
      return {
        guide: '답이 오면 로그인한 이메일로 알려 드려요.',
        label: '그만 받기',
        press: () => setMail('off'),
      };
    }
    if (linkAccount && (state.mail === 'off' || failed)) {
      return {
        guide: '답이 와도 메일로 알리지 않아요.',
        label: '다시 받기',
        press: () => setMail('on'),
      };
    }
    if (!linkAccount && signIn) {
      return {
        guide:
          '로그인하면 답이 왔을 때 메일로 알려 드려요. smpark 아이디는 답하는 사람에게도 보여요.',
        label: '로그인',
        press: signIn,
      };
    }
    return undefined;
  };
  function draw() {
    const { messages, blocked } = chat.getState();
    const line = lineOf();
    mail.hidden = blocked || !line || !messages.some(({ status }) => status === 'sent');
    if (!line) return;
    setText(text, failed ? '바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.' : line.guide);
    setText(change, line.label);
  }

  change.addEventListener('click', () => void lineOf()?.press());
  draw();
  return chat.subscribe(draw);
};
