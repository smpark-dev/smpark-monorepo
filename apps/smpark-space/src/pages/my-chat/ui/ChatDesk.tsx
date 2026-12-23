'use client';

import { useEffect, useState } from 'react';

import { useChatManager } from '@/features/chat-manager';

interface IChatDeskProps {
  url?: string;
  // 방문자가 보던 주소 → "네트워크 3장"
  chapterTitles: Record<string, string>;
}

const TEXT = 'p-8 leading-7 text-muted break-keep';

// 열어 둔 방을 주소(?room=)에 적는다. 새로고침해도 그대로이고, 휴대폰의 뒤로 가기가 목록으로 간다
const useRoomInAddress = () => {
  const [roomId, setRoomId] = useState<string>();
  useEffect(() => {
    const read = () =>
      setRoomId(new URLSearchParams(window.location.search).get('room') ?? undefined);
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  const select = (next?: string) => {
    window.history.pushState(null, '', next ? `?room=${encodeURIComponent(next)}` : '/my/chat');
    setRoomId(next);
  };
  return [roomId, select] as const;
};

export const ChatDesk = ({ url, chapterTitles }: IChatDeskProps) => {
  const { chat, isChecking, isError } = useChatManager(url);
  const [roomId, select] = useRoomInAddress();

  if (isChecking) return <p className={TEXT}>불러오는 중…</p>;
  if (isError) {
    return (
      <p role='alert' className={TEXT}>
        채팅 서버에 닿지 못했어요. 잠시 뒤에 새로고침해 주세요.
      </p>
    );
  }
  if (!chat) return <p className={TEXT}>채팅에 답하는 사람만 볼 수 있어요.</p>;

  return (
    <chat.ChatManager
      manager={chat.manager}
      roomId={roomId}
      onSelect={select}
      renderPage={(page) => (
        <a href={page} target='_blank' rel='noreferrer'>
          {chapterTitles[page] ?? page}
        </a>
      )}
    />
  );
};
