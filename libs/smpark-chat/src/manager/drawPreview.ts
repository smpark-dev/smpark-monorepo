import { needsReply } from '../core/createManager';
import { dayLabel, timeOf } from '../core/groupMessages';
import { createElement, placeDoms, setText } from '../ui/dom';
import { drawAlarm } from '../ui/drawAlarm';

import { visitorName } from './visitorName';

import type { ManagedRoom } from '../core/types';

// "3분 전"은 계속 바뀌어야 맞는 말이라 시각으로 적는다
const when = (sentAt: string) => {
  const date = new Date(sentAt);
  const day = dayLabel(date, new Date());
  return day === '오늘' ? timeOf(date) : day;
};

const createPreview = (roomId: string) => {
  const item = createElement('li', '');
  const container = createElement('button', 'smpChat__connect__container', { type: 'button' });
  const id = createElement('strong', '');
  const time = createElement('time', 'smpChat__connect__time');
  const content = createElement('span', 'smpChat__connect__content');
  const alarm = createElement('span', 'smpChat__message__alarm');
  const idLine = createElement('span', 'smpChat__connect__line');
  const contentLine = createElement('span', 'smpChat__connect__line');
  container.dataset.id = roomId;
  idLine.append(id, time);
  contentLine.append(content, alarm);
  container.append(idLine, contentLine);
  item.append(container);
  return { item, container, id, time, content, alarm };
};

/** 목록에 방마다 마지막 말을 보여 준다. 방마다 만든 것을 다시 쓰고 바뀐 글자만 고친다 */
export const createPreviewList = (connList: HTMLElement) => {
  const previews = new Map<string, ReturnType<typeof createPreview>>();

  const drawPreview = (room: ManagedRoom) => {
    const preview = previews.get(room.id) ?? createPreview(room.id);
    previews.set(room.id, preview);
    const { id, time, content, alarm } = preview;
    setText(id, visitorName(room));
    time.dateTime = room.lastMessageAt;
    setText(time, when(room.lastMessageAt));
    const blocked = room.blocked ? '차단함 · ' : '';
    setText(content, `${blocked}${room.lastFrom === 'manager' ? '나: ' : ''}${room.lastText}`);
    content.classList.toggle('smpChat__connect__waiting', needsReply(room));
    drawAlarm.icon(alarm, room.blocked ? 0 : room.unread, `안 읽은 글 ${room.unread}개`);
    return preview.item;
  };

  /** 열어 둔 방을 표시한다 */
  const effectSelect = (roomId?: string) =>
    previews.forEach(({ container }, id) => {
      if (id === roomId) container.setAttribute('aria-current', 'true');
      else container.removeAttribute('aria-current');
    });

  const draw = (rooms: readonly ManagedRoom[], roomId?: string) => {
    const root = connList.getRootNode() as ShadowRoot;
    const focused = root.activeElement;
    const shown = new Set(rooms.map(({ id }) => id));
    [...previews.keys()].filter((id) => !shown.has(id)).forEach((id) => previews.delete(id));
    placeDoms(connList, rooms.map(drawPreview));
    effectSelect(roomId);
    // 새 글이 와서 자리가 옮겨져도, 키보드로 고르던 방을 놓치지 않는다
    if (focused instanceof HTMLElement && focused !== root.activeElement) {
      focused.focus({ preventScroll: true });
    }
  };

  return { draw };
};
