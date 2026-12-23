import { Fragment, useEffect, useLayoutEffect, useRef } from 'react';

import { groupMessages } from './groupMessages';
import { CheckIcon } from './icons';

import type { ChatMessage, ChatSide } from '../core';

const NEAR_PX = 80;

type MessageListProps = {
  /** 보는 사람. 이쪽이 쓴 글이 오른쪽에 온다 */
  side: ChatSide;
  messages: readonly ChatMessage[];
  /** 상대가 어디까지 읽었는지 */
  otherReadSeq: number;
  hasOlder: boolean;
  onOlder: () => void;
  onResend: (id: string) => void;
};

const Status = ({
  message,
  time,
  mine,
  read,
  onResend,
}: {
  message: ChatMessage;
  time: string;
  mine: boolean;
  read: boolean;
  onResend: () => void;
}) => {
  if (message.status === 'failed') {
    return (
      <span className='smpchat-meta smpchat-failed'>
        보내지 못했어요
        <button type='button' className='smpchat-resend' onClick={onResend}>
          다시 보내기
        </button>
      </span>
    );
  }
  if (message.status === 'sending') return <span className='smpchat-meta'>보내는 중</span>;
  return (
    <span className='smpchat-meta'>
      <time dateTime={message.sentAt}>{time}</time>
      {mine && (
        <>
          <CheckIcon read={read} />
          <span className='smpchat-hidden'>{read ? '읽음' : '보냄'}</span>
        </>
      )}
    </span>
  );
};

export const MessageList = ({
  side,
  messages,
  otherReadSeq,
  hasOlder,
  onOlder,
  onResend,
}: MessageListProps) => {
  const listRef = useRef<HTMLDivElement>(null);
  // 끝을 보고 있었는지. 위의 글을 읽는 중에 새 글이 와도 끌어내리지 않는다
  const atEnd = useRef(true);
  const height = useRef(0);
  const firstId = messages[0]?.id;
  const lastId = messages.at(-1)?.id;
  const lastIsMine = messages.at(-1)?.from === side;
  const shownFirst = useRef(firstId);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // 앞에 옛 글이 붙었으면 늘어난 만큼 내려, 보던 글이 제자리에 있게 한다
    if (shownFirst.current !== firstId && !atEnd.current) {
      list.scrollTop += list.scrollHeight - height.current;
    }
    shownFirst.current = firstId;
    height.current = list.scrollHeight;
  }, [firstId, messages]);

  useLayoutEffect(() => {
    if (lastIsMine) atEnd.current = true;
    if (atEnd.current) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [lastId, lastIsMine]);

  // 자판이 올라와 창이 작아져도 마지막 글이 보이게 한다
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const observer = new ResizeObserver(() => {
      if (atEnd.current) list.scrollTo({ top: list.scrollHeight });
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    atEnd.current = list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_PX;
    if (hasOlder && list.scrollTop < NEAR_PX) onOlder();
  };

  return (
    <div
      ref={listRef}
      className='smpchat-list'
      role='log'
      aria-label='대화'
      tabIndex={0}
      onScroll={onScroll}
    >
      {groupMessages(messages, new Date()).map(({ message, day, time, last }) => (
        <Fragment key={message.id}>
          {day && <p className='smpchat-day'>{day}</p>}
          <div
            className={`smpchat-row ${message.from === side ? 'smpchat-mine' : ''} ${last ? 'smpchat-last' : ''}`}
          >
            <p className='smpchat-bubble'>{message.text}</p>
            {last && (
              <Status
                message={message}
                time={time}
                mine={message.from === side}
                read={message.seq !== undefined && message.seq <= otherReadSeq}
                onResend={() => onResend(message.id)}
              />
            )}
          </div>
        </Fragment>
      ))}
    </div>
  );
};
