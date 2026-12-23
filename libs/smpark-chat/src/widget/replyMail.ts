import { createElement, setText } from '../ui/dom';

import type { Chat } from '../core/createChat';

/** 자리를 비워도 답을 받게 이메일을 남기는 줄. 한마디라도 보낸 뒤에 보인다 */
export const createReplyMail = () => {
  const mail = createElement('div', 'smpChat__dialog__mail');
  const row = createElement('div', 'smpChat__dialog__mailRow');
  const text = createElement('p', '', { role: 'status' });
  const change = createElement('button', 'smpChat__dialog__mailButton', { type: 'button' });
  const form = createElement('form', 'smpChat__dialog__mailForm');
  const input = createElement('input', '', {
    type: 'email',
    required: '',
    maxlength: '254',
    autocomplete: 'email',
    placeholder: '이메일',
    'aria-label': '답을 받을 이메일',
  });
  const save = createElement('button', 'smpChat__dialog__mailButton', { type: 'submit' });
  const hint = createElement('p', 'smpChat__dialog__mailHint');
  save.textContent = '남기기';
  row.append(text, change);
  form.append(input, save, hint);
  mail.append(row, form);
  mail.hidden = true;
  form.hidden = true;
  return { mail, row, text, change, form, input, save, hint };
};

export type ReplyMailDom = ReturnType<typeof createReplyMail>;

const HINT = '답이 왔을 때만 쓰고, 대화와 함께 지워요.';
const FAILED = '저장하지 못했어요. 잠시 뒤에 다시 해 주세요.';

/** 저장한 이메일이 있는지에 따라 줄의 말과 단추를 바꾼다 */
export const replyMail = (
  { mail, row, text, change, form, input, save, hint }: ReplyMailDom,
  chat: Chat,
) => {
  let failed = false;

  const draw = () => {
    const { messages, blocked, email, accountMail } = chat.getState();
    mail.hidden = blocked || !messages.some(({ status }) => status === 'sent');
    const address = email ?? (accountMail ? '가입한 이메일' : undefined);
    const guide = address
      ? `답이 오면 ${address}로 알려 드려요.`
      : '자리를 비워도 답을 받을 수 있어요.';
    setText(text, failed && form.hidden ? FAILED : guide);
    setText(change, address ? '그만 받기' : '이메일 남기기');
    setText(hint, failed ? FAILED : HINT);
  };
  const showForm = (shown: boolean) => {
    form.hidden = !shown;
    row.hidden = shown;
  };
  const submit = async (email: string | null) => {
    save.disabled = true;
    change.disabled = true;
    failed = !(await chat.setEmail(email));
    save.disabled = false;
    change.disabled = false;
    if (!failed) {
      showForm(false);
      // 누른 단추가 사라져도 키보드로 쓰는 사람이 자리를 잃지 않는다
      change.focus({ preventScroll: true });
    }
    draw();
  };

  change.addEventListener('click', () => {
    const { email, accountMail } = chat.getState();
    if (email || accountMail) {
      void submit(null);
      return;
    }
    failed = false;
    showForm(true);
    draw();
    input.focus({ preventScroll: true });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    void submit(input.value.trim());
  });
  draw();
  return chat.subscribe(draw);
};
