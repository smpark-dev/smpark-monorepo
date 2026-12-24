'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

import { hasAccount } from '@/shared/study-api';

import { linkChatAccount } from '../api/linkChatAccount';
import { loadSmpChat } from '../api/loadSmpChat';
import { openChatSession } from '../api/openChatSession';

// 채팅 서버의 주소와, 그 서버에 등록한 이 사이트의 번호. 하나라도 없으면 채팅을 끈다
export type ChatServer = { url?: string; clientId?: string };

// 로그인했으면 답하는 사람에게 무엇이 보이는지 묻기 전에 알린다
const noticeOf = (provider?: string) => {
  if (provider === 'smpark') return '답하는 사람에게 smpark 아이디가 보여요.';
  if (hasAccount(provider)) return '답하는 사람에게 이름과 이메일은 보이지 않아요.';
  return '로그인하지 않아도 물어볼 수 있어요.';
};

const load = async (
  { url = '', clientId = '' }: ChatServer,
  signIn: () => void,
  { provider, account }: { provider?: string; account?: string },
) => {
  const { setting } = await loadSmpChat(url);
  const chat = new setting.chatService(clientId, {
    title: 'SMPARK',
    subtitle: '보통 하루 안에 답해요',
    greeting: '읽다가 막힌 곳이\n있나요?',
    description: `${noticeOf(provider)}\n대화는 마지막 말에서 90일 뒤에 지워져요.`,
    avatar: '/imgs/chat/smpark.webp',
    picture: '/imgs/chat/flower.webp',
    // 답하는 사람은 smpark 계정으로만 확인한다. 다른 로그인은 묻지 않고 방문자로 본다
    getToken: provider === 'smpark' ? openChatSession : async () => undefined,
    // 한 브라우저에서 계정을 바꿔도 앞 사람의 대화가 보이지 않게 한다.
    // 답이 왔다는 메일은 로그인한 사람만 받는다. 남의 주소를 적어 메일을 보내게 하지 못한다
    account,
    linkAccount: hasAccount(provider) ? linkChatAccount : undefined,
    signIn,
  });
  // 묻지 못했으면 undefined. 그래도 묻는 창은 쓸 수 있다
  const userType = await chat.start().catch(() => undefined);
  return { chat, userType };
};

/**
 * 이 사이트에 붙인 채팅과, 내가 묻는 사람인지 답하는 사람인지. 어디서 불러도 같은 채팅 하나를 돌려준다.
 * 화면에 달고 떼는 일은 모든 페이지에 있는 SiteChat이 맡는다.
 */
export const useChat = ({ url, clientId }: ChatServer) => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const provider = session && !session.error ? session.provider : undefined;
  const account = provider && `${provider}:${session?.user.id}`;
  const enabled = Boolean(url && clientId) && status !== 'loading';
  const { data, isPending, isError } = useQuery({
    queryKey: ['chat', account ?? 'visitor', provider, url, clientId],
    queryFn: () => load({ url, clientId }, () => router.push('/login'), { provider, account }),
    enabled,
    staleTime: Infinity,
    gcTime: Infinity,
    structuralSharing: false,
    retry: 1,
  });
  return {
    chat: data?.chat,
    isManager: data?.userType === 'manager',
    isChecking: status === 'loading' || (enabled && isPending),
    isError: isError || (data !== undefined && !data.userType),
  };
};
