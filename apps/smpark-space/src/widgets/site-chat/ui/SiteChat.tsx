'use client';

import { useEffect } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import { useChatManager } from '@/features/chat-manager';
import { SmpChat } from '@smpark/chat/react';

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
    <SmpChat
      url={url}
      clientId={clientId}
      title='SMPARK'
      subtitle='보통 하루 안에 답해요'
      greeting={'읽다가 막힌 곳이\n있나요?'}
      description={'로그인하지 않아도 물어볼 수 있어요.\n대화는 마지막 말에서 90일 뒤에 지워져요.'}
      avatar='/imgs/chat/smpark.webp'
      picture='/imgs/chat/flower.webp'
      starters={[
        /^\/topics\/[^/]+\/[^/]+/.test(pathname)
          ? '이 장에서 궁금한 게 있어요.'
          : '궁금한 게 있어요.',
        '틀린 내용을 찾았어요.',
      ]}
    />
  );
};
