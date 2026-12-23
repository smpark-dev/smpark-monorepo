'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { useChat } from '@/features/chat';

interface ISiteChatProps {
  url: string;
  clientId: string;
}

const DESK = '/my/chat';

/**
 * 모든 페이지 구석의 채팅. 읽던 사람에게는 묻는 창이, 답하는 사람에게는 답할 것의 수와 답하는 창이 보인다.
 * 화면은 채팅 라이브러리가 스스로 그린다. 여기서는 달고 떼고, 페이지에 맞춰 글을 바꾸기만 한다.
 */
export const SiteChat = ({ url, clientId }: ISiteChatProps) => {
  const pathname = usePathname() ?? '';
  const router = useRouter();
  const { chat } = useChat({ url, clientId });
  const isChapter = /^\/topics\/[^/]+\/[^/]+/.test(pathname);

  useEffect(() => {
    if (!chat) return undefined;
    void chat.init();
    return () => chat.logout();
  }, [chat]);

  // 답하는 화면을 닫으면 보던 페이지로 돌아간다. 주소로 바로 들어왔으면 "내 기록"으로 간다
  const lastPage = useRef('/my');
  useEffect(() => {
    if (pathname !== DESK) lastPage.current = pathname;
  }, [pathname]);

  useEffect(() => {
    chat?.setManager({ onClose: () => router.push(lastPage.current) });
  }, [chat, router]);

  // 장을 읽는 중인지에 따라 첫 문구가 달라진다. 페이지를 옮겨도 채팅은 떼지 않는다
  useEffect(() => {
    const starter = isChapter ? '이 장에서 궁금한 게 있어요.' : '궁금한 게 있어요.';
    chat?.setContent({ starters: [starter, '틀린 내용을 찾았어요.'] });
  }, [chat, isChapter]);

  return null;
};
