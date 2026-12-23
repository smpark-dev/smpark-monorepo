import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const SCRUM = { title: 'Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html' };
const KANBAN = { title: 'Atlassian — Kanban', url: 'https://www.atlassian.com/agile/kanban' };
const ISSUES = {
  title: 'GitHub — About issues',
  url: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues',
};
const SEMVER = { title: '유의적 버전(한국어)', url: 'https://semver.org/lang/ko/' };
const ESTIMATE = {
  title: 'Atlassian — Story points and estimation',
  url: 'https://www.atlassian.com/agile/project-management/estimation',
};

export const workTerms: Chapter = {
  slug: 'work-terms',
  order: 4,
  title: '업무 용어 — 잡지 편집부의 벽',
  summary:
    '이슈, 백로그, 스프린트, QA, 핫픽스, ASAP, LGTM. 회사에서 매일 듣는 말을 일의 흐름으로 이해하기',
  importance: 'frequent',
  goals: [
    '할 일 하나가 들어와서 배포될 때까지의 길을 용어로 설명할 수 있습니다.',
    '스크럼과 칸반이 어떻게 다른지 말할 수 있습니다.',
    '메신저에서 자주 쓰는 줄임말을 알아듣고 오해 없이 쓸 수 있습니다.',
  ],
  minutes: 16,
  prerequisites: '없음',
  Note,
  questions: [
    {
      id: 'scrum-kanban',
      level: 'basic',
      frequent: true,
      question: '애자일, 스크럼, 칸반은 어떻게 다른가요?',
      answer: `애자일은 짧게 만들고 자주 확인하며 변화에 맞춰 고쳐 가자는 생각이고, 스크럼과 칸반은 그것을 실천하는 방법입니다.

스크럼은 한 달 이하로 기간을 정한 스프린트를 반복합니다. 스프린트마다 목표를 세우고, 매일 짧게 맞추고, 끝에 결과와 일하는 방식을 돌아봅니다. 칸반은 기간을 끊지 않고 보드에서 일의 흐름을 보며, 동시에 진행하는 일의 수를 제한해 막히는 곳을 드러냅니다.

기능을 계획해 만드는 팀은 스크럼, 문의나 장애처럼 일이 언제 올지 모르는 팀은 칸반이 어울리고, 둘을 섞어 쓰기도 합니다.`,
      keywords: [
        '애자일 = 생각',
        '스크럼 = 기간 반복',
        '칸반 = 흐름과 진행 수 제한',
        '일의 성격에 맞게',
      ],
      followUps: ['daily-purpose'],
      sources: [SCRUM, KANBAN],
    },
    {
      id: 'daily-purpose',
      level: 'practical',
      frequent: true,
      question: '데일리 스크럼은 왜 하고, 무엇을 이야기하나요?',
      answer: `스프린트 목표까지 잘 가고 있는지 확인하고, 막힌 것을 일찍 드러내 계획을 조정하기 위해서 합니다. 한 일을 상사에게 보고하는 자리가 아닙니다.

오늘 끝날 일과 목표에 영향을 주는 변화, 도움이 필요한 막힌 지점을 짧게 말합니다. 15분 안에 끝내고, 자세한 논의는 필요한 사람끼리 따로 이어 갑니다.`,
      keywords: ['목표까지의 진행 확인', '막힌 것 드러내기', '15분', '자세한 논의는 따로'],
      sources: [SCRUM],
    },
    {
      id: 'good-issue',
      level: 'practical',
      question: '버그 이슈를 잘 적으려면 무엇을 담아야 하나요?',
      answer: `다른 사람이 그대로 따라 해서 같은 문제를 볼 수 있어야 합니다. 다시 나타나게 하는 순서, 기대한 결과와 실제 결과, 버전과 브라우저 같은 환경을 적습니다.

화면 캡처나 오류 메시지, 발생 시각을 더하고, 몇 명이 얼마나 불편한지 영향을 적으면 순서를 정하기 쉽습니다. 개인정보나 비밀값이 캡처에 들어가지 않았는지도 확인합니다.`,
      keywords: ['재현 순서', '기대와 실제', '환경', '영향 범위', '개인정보 가리기'],
      sources: [ISSUES],
    },
    {
      id: 'definition-of-done-why',
      level: 'practical',
      question: '완료의 정의(Definition of Done)는 왜 필요한가요?',
      answer: `사람마다 "다 했다"의 기준이 다르기 때문입니다. 개발자는 코드를 썼다는 뜻으로, 기획자는 사용자가 쓸 수 있다는 뜻으로 받아들이면 일정과 품질이 어긋납니다.

테스트 작성, 코드 리뷰, 스테이징 확인, 문서 갱신처럼 끝나기 위한 조건을 팀이 미리 정하면 남은 일이 분명해지고, 덜 끝난 일이 끝난 것처럼 쌓이지 않습니다.`,
      keywords: ['기준 통일', '테스트·리뷰·확인', '남은 일이 드러남'],
      sources: [SCRUM],
    },
    {
      id: 'semver',
      level: 'basic',
      question: '유의적 버전(SemVer)에서 세 숫자는 무엇을 뜻하나요?',
      answer: `주.부.수(MAJOR.MINOR.PATCH)입니다. 기존 사용자의 코드가 깨질 수 있는 변경이면 주 버전을, 호환되는 기능 추가면 부 버전을, 호환되는 버그 수정이면 수 버전을 올립니다.

그래서 라이브러리를 올릴 때 주 버전이 바뀌면 변경 내용을 꼭 확인해야 합니다. 0으로 시작하는 버전은 아직 초기 개발이라 언제든 바뀔 수 있다고 봅니다.`,
      keywords: ['MAJOR = 호환 깨짐', 'MINOR = 기능 추가', 'PATCH = 버그 수정', '0.x = 초기'],
      sources: [SEMVER],
    },
    {
      id: 'tech-debt',
      level: 'advanced',
      question: '기술 부채는 무엇이고, 어떻게 다루면 좋을까요?',
      answer: `당장 빨리 가기 위해 더 나은 구조를 미룬 결과, 나중에 고칠 때마다 시간이 더 드는 상태를 빚에 빗댄 말입니다. 일정을 맞추려고 알고 지는 빚은 합리적인 선택일 수 있습니다.

문제는 모르고 지거나 기록하지 않는 것입니다. 이슈로 남기고, 얼마나 자주 어떤 비용을 만드는지로 순서를 정합니다. 자주 고치는 곳의 빚부터 갚고, 거의 손대지 않는 곳은 그대로 둘 수 있습니다. 전부 새로 만들기보다 관련 기능을 고칠 때 조금씩 정리하는 편이 위험이 작습니다.`,
      keywords: ['알고 지는 빚', '이슈로 기록', '비용으로 순서', '자주 고치는 곳부터', '조금씩'],
      followUps: ['story-point'],
      sources: [ISSUES],
    },
    {
      id: 'story-point',
      level: 'advanced',
      question: '시간 대신 스토리 포인트로 추정하는 이유와 조심할 점은?',
      answer: `사람마다 걸리는 시간은 달라도 일끼리의 크기를 견주기는 비교적 쉽기 때문입니다. 1, 2, 3, 5, 8처럼 간격이 벌어지는 숫자로 큰 일일수록 불확실하다는 점을 나타냅니다. 추정이 크게 갈리면 서로 다르게 아는 것이 드러나 대화하게 됩니다.

점수를 개인 평가나 팀끼리의 비교에 쓰면 숫자를 부풀리게 되어 의미가 없어집니다. 포인트의 기준은 팀마다 다르고, 바깥에 날짜를 약속할 때는 과거에 처리한 양으로 바꿔 범위로 말합니다.`,
      keywords: ['상대적 크기', '큰 일 = 불확실', '차이에서 대화', '평가에 쓰지 않기'],
      sources: [ESTIMATE],
    },
  ],
};
