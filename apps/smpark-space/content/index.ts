import { infra } from './infra';
import { network } from './network';

import type { Topic } from '@/entities/study';

// 분야 목록. 새 분야를 만들면 여기에 한 줄 추가한다.
export const topics: Topic[] = [network, infra];
