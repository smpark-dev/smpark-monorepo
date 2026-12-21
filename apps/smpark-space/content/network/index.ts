import { webRequest } from './01-web-request/chapter';
import { tcpUdp } from './02-tcp-udp/chapter';
import { http } from './03-http/chapter';
import { httpsTls } from './04-https-tls/chapter';
import { cookieSessionToken } from './05-cookie-session-token/chapter';
import { layersPacket } from './06-layers-packet/chapter';
import { apiStyles } from './07-api-styles/chapter';
import { corsBrowserSecurity } from './08-cors-browser-security/chapter';
import { cacheProxyLb } from './09-cache-proxy-lb/chapter';
import { realtime } from './10-realtime/chapter';
import { ipSubnetNat } from './11-ip-subnet-nat/chapter';
import { networkSecurity } from './12-network-security/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [
  webRequest,
  tcpUdp,
  http,
  httpsTls,
  cookieSessionToken,
  layersPacket,
  apiStyles,
  corsBrowserSecurity,
  cacheProxyLb,
  realtime,
  ipSubnetNat,
  networkSecurity,
];

export const network: Topic = {
  slug: 'network',
  title: '네트워크',
  description: '브라우저와 서버가 데이터를 주고받는 과정. 백엔드·프론트엔드 면접 모두에 나온다.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
