import { webRequest } from './01-web-request/chapter';
import { tcpUdp } from './02-tcp-udp/chapter';
import { http } from './03-http/chapter';
import { httpsTls } from './04-https-tls/chapter';
import { cookieSessionToken } from './05-cookie-session-token/chapter';
import { corsBrowserSecurity } from './06-cors-browser-security/chapter';
import { cacheProxyLb } from './07-cache-proxy-lb/chapter';
import { layersPacket } from './08-layers-packet/chapter';
import { ipSubnetNat } from './09-ip-subnet-nat/chapter';
import { realtime } from './10-realtime/chapter';
import { apiStyles } from './11-api-styles/chapter';
import { networkSecurity } from './12-network-security/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  webRequest,
  tcpUdp,
  http,
  httpsTls,
  cookieSessionToken,
  corsBrowserSecurity,
  cacheProxyLb,
  layersPacket,
  ipSubnetNat,
  realtime,
  apiStyles,
  networkSecurity,
];

export const network: Topic = {
  slug: 'network',
  title: '네트워크',
  description: '브라우저와 서버가 데이터를 주고받는 과정. 백엔드·프론트엔드 면접 모두에 나온다.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
