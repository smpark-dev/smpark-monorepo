'use client';

import { usePathname } from 'next/navigation';

import { SmpChat } from '@smpark/chat/react';

interface ISiteChatProps {
  url: string;
  clientId: string;
}

// 읽던 사람이 주인에게 묻는 채팅. 로그인하지 않아도 쓴다
export const SiteChat = ({ url, clientId }: ISiteChatProps) => {
  const isChapter = /^\/topics\/[^/]+\/[^/]+/.test(usePathname() ?? '');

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
        isChapter ? '이 장에서 궁금한 게 있어요.' : '궁금한 게 있어요.',
        '틀린 내용을 찾았어요.',
      ]}
    />
  );
};
