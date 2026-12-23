import { useEffect, useRef, useState } from 'react';

import { needsReply } from '../../core';
import { Composer } from '../Composer';
import { BackIcon } from '../icons';
import { MessageList } from '../MessageList';
import { useReadWhenSeen } from '../useReadWhenSeen';
import { useVisibleHeight } from '../useVisibleHeight';

import type { ManagedRoom, Manager, ManagerState } from '../../core';
import type { ReactNode } from 'react';

type ConversationProps = {
  manager: Manager;
  thread: NonNullable<ManagerState['thread']>;
  room?: ManagedRoom;
  online: boolean;
  draft: string;
  onDraft: (draft: string) => void;
  onBack: () => void;
  renderPage: (page: string) => ReactNode;
};

export const Conversation = ({
  manager,
  thread,
  room,
  online,
  draft,
  onDraft,
  onBack,
  renderPage,
}: ConversationProps) => {
  const [problem, setProblem] = useState('');
  const viewRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const ready = thread.status === 'ready';
  useVisibleHeight(viewRef);
  useReadWhenSeen(manager, ready && online && (room?.unread ?? 0) > 0);

  useEffect(() => {
    // 손으로 만지는 기기에서는 열자마자 자판이 대화를 가리지 않게 한다
    const touch = window.matchMedia('(pointer: coarse)').matches;
    (touch ? viewRef.current : inputRef.current)?.focus({ preventScroll: true });
  }, []);

  const change = async (work: Promise<boolean>) => {
    setProblem('');
    if (!(await work)) setProblem('바꾸지 못했어요. 다시 눌러 주세요.');
  };

  return (
    <section
      ref={viewRef}
      className='smpchat-talk'
      aria-label={room ? `방문자 ${room.number}와의 대화` : '대화'}
      tabIndex={-1}
    >
      <div className='smpchat-talk-top'>
        <button type='button' className='smpchat-back' aria-label='목록으로' onClick={onBack}>
          <BackIcon />
        </button>
        {room && (
          <>
            <div className='smpchat-who'>
              <h2>방문자 {room.number}</h2>
              <p>보던 글: {renderPage(room.page)}</p>
            </div>
            {needsReply(room) && (
              <button
                type='button'
                className='smpchat-action'
                onClick={() => change(manager.finish(room.id))}
              >
                끝내기
              </button>
            )}
            <button
              type='button'
              className={`smpchat-action ${room.blocked ? '' : 'smpchat-danger'}`}
              onClick={() => change(manager.setBlocked(room.id, !room.blocked))}
            >
              {room.blocked ? '차단 풀기' : '차단'}
            </button>
          </>
        )}
      </div>
      {problem && (
        <p className='smpchat-problem' role='alert'>
          {problem}
        </p>
      )}
      {ready || thread.messages.length > 0 ? (
        <MessageList
          side='manager'
          messages={thread.messages}
          otherReadSeq={room?.visitorReadSeq ?? 0}
          hasOlder={thread.hasOlder}
          onOlder={manager.loadOlder}
          onResend={manager.resend}
        />
      ) : (
        <p className='smpchat-empty'>
          {thread.status === 'missing' ? '지워진 대화예요.' : '불러오는 중…'}
        </p>
      )}
      {thread.status !== 'missing' && (
        <Composer
          inputRef={inputRef}
          value={draft}
          onChange={onDraft}
          onSend={() => {
            if (manager.send(draft)) onDraft('');
          }}
        />
      )}
    </section>
  );
};
