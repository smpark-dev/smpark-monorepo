'use client';

import { useQuery } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

import { openChatSession } from '../api/openChatSession';

import type { Manager } from '@smpark/chat/manager';

type Library = typeof import('@smpark/chat/manager');
export type ChatManagement = Library & { manager: Manager };

// 관리자가 아니면 null. 관리자일 때만 답하는 화면의 코드를 내려받는다
const load = async (url: string): Promise<ChatManagement | null> => {
  let first = await openChatSession();
  if (!first) return null;
  const library = await import('@smpark/chat/manager');
  const manager = library.createManager({
    url,
    // 관리자인지 알아보며 받은 토큰을 처음 한 번 쓰고, 한 시간 뒤부터는 새로 받는다
    getToken: async () => {
      const token = first ?? (await openChatSession());
      first = undefined;
      return token;
    },
  });
  return { ...library, manager };
};

/**
 * 채팅에 답하는 사람인지와, 그때 쓰는 연결. 어디서 불러도 같은 연결 하나를 돌려준다.
 * 연결을 열고 닫는 일은 모든 페이지에 있는 SiteChat이 맡는다.
 */
export const useChatManager = (url?: string) => {
  const { data: session, status } = useSession();
  const isSmpark = session?.provider === 'smpark' && !session.error;
  const { data, isPending, isError } = useQuery({
    queryKey: ['chat-manager', session?.user.id, url],
    queryFn: () => load(url ?? ''),
    enabled: isSmpark && Boolean(url),
    staleTime: Infinity,
    gcTime: Infinity,
    structuralSharing: false,
    retry: 1,
  });
  const isAsking = isSmpark && Boolean(url) && isPending;
  return { chat: data ?? undefined, isError, isChecking: status === 'loading' || isAsking };
};
