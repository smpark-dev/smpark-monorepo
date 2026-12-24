import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const TAO = {
  title: 'USENIX ATC 2013 — TAO: Facebook의 소셜 그래프 저장소',
  url: 'https://www.usenix.org/conference/atc13/technical-sessions/presentation/bronson',
};
const LISTS = {
  title: 'Redis 문서 — Lists',
  url: 'https://redis.io/docs/latest/develop/data-types/lists/',
};
const LTRIM = {
  title: 'Redis 문서 — LTRIM',
  url: 'https://redis.io/docs/latest/commands/ltrim/',
};
const VIEW = {
  title: 'Microsoft — Materialized View 패턴',
  url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/materialized-view',
};
const CQRS = {
  title: 'Martin Fowler — CQRS',
  url: 'https://martinfowler.com/bliki/CQRS.html',
};
const ES = {
  title: 'Martin Fowler — Event Sourcing',
  url: 'https://martinfowler.com/eaaDev/EventSourcing.html',
};

export const newsFeed: Chapter = {
  slug: 'news-feed',
  order: 8,
  title: '뉴스피드 설계 — 동네 소식지 배달',
  summary:
    '쓸 때 퍼뜨리기와 읽을 때 모으기, 유명인 문제와 하이브리드, 피드 채우기, 추천 순서, CQRS',
  importance: 'frequent',
  goals: [
    '두 가지 퍼뜨리는 방법을 숫자로 견줄 수 있습니다.',
    '팔로워가 아주 많은 사람의 글을 어떻게 다룰지 설명할 수 있습니다.',
    '삭제, 차단, 방금 쓴 글처럼 어긋나는 자리를 짚을 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '3장(시스템 설계 접근법), 7장(채팅 시스템), 백엔드 2장(캐싱과 Redis)',
  Note,
  deep: {
    summary: '우편함과 가판대의 빠르기를 재고, 본문의 어림 계산이 맞는지 확인했습니다.',
    minutes: 5,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'feed-overview',
      level: 'practical',
      frequent: true,
      question: '뉴스피드를 설계해 보세요.',
      answer: `새 글 순서인지 추천 순서인지, 팔로우와 팔로워의 최대 수, 얼마나 늦어도 되는지를 묻습니다. 읽기가 쓰기보다 훨씬 많다는 것을 셈으로 보이고, 글을 쓸 때 팔로워의 피드에 글 번호를 미리 넣는 방식을 기본으로 둡니다. 팔로워가 아주 많은 작성자는 읽을 때 합칩니다.

피드는 Redis에 최근 것만 두고, 읽을 때 글과 작성자 정보를 한꺼번에 채우며 삭제와 차단을 거릅니다. 넣는 일은 큐로 뒤에서 하고 내 글은 바로 보이게 합니다.`,
      keywords: [
        '읽기가 훨씬 많음',
        '미리 넣기',
        '유명인은 읽을 때',
        '번호만 저장',
        '한꺼번에 채우기',
      ],
      followUps: ['fanout-compare', 'celebrity-problem'],
      sources: [TAO, LISTS, LTRIM],
    },
    {
      id: 'fanout-compare',
      level: 'basic',
      frequent: true,
      question: '쓸 때 퍼뜨리는 방식과 읽을 때 모으는 방식을 비교해 주세요.',
      answer: `쓸 때 퍼뜨리면 팔로워의 피드에 미리 넣어 두므로 읽기가 빠릅니다. 대신 팔로워 수만큼 쓰고, 안 들어오는 사람의 피드까지 채웁니다. 읽을 때 모으면 글은 한 번만 쓰고 늘 최신이지만, 피드를 열 때마다 팔로우한 사람들의 글을 찾아 합쳐야 해서 느립니다.

읽기가 많고 팔로워가 적으면 앞의 것, 팔로워가 아주 많거나 드물게 읽으면 뒤의 것이 알맞습니다. 그래서 보통 섞어 씁니다.`,
      keywords: [
        '읽기 빠름과 쓰기 증가',
        '쓰기 단순과 읽기 부담',
        '활동하는 사용자만',
        '섞어 쓰기',
      ],
      followUps: ['celebrity-problem'],
      sources: [VIEW, LISTS],
    },
    {
      id: 'celebrity-problem',
      level: 'practical',
      frequent: true,
      question: '팔로워가 천만 명인 사용자가 글을 쓰면 어떻게 되나요?',
      answer: `모든 팔로워의 피드에 넣으면 글 하나에 천만 번을 써야 합니다. 큐가 막혀 다른 사람의 글도 늦어집니다. 그래서 팔로워가 정한 수를 넘는 작성자의 글은 퍼뜨리지 않고, 피드를 열 때 내가 팔로우하는 유명인의 최근 글을 가져와 합칩니다.

한 사람이 팔로우하는 유명인은 많지 않고, 그 글은 모두가 똑같이 보므로 캐시가 잘 듣습니다. 캐시 하나에 몰리는 것은 서버 메모리에 짧게 두거나 사본을 여러 개 두어 풉니다.`,
      keywords: ['천만 번 쓰기', '기준 넘으면 안 퍼뜨림', '읽을 때 합치기', '캐시', '핫 키'],
      sources: [TAO, LISTS],
    },
    {
      id: 'feed-consistency',
      level: 'practical',
      question: '글을 삭제하거나 차단했을 때 이미 퍼진 피드는 어떻게 하나요?',
      answer: `피드에는 글 번호만 있으므로 찾아다니며 지우지 않습니다. 읽을 때 글을 가져오면서 지워졌는지, 차단했는지, 지금도 볼 수 있는지를 확인해 뺍니다. 개수가 모자랄 수 있어 넉넉히 가져옵니다.

권한은 넣을 때가 아니라 볼 때 확인해야 합니다. 넣은 뒤에 비공개로 바뀌거나 차단될 수 있기 때문입니다. 팔로우를 끊은 경우도 같은 자리에서 거릅니다.`,
      keywords: ['번호만 저장', '읽을 때 거르기', '넉넉히 가져오기', '권한은 볼 때'],
      sources: [VIEW, TAO],
    },
    {
      id: 'own-post',
      level: 'basic',
      question: '방금 쓴 내 글이 피드에 안 보인다는 문의가 옵니다. 왜 그런가요?',
      answer: `퍼뜨리는 일을 뒤에서 하므로 몇 초 늦습니다. 복제본에서 읽으면 복제 지연도 더해집니다. 남의 글은 늦어도 모르지만 내 글은 바로 알아챕니다.

화면이 성공 응답을 받으면 바로 끼워 넣거나, 피드를 읽을 때 내 최근 글을 원본에서 가져와 합칩니다. 모든 것을 즉시 맞추기보다 본인에게만 바로 보이게 하는 편이 쌉니다.`,
      keywords: ['뒤에서 처리', '복제 지연', '화면에서 끼워 넣기', '본인 것만 합치기'],
      sources: [TAO, VIEW],
    },
    {
      id: 'ranking-feed',
      level: 'advanced',
      question: '새 글 순서 대신 추천 순서로 바꾸면 설계가 어떻게 달라지나요?',
      answer: `후보를 수백 개 빠르게 모으고, 점수를 매기고, 다양성과 이미 본 글을 다듬는 단계로 나눕니다. 점수는 여는 때와 사람에 따라 달라져 미리 만들어 두기 어렵습니다. 후보까지만 미리 준비하고 점수는 열 때 셈합니다.

페이지를 넘길 때 순서가 바뀌면 같은 글이 또 나오므로 정한 순서를 잠깐 저장해 둡니다. 점수 서버가 느리거나 멈추면 새 글 순서로 돌아가게 합니다.`,
      keywords: ['후보 → 점수 → 다듬기', '열 때 셈', '순서 고정', '장애 때 새 글 순서'],
      sources: [VIEW],
    },
    {
      id: 'cqrs-meaning',
      level: 'advanced',
      question: 'CQRS는 무엇이고, 이벤트 소싱과 어떻게 다른가요?',
      answer: `CQRS는 데이터를 바꾸는 모델과 읽는 모델을 나누는 것입니다. 작성자별로 저장한 글과 보는 사람별로 정리한 피드가 그 예입니다. 읽기를 자유롭게 빠르게 만들 수 있지만, 둘이 잠깐 어긋나고 다시 맞추는 길이 필요합니다.

이벤트 소싱은 현재 상태 대신 일어난 일을 차례로 저장하고 거기서 상태를 셈하는 방법입니다. 둘은 함께 쓰이곤 하지만 서로 꼭 필요하지는 않습니다. 단순한 업무에 넣으면 복잡함만 늘어나므로 읽기와 쓰기의 모양이 크게 다를 때 씁니다.`,
      keywords: [
        '쓰기와 읽기 모델 분리',
        '잠깐 어긋남',
        '일어난 일을 저장',
        '서로 독립',
        '필요한 곳에만',
      ],
      sources: [CQRS, ES],
    },
  ],
};
