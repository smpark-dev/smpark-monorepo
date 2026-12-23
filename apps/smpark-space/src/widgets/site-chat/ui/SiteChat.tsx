'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useChatManager } from '@/features/chat-manager';

import { VisitorChat } from './VisitorChat';

interface ISiteChatProps {
  url: string;
  clientId: string;
}

const DESK = '/my/chat';

/**
 * 모든 페이지 구석의 채팅. 읽던 사람에게는 묻는 창이, 답하는 사람에게는 답할 것의 수가 보인다.
 * 답하는 사람의 연결은 여기서 열고 닫는다. 상담 화면(/my/chat)도 이 연결을 함께 쓴다.
 */
export const SiteChat = ({ url, clientId }: ISiteChatProps) => {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const { chat, isChecking } = useChatManager(url);

  useEffect(() => chat?.watchPage(chat.manager), [chat]);

  if (chat) {
    if (pathname === DESK) return null;
    return (
      <chat.ManagerButton
        manager={chat.manager}
        href={DESK}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          router.push(DESK);
        }}
      />
    );
  }
  // 누구인지 알기 전에 보이면 단추가 바뀌며 깜빡인다
  if (isChecking) return null;

  return (
    <VisitorChat
      url={url}
      clientId={clientId}
      starter={
        /^\/topics\/[^/]+\/[^/]+/.test(pathname)
          ? '이 장에서 궁금한 게 있어요.'
          : '궁금한 게 있어요.'
      }
    />
  );
};
