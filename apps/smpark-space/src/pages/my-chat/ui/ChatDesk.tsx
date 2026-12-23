'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { useChat } from '@/features/chat';

import type { ChatServer } from '@/features/chat';

interface IChatDeskProps extends ChatServer {
  // 방문자가 보던 주소 → "네트워크 3장"
  chapterTitles: Record<string, string>;
}

const TEXT = 'p-8 leading-7 text-muted break-keep';

// 열어 둔 방을 주소(?room=)에 적는다. 새로고침해도 그대로이고, 휴대폰의 뒤로 가기가 목록으로 간다
const useRoomInAddress = () => {
  const [roomId, setRoomId] = useState<string>();
  useEffect(() => {
    const read = () =>
      setRoomId(new URLSearchParams(window.location.search).get('room') || undefined);
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  const select = useCallback((next?: string) => {
    window.history.pushState(null, '', next ? `?room=${encodeURIComponent(next)}` : '/my/chat');
    setRoomId(next);
  }, []);
  return [roomId, select] as const;
};

export const ChatDesk = ({ chapterTitles, ...server }: IChatDeskProps) => {
  const { chat, isManager, isChecking, isError } = useChat(server);
  const [roomId, select] = useRoomInAddress();
  const place = useRef<HTMLDivElement>(null);

  // 화면은 채팅 라이브러리가 그린다. 여기서는 자리를 내주고, 떠날 때 돌려받는다
  useEffect(() => {
    if (!chat || !isManager || !place.current) return undefined;
    chat.setManager({
      place: place.current,
      onJoin: select,
      pageTitle: (page) => chapterTitles[page] ?? page,
    });
    return () => chat.setManager({ place: undefined, onJoin: undefined, roomId: undefined });
  }, [chat, isManager, select, chapterTitles]);

  useEffect(() => {
    if (isManager) chat?.setManager({ roomId });
  }, [chat, isManager, roomId]);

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
