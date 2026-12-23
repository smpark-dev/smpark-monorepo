import { createManager, needsReply } from '../core/createManager';
import { watchPage } from '../core/watchPage';
import { DialogView } from '../ui/DialogView';
import { checkPlatform, createElement, setText } from '../ui/dom';
import { drawAlarm } from '../ui/drawAlarm';
import { messageSend, setMessage } from '../ui/messageSend';
import { resize } from '../ui/resize';
import { toggleChatView } from '../ui/toggleChatView';
import { watchDisconnect } from '../ui/watchDisconnect';

import { drawManagerHTML } from './drawManagerHTML';
import { createPreviewList } from './drawPreview';

import type { ManagedRoom, Manager, ManagerOptions, ManagerState } from '../core';
import type { ManagerDom } from './drawManagerHTML';

/** 답하는 사람의 화면을 붙이는 사이트가 정하는 것 */
export type ManagerView = {
  /** 답하는 화면을 따로 둔 사이트의 그 주소. 적지 않으면 단추가 창을 연다 */
  href?: string;
  /** 새로고침하지 않고 href로 옮기는 사이트에서 쓴다 */
  onMove?: () => void;
  /** 답하는 화면을 채워 넣을 자리. 비우면 화면 구석의 단추로 돌아간다 */
  place?: HTMLElement;
  /** 열어 둘 방. 주소에 적어 두면 새로고침과 뒤로 가기가 그대로 된다 */
  roomId?: string;
  onJoin?: (roomId?: string) => void;
  /** 방문자가 보던 주소를 알아보기 쉬운 말로 바꾼다 */
  pageTitle?: (page: string) => string;
};

/** 사이트에 서버가 없어 채팅이 직접 맡은 로그인. 사이트가 getToken을 주면 없다 */
export type ManagerAccount = { login: () => void; logout: () => void };

/** 답하는 사람의 채팅. 연결과 저장은 core가, 여기서는 그리고 누른 것을 전한다 */
export class ChatManager {
  readonly dom: ManagerDom;
  private readonly manager: Manager;
  private readonly preview;
  private readonly dialogView: DialogView;
  private readonly cleanups: (() => void)[] = [];
  // 쓰다 만 답은 방마다 남겨 둔다. 다른 사람에게 잘못 보내지 않게 한다
  private readonly drafts = new Map<string, string>();
  private roomId?: string;
  private onlyWaiting = false;
  private parent = document.body;

  constructor(
    options: ManagerOptions,
    private view: ManagerView = {},
    private readonly account?: ManagerAccount,
  ) {
    this.manager = createManager(options);
    this.dom = drawManagerHTML(view.href);
    this.preview = createPreviewList(this.dom.connList);
    this.dialogView = new DialogView(this.dom.chatView, 'manager', this.manager);
  }

  init(parent: HTMLElement) {
    const { dom, manager } = this;
    this.parent = parent;
    parent.append(dom.host);
    this.iconClick();
    this.clickPreview();
    this.clickDialog();
    dom.account.addEventListener('click', () =>
      manager.getState().denied ? this.account?.login() : this.account?.logout(),
    );
    messageSend(dom, manager.send);
    dom.message.addEventListener('input', () => {
      if (this.roomId) this.drafts.set(this.roomId, dom.message.value);
    });

    const disconnect = watchDisconnect((disconnected) =>
      setText(dom.connectState, this.connectText(disconnected)),
    );
    const draw = () => {
      disconnect.connect(manager.getState().connection);
      this.draw();
    };
    const observe = () => this.observe();
    document.addEventListener('visibilitychange', observe);
    this.cleanups.push(
      manager.subscribe(draw),
      () => disconnect.stop(),
      () => this.dialogView.stop(),
      () => document.removeEventListener('visibilitychange', observe),
      resize(dom.layout, 767, () => (this.isPage() ? this.roomId !== undefined : this.isActive())),
      watchPage(manager),
    );
    this.setView(this.view);
    draw();
  }

  logout() {
    this.cleanups.forEach((cleanup) => cleanup());
    this.dom.host.remove();
  }

