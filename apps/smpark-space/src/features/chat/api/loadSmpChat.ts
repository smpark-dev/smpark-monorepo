import type { SmpChat } from '@smpark/chat/widget';

/**
 * 리소스 서버가 내려 주는 채팅(smpchat)을 불러온다. 다른 사이트가 쓰는 것과 같은 파일이다.
 * 한 번만 실행되고, 만드는 법을 window.smpChat에 남긴다.
 */
export const loadSmpChat = (url: string): Promise<SmpChat> =>
  new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${url}/smpChat/v1/chatService.js`;
    script.async = true;
    script.onload = () => resolve((window as unknown as { smpChat: SmpChat }).smpChat);
    script.onerror = () => {
      script.remove();
      reject(new Error('채팅 파일을 받지 못했습니다'));
    };
    document.head.append(script);
  });
