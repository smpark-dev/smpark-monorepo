import { useState } from 'react';

import { needsReply } from '../core';
import { dayLabel, timeOf } from '../core/groupMessages';

import { Count } from './Count';

import type { ManagedRoom } from '../core';

type RoomListProps = {
  rooms: readonly ManagedRoom[];
  loaded: boolean;
  roomId?: string;
  onSelect: (roomId: string) => void;
};

// "3분 전"은 계속 바뀌어야 맞는 말이라 시각으로 적는다
const when = (sentAt: string) => {
  const date = new Date(sentAt);
  const day = dayLabel(date, new Date());
  return day === '오늘' ? timeOf(date) : day;
};

const Room = ({
  room,
  current,
  onSelect,
}: {
  room: ManagedRoom;
  current: boolean;
  onSelect: () => void;
}) => (
  <li>
    <button
      type='button'
      className='smpChat__connect__container'
      aria-current={current || undefined}
      onClick={onSelect}
    >
      <span className='smpChat__connect__line'>
        <strong>방문자 {room.number}</strong>
        <time dateTime={room.lastMessageAt}>{when(room.lastMessageAt)}</time>
      </span>
      <span className='smpChat__connect__line'>
        <span
          className={`smpChat__connect__content ${needsReply(room) ? 'smpChat__connect__waiting' : ''}`}
        >
          {room.blocked && '차단함 · '}
          {room.lastFrom === 'manager' && '나: '}
          {room.lastText}
        </span>
        {room.unread > 0 && !room.blocked && (
          <Count value={room.unread} label={`안 읽은 글 ${room.unread}개`} />
        )}
      </span>
    </button>
  </li>
);

export const RoomList = ({ rooms, loaded, roomId, onSelect }: RoomListProps) => {
  const [onlyWaiting, setOnlyWaiting] = useState(false);
  const waiting = rooms.filter(needsReply);
  // 답하거나 끝내자마자 목록에서 사라지면 어디까지 했는지 잃는다. 보고 있는 방은 남긴다
  const shown = onlyWaiting
    ? rooms.filter((room) => needsReply(room) || room.id === roomId)
    : rooms;

  return (
    <div className='smpChat__section__connect'>
      <div className='smpChat__connect__navbar'>
        <h1>상담</h1>
        <div className='smpChat__connect__filter' role='group' aria-label='보여 줄 대화'>
          <button type='button' aria-pressed={!onlyWaiting} onClick={() => setOnlyWaiting(false)}>
            전체
          </button>
          <button type='button' aria-pressed={onlyWaiting} onClick={() => setOnlyWaiting(true)}>
            답할 것{waiting.length > 0 && ` ${waiting.length}`}
          </button>
        </div>
      </div>
      {shown.length > 0 ? (
        <ul className='smpChat__connect__list' aria-label='대화 목록'>
          {shown.map((room) => (
            <Room
              key={room.id}
              room={room}
              current={room.id === roomId}
              onSelect={() => onSelect(room.id)}
            />
          ))}
        </ul>
      ) : (
        <p className='smpChat__dialog__empty'>
          {!loaded && '불러오는 중…'}
          {loaded && (onlyWaiting ? '답할 것이 없어요.' : '아직 말을 건 사람이 없어요.')}
        </p>
      )}
    </div>
  );
};
