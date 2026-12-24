import { llmBasics } from './01-llm-basics/chapter';
import { llmAppDesign } from './02-llm-app-design/chapter';
import { rag } from './03-rag/chapter';
import { aiAgent } from './04-ai-agent/chapter';
import { aiSecurity } from './05-ai-security/chapter';
import { aiAssistedDev } from './06-ai-assisted-dev/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [llmBasics, llmAppDesign, rag, aiAgent, aiSecurity, aiAssistedDev];

export const ai: Topic = {
  slug: 'ai',
  title: 'AI',
  description:
    'AI 기능을 서비스에 붙이는 개발자가 알아야 할 것. LLM 기초, 프롬프트와 도구 호출, RAG, 에이전트, 평가와 보안까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
