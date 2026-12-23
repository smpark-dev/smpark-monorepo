'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

import type { SmpChat } from '@smpark/chat/widget';

interface IVisitorChatProps {
  url: string;
  clientId: string;
  /** 인사 아래에서 고를 수 있는 첫 문구 */
  starter: string;
}

type ChatService = InstanceType<SmpChat['setting']['chatService']>;

/**
 * 리소스 서버가 내려 주는 채팅창(smpchat)을 불러 단다. 다른 사이트가 쓰는 것과 같은 파일이다.
 * 화면은 채팅창이 스스로 그리므로, 여기서는 달고 떼고 글을 바꾸기만 한다.
 */
export const VisitorChat = ({ url, clientId, starter }: IVisitorChatProps) => {
  const [library, setLibrary] = useState<SmpChat>();
  const service = useRef<ChatService>(undefined);

  useEffect(() => {
    if (!library) return undefined;
    const chat = new library.setting.chatService(clientId, {
      title: 'SMPARK',
      subtitle: '보통 하루 안에 답해요',
      greeting: '읽다가 막힌 곳이\n있나요?',
      description: '로그인하지 않아도 물어볼 수 있어요.\n대화는 마지막 말에서 90일 뒤에 지워져요.',
      avatar: '/imgs/chat/smpark.webp',
      picture: '/imgs/chat/flower.webp',
    });
    chat.init();
    service.current = chat;
    return () => chat.logout();
  }, [library, clientId]);

  // 장을 읽는 중인지에 따라 첫 문구가 달라진다. 페이지를 옮겨도 채팅은 떼지 않는다
  useEffect(() => {
    service.current?.setContent({ starters: [starter, '틀린 내용을 찾았어요.'] });
  }, [library, clientId, starter]);

  return (
    <Script
      src={`${url}/smpChat/v1/chatService.js`}
      onReady={() => setLibrary((window as unknown as { smpChat: SmpChat }).smpChat)}
    />
  );
};