  /** 자리, 열어 둘 방, 부를 함수를 바꾼다. 적은 것만 바뀐다 */
  setView(view: ManagerView) {
    this.view = { ...this.view, ...view };
    if ('place' in view) this.changeManagerView(view.place);
    if ('roomId' in view) this.joinRoom(view.roomId);
  }

  /*****************************  화면의 자리  *****************************/
  private isPage() {
    return this.view.place !== undefined;
  }

  private isActive() {
    return this.dom.section.classList.contains('smp_active');
  }

  /** 사이트가 내준 자리를 채우거나, 구석의 단추로 돌아간다 */
  private changeManagerView(place?: HTMLElement) {
    const { host, section, icon } = this.dom;
    if (place) host.dataset.view = 'page';
    else delete host.dataset.view;
    section.classList.remove('smp_active');
    icon.classList.remove('smp_active');
    (place ?? this.parent).append(host);
    this.observe();
  }

  private iconClick() {
    const { dom } = this;
    if (!this.view.href) {
      dom.section.setAttribute('role', 'dialog');
      toggleChatView(dom, () => {
        setMessage(dom.message, dom.message.value);
        this.focusDialog();
        this.observe();
      });
      return;
    }
    dom.icon.addEventListener('click', (e) => {
      // 새 탭으로 여는 것은 브라우저에 맡긴다
      const { metaKey, ctrlKey, shiftKey } = e as MouseEvent;
      if (!this.view.onMove || metaKey || ctrlKey || shiftKey) return;
      e.preventDefault();
      this.view.onMove();
    });
  }

  /*****************************  방 고르기  *****************************/
  private clickPreview() {
    const { connList, filterAll, filterWaiting } = this.dom;
    // 방마다 듣지 않고 목록에서 한 번만 듣는다(이벤트 위임)
    connList.addEventListener('click', ({ target }) => {
      const container = (target as Element).closest<HTMLElement>('.smpChat__connect__container');
      if (!container || container.dataset.id === this.roomId) return;
      this.joinRoom(container.dataset.id);
      this.view.onJoin?.(this.roomId);
    });
    const show = (onlyWaiting: boolean) => {
      this.onlyWaiting = onlyWaiting;
      this.draw();
    };
    filterAll.addEventListener('click', () => show(false));
    filterWaiting.addEventListener('click', () => show(true));
  }

  private clickDialog() {
    const { goback, finish, block, problem } = this.dom;
    goback.addEventListener('click', () => this.leaveRoom());
    finish.addEventListener('click', () => this.change((room) => this.manager.finish(room.id)));
    block.addEventListener('click', () =>
      this.change((room) => this.manager.setBlocked(room.id, !room.blocked)),
    );
    problem.hidden = true;
  }

  private joinRoom(roomId?: string) {
    if (roomId === this.roomId) return;
    const { dialog, message, problem } = this.dom;
    this.roomId = roomId;
    this.dialogView.reset();
    problem.hidden = true;
    dialog.classList.toggle('view', roomId !== undefined);
    this.manager.open(roomId);
    if (!roomId) return;
    setMessage(message, this.drafts.get(roomId) ?? '');
    if (this.isPage() || this.isActive()) this.focusDialog();
  }

  /** 대화를 닫고 목록으로 돌아간다 */
  private leaveRoom() {
    this.joinRoom(undefined);
    this.view.onJoin?.(undefined);
  }

  private focusDialog() {
    const { dialog, message, footer, section } = this.dom;
    const dialogDom = this.roomId ? dialog : section;
    // 손으로 만지는 기기에서는 열자마자 자판이 대화를 가리지 않게 한다
    const target = checkPlatform() || footer.hidden ? dialogDom : message;
    target.focus({ preventScroll: true });
  }

  private async change(work: (room: ManagedRoom) => Promise<boolean>) {
    const room = this.findRoom();
    if (!room) return;
    const { problem } = this.dom;
    problem.hidden = true;
    const changed = await work(room);
    if (changed || room.id !== this.roomId) return;
    problem.textContent = '바꾸지 못했어요. 다시 눌러 주세요.';
    problem.hidden = false;
  }

  private findRoom() {
    return this.manager.getState().rooms.find(({ id }) => id === this.roomId);
  }

