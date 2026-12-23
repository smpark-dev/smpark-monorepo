import type { IncomingMessage } from 'http';

/**
 * 손님의 주소. 서버의 포트는 밖에 열려 있지 않고 Cloudflare만 들어오므로 이 머리말을 믿을 수 있다.
 * X-Forwarded-For의 맨 앞은 손님이 지어낼 수 있어 쓰지 않는다.
 * IPv6는 한 집이 아주 많은 주소를 가지므로 앞 네 덩어리(/64)로 묶는다.
 */
export const clientAddress = (req: IncomingMessage): string => {
  const header = req.headers['cf-connecting-ip'];
  const address = (Array.isArray(header) ? header[0] : header) || req.socket.remoteAddress || '';
  if (!address.includes(':') || address.startsWith('::ffff:')) return address;
  const [head, tail] = address.split('::');
  const front = head ? head.split(':') : [];
  const back = tail ? tail.split(':') : [];
  const zeros = Array<string>(Math.max(0, 8 - front.length - back.length)).fill('0');
  return [...front, ...(tail === undefined ? [] : zeros), ...back].slice(0, 4).join(':');
};
