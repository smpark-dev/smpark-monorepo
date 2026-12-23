'use client';

import Link from 'next/link';

import { useChat } from '../model/useChat';

import type { ChatServer } from '../model/useChat';

// "내 기록"에서 답하는 화면으로 가는 길. 답하는 사람에게만 보인다
export const ChatManagerLink = (server: ChatServer) => {
  const { isManager } = useChat(server);
  if (!isManager) return null;

  return (
    <Link
      href='/my/chat'
      className='mb-8 block rounded-2xl border border-primary/50 bg-primary/10 p-5 hover:border-primary'
    >
      <span className='text-lg font-bold'>받은 질문</span>
      <span className='mt-1 block text-[15px] leading-7 text-body break-keep'>
        방문자가 남긴 질문에 답합니다. 나에게만 보입니다.
      </span>
    </Link>
  );
};
