import { useEffect, useId, useRef, useState } from 'react';

import './panel.css';

import { Composer } from './Composer';
import { CloseIcon } from './icons';
import { MessageList } from './MessageList';
import { useChatState } from './useChatState';
import { useVisibleHeight } from './useVisibleHeight';

import type { Chat, Connection } from '../core';
import type { ChatPanelContent } from './content';

type ChatPanelProps = ChatPanelContent & { chat: Chat; onClose: () => void };

// 잠깐 끊겼다 이어지는 것까지 알리면 글자가 깜빡인다
const NOTICE_DELAY_MS = 1_500;

const useDisconnected = (connection: Connection) => {
  const [late, setLate] = useState(false);
  const down = connection === 'connecting' || connection === 'waiting';
  useEffect(() => {
    if (!down) return undefined;
    const timer = setTimeout(() => setLate(true), NOTICE_DELAY_MS);
    return () => {
      clearTimeout(timer);
      setLate(false);
    };
  }, [down]);
  return down && late;
};

export const ChatPanel = ({
  chat,
  onClose,
  title,
  subtitle,
  greeting,
  description,
  avatar,
  picture,
  starters = [],
}: ChatPanelProps) => {
  const state = useChatState(chat);
  const { messages, unread, connection, blocked } = state;
  const [draft, setDraft] = useState('');
  const panelRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const titleId = useId();
  const disconnected = useDisconnected(connection);
  useVisibleHeight(panelRef);

  useEffect(() => {
    // 손으로 만지는 기기에서는 열자마자 자판이 화면을 가리지 않게 창으로만 옮긴다
    const touch = window.matchMedia('(pointer: coarse)').matches;
    (touch ? panelRef.current : inputRef.current)?.focus({ preventScroll: true });
  }, []);

  // 창이 열려 있는 동안 온 답은 읽은 것이다. 다른 탭을 보고 있으면 돌아왔을 때 읽는다
  useEffect(() => {
    if (unread === 0 || connection !== 'online') return undefined;
    const read = () => {
      if (document.visibilityState === 'visible') chat.markRead();
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [chat, unread, connection]);

  const send = () => {
    if (chat.send(draft)) setDraft('');
  };
  const pick = (starter: string) => {
    setDraft(`${starter} `);
    inputRef.current?.focus();
  };

  return (
    <section
      ref={panelRef}
      className='smpchat-panel'
      role='dialog'
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) onClose();
      }}
    >
      <div className='smpchat-header'>
        {avatar && <img className='smpchat-avatar' src={avatar} alt='' width='44' height='44' />}
        <div>
          <h2 id={titleId} className='smpchat-title'>
            {title}
          </h2>
          <p className='smpchat-subtitle' role='status'>
            {disconnected ? '다시 연결하고 있어요' : subtitle}
          </p>
        </div>
        <button type='button' className='smpchat-close' aria-label='채팅 닫기' onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      {messages.length > 0 ? (
        <MessageList chat={chat} state={state} />
      ) : (
        <div className='smpchat-welcome'>
          {picture && <img src={picture} alt='' width='44' height='44' />}
          <div>
            <p className='smpchat-greeting'>{greeting}</p>
            <p className='smpchat-description'>{description}</p>
          </div>
          {starters.length > 0 && (
            <ul className='smpchat-starters'>
              {starters.map((starter) => (
                <li key={starter}>
                  <button type='button' onClick={() => pick(starter)}>
                    {starter}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {blocked ? (
        <p className='smpchat-blocked' role='status'>
          이 대화에는 더 보낼 수 없어요.
        </p>
      ) : (
        <Composer inputRef={inputRef} value={draft} onChange={setDraft} onSend={send} />
      )}
    </section>
  );
};
