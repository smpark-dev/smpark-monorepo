'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import './launcher.css';

import { createRoomStorage } from '../core/roomStorage';

import { ChatIcon } from './icons';
import { useChatState } from './useChatState';

import type { Chat } from '../core';
import type { ChatPanelContent } from './content';
import type { CSSProperties } from 'react';

type Runtime = { chat: Chat } & Pick<typeof import('./runtime'), 'ChatPanel' | 'watchPage'>;

export type SmpChatProps = ChatPanelContent & {
  /** 채팅 서버의 주소(예: https://api.example.com) */
  url: string;
  /** 어느 사이트의 채팅인지 */
  clientId: string;
  position?: 'right' | 'left';
  /** 화면 끝에서 떨어진 거리(px) */
  offset?: number;
  /** 단추의 글자 */
  label?: string;
};

const Unread = ({ chat }: { chat: Chat }) => {
  const { unread } = useChatState(chat);
  if (unread === 0) return null;
  return (
    <span className='smpchat-count'>
      <span className='smpchat-hidden'>{`, 안 읽은 답 ${unread}개`}</span>
      <span aria-hidden='true'>{unread > 99 ? '99+' : unread}</span>
    </span>
  );
};

/** 화면 구석의 단추와 채팅창. 처음에는 단추만 내려받고, 나머지는 필요할 때 받는다 */
export const SmpChat = ({
  url,
  clientId,
  position = 'right',
  offset = 24,
  label = '질문하기',
  ...content
}: SmpChatProps) => {
  const [open, setOpen] = useState(false);
  const [runtime, setRuntime] = useState<Runtime>();
  const [failed, setFailed] = useState(false);
  const loading = useRef<Promise<void>>(undefined);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const load = useCallback(() => {
    loading.current ??= import('./runtime')
      .then(({ createChat, ChatPanel, watchPage }) => {
        setRuntime({ chat: createChat({ url, clientId }), ChatPanel, watchPage });
      })
      .catch(() => {
        // 인터넷이 끊겼을 때. 다시 누르면 다시 받는다
        loading.current = undefined;
        setFailed(true);
        setOpen(false);
      });
  }, [url, clientId]);

  // 나눈 대화가 있으면 창을 열지 않아도 연결해 답이 왔는지 알린다
  useEffect(() => {
    if (createRoomStorage(clientId).read()) load();
  }, [clientId, load]);

  useEffect(() => runtime?.watchPage(runtime.chat), [runtime]);

  // 닫으면 연 단추로 돌아간다. 키보드로 쓰는 사람이 자리를 잃지 않는다
  useEffect(() => {
    if (wasOpen.current && !open) launcherRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  const shown = open && runtime;
  return (
    <div
      className='smpchat'
      data-position={position}
      style={{ '--_offset': `${offset}px` } as CSSProperties}
    >
      {shown && (
        <runtime.ChatPanel {...content} chat={runtime.chat} onClose={() => setOpen(false)} />
      )}
      <button
        ref={launcherRef}
        type='button'
        className='smpchat-launcher'
        hidden={Boolean(shown)}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-busy={open && !runtime}
        onPointerEnter={load}
        onClick={() => {
          setFailed(false);
          load();
          setOpen(true);
        }}
      >
        <ChatIcon />
        <span className='smpchat-label'>{failed ? '다시 눌러 주세요' : label}</span>
        {runtime && <Unread chat={runtime.chat} />}
      </button>
    </div>
  );
};
