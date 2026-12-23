import { groupMessages } from '../core/groupMessages';

import { contentsHTML } from './contentsHTML';
import { scrollBottom } from './dom';
import { drawAlarm } from './drawAlarm';

import type { Chat } from '../core/createChat';
import type { ChatState, Connection } from '../core/types';
import type { ChatDom } from './drawChatHTML';

const NEAR_PX = 80;
// 잠깐 끊겼다 이어지는 것까지 알리면 글자가 깜빡인다
const NOTICE_DELAY_MS = 1_500;

const isDown = (connection: Connection) => connection === 'connecting' || connection === 'waiting';

/** 서버에서 온 소식을 화면에 그린다. 연결과 저장은 core가, 여기서는 바뀐 곳만 다시 그린다 */
export class SocketReceive {
  private rows = new Map<string, { container: HTMLElement; bar?: HTMLElement; drawn: string }>();
  private firstId?: string;
  private lastId?: string;
  // 끝을 보고 있었는지. 위의 글을 읽는 중에 새 글이 와도 끌어내리지 않는다
  private atEnd = true;
  private timer?: ReturnType<typeof setTimeout>;
  private readonly cleanups: (() => void)[] = [];

  constructor(
    private readonly chat: Chat,
    private readonly dom: ChatDom,
    private readonly getSubtitle: () => string,
  ) {}

  start() {
    const { chatView, section } = this.dom;
    const draw = () => {
      const state = this.chat.getState();
      this.connect(state);
      this.message(state);
      this.error(state);
      this.observe();
      drawAlarm.icon(this.dom, state.unread);
    };
    const observe = () => this.observe();

    // 자판이 올라와 창이 작아지거나 창을 다시 열어도 마지막 글이 보이게 한다
    const size = new ResizeObserver(() => this.atEnd && scrollBottom(chatView));
    size.observe(chatView);
    const active = new MutationObserver(observe);
    active.observe(section, { attributeFilter: ['class'] });
    chatView.addEventListener('scroll', () => this.prevDialog());
    document.addEventListener('visibilitychange', observe);

    this.cleanups.push(
      this.chat.subscribe(draw),
      () => clearTimeout(this.timer),
      () => size.disconnect(),
      () => active.disconnect(),
      () => document.removeEventListener('visibilitychange', observe),
    );
    draw();
  }

  stop() {
    this.cleanups.forEach((cleanup) => cleanup());
  }

  /** 끊긴 채로 조금 지나면 알린다 */
  private connect({ connection }: ChatState) {
    if (!isDown(connection)) {
      clearTimeout(this.timer);
      this.timer = undefined;
      this.dom.connectState.textContent = this.getSubtitle();
      return;
    }
    this.timer ??= setTimeout(() => {
      this.dom.connectState.textContent = '다시 연결하고 있어요';
    }, NOTICE_DELAY_MS);
  }

  private message({ messages, managerReadSeq }: ChatState) {
    const { chatView, notice } = this.dom;
    const last = messages.at(-1);
    const prevHeight = chatView.scrollHeight;
    const hasPrevDialog = this.firstId !== messages[0]?.id;
    const hasNew = this.lastId !== last?.id;
    this.firstId = messages[0]?.id;
    this.lastId = last?.id;
    notice.hidden = messages.length > 0;
    chatView.hidden = messages.length === 0;

    const rows = groupMessages(messages, new Date());
    const doms = rows.flatMap((row) => {
      const { id, seq, status } = row.message;
      const read = seq !== undefined && seq <= managerReadSeq;
      const { day } = row;
      const saved = this.rows.get(id) ?? { container: contentsHTML.drawDialog(row), drawn: '' };
      const drawn = [status, row.time, row.last, read].join();
      if (saved.drawn !== drawn) {
        contentsHTML.drawTime(saved.container, row, read, () => this.chat.resend(id));
        saved.drawn = drawn;
      }
      if (saved.bar?.textContent !== day)
        saved.bar = day ? contentsHTML.drawSystemMessage(day) : undefined;
      this.rows.set(id, saved);
      return saved.bar ? [saved.bar, saved.container] : [saved.container];
    });

    const ids = new Set(messages.map(({ id }) => id));
    [...this.rows.keys()].filter((id) => !ids.has(id)).forEach((id) => this.rows.delete(id));
    this.place(doms);

    if (hasPrevDialog && !this.atEnd) this.fixScrollIncrease(prevHeight);
    if (hasNew && last?.from === 'visitor') this.atEnd = true;
    if (hasNew && this.atEnd) scrollBottom(chatView);
  }

  /** 이미 제자리에 있는 것은 건드리지 않는다. 고르던 글자가 풀리거나 다시 읽히지 않는다 */
  private place(doms: HTMLElement[]) {
    const { chatView } = this.dom;
    const kept = new Set<Element>(doms);
    [...chatView.children].filter((dom) => !kept.has(dom)).forEach((dom) => dom.remove());
    let next = chatView.firstElementChild;
    doms.forEach((dom) => {
      if (dom === next) next = next.nextElementSibling;
      else chatView.insertBefore(dom, next);
    });
  }

  /** 앞에 옛 글이 붙으면 늘어난 만큼 내려, 보던 글이 제자리에 있게 한다 */
  private fixScrollIncrease(prevHeight: number) {
    const { chatView } = this.dom;
    chatView.scrollTop += chatView.scrollHeight - prevHeight;
  }

  /** 맨 위에 가까워지면 그 앞의 글을 묻는다 */
  private prevDialog() {
    const { scrollHeight, scrollTop, clientHeight } = this.dom.chatView;
    if (clientHeight === 0) return;
    this.atEnd = scrollHeight - scrollTop - clientHeight < NEAR_PX;
    if (this.chat.getState().hasOlder && scrollTop < NEAR_PX) void this.chat.loadOlder();
  }

  /** 창을 열어 화면으로 보고 있을 때만 읽었다고 알린다 */
  private observe() {
    const { unread, connection } = this.chat.getState();
    const active = this.dom.section.classList.contains('smp_active');
    if (!active || unread === 0 || connection !== 'online') return;
    if (document.visibilityState === 'visible') this.chat.markRead();
  }

  private error({ blocked }: ChatState) {
    if (this.dom.footer.hidden === blocked) return;
    this.dom.footer.hidden = blocked;
    this.dom.blocked.hidden = !blocked;
    this.dom.blocked.textContent = blocked ? '이 대화에는 더 보낼 수 없어요.' : '';
  }
}
