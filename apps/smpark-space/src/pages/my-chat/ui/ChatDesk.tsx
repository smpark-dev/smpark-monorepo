'use client';

import { useEffect, useRef } from 'react';

import { useChat } from '@/features/chat';

import type { ChatServer } from '@/features/chat';

interface IChatDeskProps extends ChatServer {
  // 방문자가 보던 주소 → "네트워크 3장"
  chapterTitles: Record<string, string>;
}

const TEXT = 'p-8 leading-7 text-muted break-keep';

const roomInAddress = () => new URLSearchParams(window.location.search).get('room') || undefined;

export const ChatDesk = ({ chapterTitles, ...server }: IChatDeskProps) => {
  const { chat, isManager, isChecking, isError } = useChat(server);
  const place = useRef<HTMLDivElement>(null);

  // 화면은 채팅 라이브러리가 그린다. 여기서는 자리를 내주고, 떠날 때 돌려받는다
  useEffect(() => {
    if (!chat || !isManager || !place.current) return undefined;
    // 열어 둔 방은 주소(?room=)에 적는다. 새로고침해도 그대로이고, 휴대폰의 뒤로 가기가 목록으로 간다.
    // 방을 React 상태로 또 기억하지 않는다. 두 곳에 두면 빨리 오갈 때 주소와 화면이 어긋난다
    const read = () => chat.setManager({ roomId: roomInAddress() });
    chat.setManager({
      place: place.current,
      onJoin: (roomId) =>
        window.history.pushState(
          null,
          '',
          roomId ? `?room=${encodeURIComponent(roomId)}` : '/my/chat',
        ),
      pageTitle: (page) => chapterTitles[page] ?? page,
    });
    read();
    window.addEventListener('popstate', read);
    return () => {
      window.removeEventListener('popstate', read);
      chat.setManager({ place: undefined, onJoin: undefined, roomId: undefined });
    };
  }, [chat, isManager, chapterTitles]);

  if (isManager) return <div ref={place} className='h-full' />;
  if (isChecking) return <p className={TEXT}>불러오는 중…</p>;
  if (isError) {
    return (
      <p role='alert' className={TEXT}>
        채팅 서버에 닿지 못했어요. 잠시 뒤에 새로고침해 주세요.
      </p>
    );
  }
  return <p className={TEXT}>채팅에 답하는 사람만 볼 수 있어요.</p>;
};
