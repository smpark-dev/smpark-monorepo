import { groupMessages } from '../core/groupMessages';

import { contentsHTML } from './contentsHTML';
import { placeDoms, scrollBottom } from './dom';

import type { ChatMessage, ChatSide } from '../core/types';

const NEAR_PX = 80;

type Dialog = {
  messages: readonly ChatMessage[];
  /** 상대가 어디까지 읽었는지 */
  otherReadSeq: number;
  hasOlder: boolean;
};

type Handlers = { resend: (id: string) => void; loadOlder: () => Promise<void> };

/** 주고받은 글을 그리는 칸. 방문자의 창과 관리자의 화면이 함께 쓴다. 바뀐 곳만 다시 그린다 */
export class DialogView {
  private rows = new Map<string, { container: HTMLElement; bar?: HTMLElement; drawn: string }>();
  private firstId?: string;
  private lastId?: string;
  private hasOlder = false;
  // 끝을 보고 있었는지. 위의 글을 읽는 중에 새 글이 와도 끌어내리지 않는다
  private atEnd = true;
  private readonly size: ResizeObserver;

  constructor(
    private readonly chatView: HTMLElement,
    /** 보는 사람. 이쪽이 쓴 글이 오른쪽에 온다 */
    private readonly side: ChatSide,
    private readonly handlers: Handlers,
  ) {
    // 자판이 올라와 창이 작아지거나 창을 다시 열어도 마지막 글이 보이게 한다
    this.size = new ResizeObserver(() => this.atEnd && scrollBottom(chatView));
    this.size.observe(chatView);
    chatView.addEventListener('scroll', () => this.prevDialog());
  }

  stop() {
    this.size.disconnect();
  }

  /** 다른 대화를 보여 주기 전에 비운다 */
  reset() {
    this.rows.clear();
    this.chatView.replaceChildren();
    this.firstId = undefined;
    this.lastId = undefined;
    this.atEnd = true;
  }

  message({ messages, otherReadSeq, hasOlder }: Dialog) {
    const { chatView, side } = this;
    const last = messages.at(-1);
    const prevHeight = chatView.scrollHeight;
    const hasPrevDialog = this.firstId !== messages[0]?.id;
    const hasNew = this.lastId !== last?.id;
    this.firstId = messages[0]?.id;
    this.lastId = last?.id;
    this.hasOlder = hasOlder;

    const rows = groupMessages(messages, new Date());
    const doms = rows.flatMap((row) => {
      const { id, seq, status } = row.message;
      const read = seq !== undefined && seq <= otherReadSeq;
      const { day } = row;
      const saved = this.rows.get(id) ?? {
        container: contentsHTML.drawDialog(row, side),
        drawn: '',
      };
      const drawn = [status, row.time, row.last, read].join();
      if (saved.drawn !== drawn) {
        contentsHTML.drawTime(saved.container, row, side, read, () => this.handlers.resend(id));
        saved.drawn = drawn;
      }
      if (saved.bar?.textContent !== day)
        saved.bar = day ? contentsHTML.drawSystemMessage(day) : undefined;
      this.rows.set(id, saved);
      return saved.bar ? [saved.bar, saved.container] : [saved.container];
    });

    const ids = new Set(messages.map(({ id }) => id));
    [...this.rows.keys()].filter((id) => !ids.has(id)).forEach((id) => this.rows.delete(id));
    placeDoms(chatView, doms);

    if (hasPrevDialog && !this.atEnd) this.fixScrollIncrease(prevHeight);
    if (hasNew && last?.from === side) this.atEnd = true;
    if (hasNew && this.atEnd) scrollBottom(chatView);
  }

  /** 앞에 옛 글이 붙으면 늘어난 만큼 내려, 보던 글이 제자리에 있게 한다 */
  private fixScrollIncrease(prevHeight: number) {
    this.chatView.scrollTop += this.chatView.scrollHeight - prevHeight;
  }

  /** 맨 위에 가까워지면 그 앞의 글을 묻는다 */
  private prevDialog() {
    const { scrollHeight, scrollTop, clientHeight } = this.chatView;
    if (clientHeight === 0) return;
    this.atEnd = scrollHeight - scrollTop - clientHeight < NEAR_PX;
    if (this.hasOlder && scrollTop < NEAR_PX) void this.handlers.loadOlder();
  }
}
