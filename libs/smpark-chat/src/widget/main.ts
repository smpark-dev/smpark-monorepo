import { ChatService } from './ChatService';
import { readDataset } from './options';

// 리소스 서버가 /smpChat/v1/chatService.js 로 내려 주는 파일의 시작점
const smpChat = { setting: { chatService: ChatService } };

export type SmpChat = typeof smpChat;

Object.assign(window, { smpChat });

// data-client-id를 적었으면 바로 단다. 적지 않았으면 사이트가 원할 때 직접 만든다
const script = document.currentScript;
if (script instanceof HTMLScriptElement && 'clientId' in script.dataset) {
  const { clientId = '', domId, ...content } = script.dataset;
  const start = () => void new ChatService(clientId, readDataset(content)).init(domId);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}
