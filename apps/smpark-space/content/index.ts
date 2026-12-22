import { ai } from './ai';
import { algorithm } from './algorithm';
import { backend } from './backend';
import { database } from './database';
import { design } from './design';
import { frontend } from './frontend';
import { infra } from './infra';
import { javascript } from './javascript';
import { javaSpring } from './java-spring';
import { network } from './network';
import { os } from './os';
import { security } from './security';
import { teamwork } from './teamwork';

import type { Topic } from '@/entities/study';

// 분야 목록. 새 분야를 만들면 여기에 한 줄 추가한다.
export const topics: Topic[] = [
  network,
  infra,
  os,
  javascript,
  frontend,
  backend,
  javaSpring,
  database,
  algorithm,
  security,
  design,
  ai,
  teamwork,
];