  private connectText(disconnected: boolean) {
    if (disconnected) return '다시 연결하고 있어요';
    return this.manager.getState().denied ? '로그인이 끝났어요' : '';
  }

  /*****************************  그리기  *****************************/
  private draw() {
    const state = this.manager.getState();
    this.connect(state);
    this.dialog(state);
    this.observe();
  }

  private connect({ rooms, loaded, denied }: ManagerState) {
    const { account, alarm, waiting, filterAll, filterWaiting, connList, connEmpty } = this.dom;
    const count = rooms.filter(needsReply).length;
    account.hidden = !this.account;
    setText(account, denied ? '다시 로그인' : '로그아웃');
    drawAlarm.icon(alarm, count, `, 답할 것 ${count}개`);
    setText(waiting, count > 0 ? `답을 기다리는 대화 ${count}개` : '');
    setText(filterWaiting, count > 0 ? `답할 것 ${count}` : '답할 것');
    filterAll.setAttribute('aria-pressed', String(!this.onlyWaiting));
    filterWaiting.setAttribute('aria-pressed', String(this.onlyWaiting));

    // 답하거나 끝내자마자 목록에서 사라지면 어디까지 했는지 잃는다. 보고 있는 방은 남긴다
    const shown = this.onlyWaiting
      ? rooms.filter((room) => needsReply(room) || room.id === this.roomId)
      : rooms;
    this.preview.draw(shown, this.roomId);
    connList.hidden = shown.length === 0;
    connEmpty.hidden = shown.length > 0;
    const empty = this.onlyWaiting ? '답할 것이 없어요.' : '아직 말을 건 사람이 없어요.';
    setText(connEmpty, loaded ? empty : '불러오는 중…');
  }

  private dialog({ thread, denied }: ManagerState) {
    const { dialogNav, chatView, dialogEmpty, footer } = this.dom;
    const room = this.findRoom();
    const isMissing = thread?.status === 'missing';
    const messages = thread?.messages ?? [];
    const isShown = thread !== undefined && (thread.status === 'ready' || messages.length > 0);
    dialogNav.hidden = !thread;
    // 로그인이 끝나면 보낼 수 없다. 써도 사라질 글을 쓰지 않게 한다
    footer.hidden = !thread || isMissing || denied;
    chatView.hidden = !isShown;
    dialogEmpty.hidden = isShown;
    if (!thread) setText(dialogEmpty, '왼쪽에서 대화를 골라 주세요.');
    else setText(dialogEmpty, isMissing ? '지워진 대화예요.' : '불러오는 중…');
    if (isShown) {
      const otherReadSeq = room?.visitorReadSeq ?? 0;
      this.dialogView.message({ messages, otherReadSeq, hasOlder: thread.hasOlder });
    }
    this.navInfo(room);
  }

  private navInfo(room?: ManagedRoom) {
    const { dialog, navName, navPage, finish, block } = this.dom;
    finish.hidden = !room || !needsReply(room);
    block.hidden = !room;
    setText(navName, room ? `방문자 ${room.number}` : '');
    dialog.setAttribute('aria-label', room ? `방문자 ${room.number}와의 대화` : '대화');
    setText(block, room?.blocked ? '차단 풀기' : '차단');
    block.classList.toggle('smpChat__dialog__danger', !room?.blocked);

    const title = room && (this.view.pageTitle?.(room.page) ?? room.page);
    const text = room ? `보던 글: ${title}` : '';
    if (navPage.textContent === text) return;
    navPage.replaceChildren();
    if (!room || !title) return;
    // 주소는 방문자가 보낸 값이라, 이 사이트의 주소일 때만 누를 수 있게 한다
    const url = new URL(room.page, window.location.origin);
    const link = createElement('a', '', { target: '_blank', rel: 'noreferrer' });
    link.textContent = title;
    if (url.origin === window.location.origin) link.href = url.href;
    navPage.append('보던 글: ', link);
  }

  /** 대화를 화면으로 보고 있을 때만 읽었다고 알린다. 다른 탭을 보고 있으면 돌아왔을 때 알린다 */
  private observe() {
    if (!this.roomId || !(this.isPage() || this.isActive())) return;
    if (document.visibilityState === 'visible') this.manager.markRead();
  }
}
