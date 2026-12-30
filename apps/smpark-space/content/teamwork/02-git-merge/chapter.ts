import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const MERGE = { title: 'Git 문서 — git-merge', url: 'https://git-scm.com/docs/git-merge' };
const REBASE = { title: 'Git 문서 — git-rebase', url: 'https://git-scm.com/docs/git-rebase' };
const REBASE_BOOK = {
  title: 'Pro Git — Rebase 하기(한국어)',
  url: 'https://git-scm.com/book/ko/v2/Git-%EB%B8%8C%EB%9E%9C%EC%B9%98-Rebase-%ED%95%98%EA%B8%B0',
};
const REVERT = { title: 'Git 문서 — git-revert', url: 'https://git-scm.com/docs/git-revert' };
const GH_MERGE = {
  title: 'GitHub — About pull request merges',
  url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges',
};

export const gitMerge: Chapter = {
  slug: 'git-merge',
  order: 2,
  title: '머지의 종류 — 따로 찍은 사진을 한 앨범에 넣기',
  summary:
    '빨리 감기, 머지 커밋, 스쿼시, 리베이스가 남기는 그래프를 나란히 비교하고, 충돌을 푸는 방법',
  importance: 'core',
  goals: [
    '네 가지 합치는 방식이 남기는 그래프를 직접 그릴 수 있습니다.',
    '팀의 상황에 맞는 방식을 이유와 함께 고를 수 있습니다.',
    '충돌이 왜 생기는지 설명하고 차근차근 풀 수 있습니다.',
  ],
  minutes: 22,
  prerequisites: '1장(Git 기초)',
  Note,
  deep: {
    summary:
      '합친 커밋의 속을 열어 보고, 충돌 없이 망가지는 순간과 강제 푸시가 뚫리는 순간을 만듭니다.',
    minutes: 13,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'merge-types',
      level: 'basic',
      frequent: true,
      must: true,
      question: '머지 커밋, 스쿼시 머지, 리베이스 머지는 무엇이 다른가요?',
      answer: `충돌이 없다면 최종 파일 내용은 같고, 남는 커밋 기록이 다릅니다.

머지 커밋은 두 브랜치를 부모로 갖는 새 커밋을 만들어, 원래 커밋과 갈라졌다 합쳐진 흐름을 그대로 남깁니다. 스쿼시는 브랜치의 변경 전체를 새 커밋 하나로 만들어 main이 깔끔하지만, 중간 커밋과 브랜치와의 연결이 남지 않습니다. 리베이스는 커밋들을 main의 마지막 커밋 뒤에 다시 만들어 한 줄로 잇고, 커밋이 하나하나 남지만 해시가 바뀝니다.`,
      keywords: [
        '결과 파일은 같다',
        '머지 커밋 = 부모 둘·흐름 보존',
        '스쿼시 = 커밋 하나',
        '리베이스 = 한 줄·새 해시',
      ],
      followUps: ['which-merge', 'rebase-rule'],
      sources: [MERGE, REBASE, GH_MERGE],
    },
    {
      id: 'fast-forward',
      level: 'basic',
      question: 'fast-forward 머지란 무엇이고, --no-ff는 언제 쓰나요?',
      answer: `합치려는 브랜치가 현재 브랜치보다 앞서 있기만 하고 갈라지지 않았을 때, 새 커밋을 만들지 않고 현재 브랜치가 가리키는 곳만 앞으로 옮기는 방식입니다.

이렇게 하면 어디서 기능을 합쳤는지 기록에 남지 않습니다. 기능 단위로 합친 시점을 남기거나 한 번에 되돌리기 쉽게 하고 싶으면 --no-ff로 머지 커밋을 만듭니다. 반대로 갈라져 있을 때 머지 커밋이 생기지 않게 하려면 --ff-only를 씁니다.`,
      keywords: [
        '갈라지지 않은 경우',
        '이름표만 이동',
        '--no-ff = 머지 커밋 강제',
        '--ff-only = 아니면 중단',
      ],
      sources: [MERGE],
    },
    {
      id: 'conflict',
      level: 'basic',
      frequent: true,
      must: true,
      question: '머지 충돌은 왜 생기고, 어떻게 해결하나요?',
      answer: `Git은 두 브랜치와 공통 조상을 비교해 합칩니다. 한쪽만 바꾼 곳은 자동으로 받아들이지만, 양쪽이 같은 부분을 서로 다르게 바꿨으면 어느 쪽이 맞는지 알 수 없어 충돌로 표시합니다. 한쪽이 고친 파일을 다른 쪽이 지운 경우도 충돌입니다.

git status로 충돌한 파일을 찾아 양쪽의 의도를 확인하고, 맞는 모습으로 고친 뒤 충돌 표시를 지웁니다. 테스트로 확인하고 git add 한 다음 머지는 commit, 리베이스는 rebase --continue로 마칩니다. 의도를 모르면 작성자에게 묻고, 처음으로 돌아가려면 --abort를 씁니다.`,
      keywords: [
        '공통 조상 기준 3-way',
        '같은 부분을 양쪽이 변경',
        '의도 확인',
        'add 후 commit/continue',
        '--abort',
      ],
      followUps: ['semantic-conflict'],
      sources: [MERGE],
    },
    {
      id: 'which-merge',
      level: 'practical',
      frequent: true,
      question: '팀에서 어떤 머지 방식을 쓰는 것이 좋을까요?',
      answer: `기록을 어떻게 쓸지에 따라 고릅니다. PR이 작고 중간 커밋이 자잘하면 스쿼시가 좋습니다. main의 커밋 하나가 PR 하나가 되어 읽고 되돌리기 쉽습니다.

여러 사람이 오래 작업한 큰 브랜치나 릴리스 브랜치처럼 흐름과 세부 커밋이 중요하면 머지 커밋을 씁니다. 커밋을 의미 있는 단위로 잘 다듬는 팀이라면 리베이스로 한 줄 기록을 유지할 수 있습니다.

무엇을 고르든 팀이 하나로 정하고, 스쿼시를 쓴다면 메시지에 PR 번호를 남겨 배경을 찾을 수 있게 합니다.`,
      keywords: [
        '작은 PR = 스쿼시',
        '긴 작업 = 머지 커밋',
        '다듬은 커밋 = 리베이스',
        '팀 규칙 통일',
        'PR 번호',
      ],
      sources: [GH_MERGE],
    },
    {
      id: 'rebase-rule',
      level: 'practical',
      frequent: true,
      question: '공유한 브랜치를 리베이스하면 안 되는 이유는?',
      answer: `리베이스는 커밋을 옮기는 것이 아니라 새 커밋을 만드는 것이라 해시가 모두 바뀝니다. 다른 사람이 이미 옛 커밋을 받아 그 위에서 작업하고 있으면, 원격을 새 커밋으로 덮어쓴 뒤 두 기록이 어긋나 같은 변경이 중복되거나 충돌이 납니다.

그래서 혼자 쓰는 브랜치에서만 하고, 원격에 올린 내 브랜치를 리베이스했다면 --force 대신 --force-with-lease로 올려 모르는 커밋을 덮어쓰지 않게 합니다. main 같은 공용 브랜치는 강제 푸시를 막아 둡니다.`,
      keywords: [
        '새 커밋·새 해시',
        '기록 어긋남·중복',
        '개인 브랜치만',
        '--force-with-lease',
        '보호 브랜치',
      ],
      sources: [REBASE_BOOK, REBASE],
    },
    {
      id: 'semantic-conflict',
      level: 'advanced',
      question: '충돌 없이 합쳐졌는데 프로그램이 깨질 수 있나요?',
      answer: `있습니다. Git은 텍스트가 겹치는지만 확인하고 의미는 알지 못합니다. 한쪽에서 함수 이름을 바꾸고 다른 쪽에서 옛 이름을 쓰는 코드를 새로 추가하면, 서로 다른 곳을 고쳤으므로 충돌 없이 합쳐지지만 실행하면 오류가 납니다.

그래서 각 브랜치가 따로 테스트를 통과한 것만으로는 부족하고, 최신 main과 합친 결과로 테스트해야 합니다. 합치기 전 브랜치를 최신으로 맞추도록 요구하거나, 합칠 순서대로 테스트하는 머지 큐를 쓰고, 브랜치를 짧게 유지합니다.`,
      keywords: [
        '텍스트만 비교',
        '의미 충돌',
        '합친 결과로 테스트',
        '최신화 요구·머지 큐',
        '짧은 브랜치',
      ],
      sources: [MERGE],
    },
    {
      id: 'revert-merge',
      level: 'advanced',
      question: '머지 커밋을 revert한 뒤 같은 브랜치를 다시 머지하면 어떻게 되나요?',
      answer: `머지 커밋은 부모가 둘이라 git revert -m 1처럼 기준이 될 부모를 정해야 합니다. 되돌리면 파일 내용은 원래대로 돌아가지만, 기록에는 그 브랜치의 커밋들이 이미 합쳐진 것으로 남습니다.

그래서 같은 브랜치를 다시 머지하면 Git은 이미 합쳐진 커밋을 건너뛰고, 그 뒤에 추가한 커밋만 가져옵니다. 되돌린 내용까지 다시 넣으려면 되돌린 커밋을 한 번 더 revert한 뒤 머지하거나, 커밋을 새로 만들어 머지합니다.`,
      keywords: ['-m 1 = 기준 부모', '기록상 이미 병합됨', '새 커밋만 들어옴', 'revert를 revert'],
      sources: [REVERT],
    },
    {
      id: 'branch-strategy',
      level: 'practical',
      frequent: true,
      question: '팀의 브랜치 전략은 무엇이었고, 왜 그렇게 정했나요?',
      answer: `대표적으로 Git Flow, GitHub Flow, 트렁크 기반 개발이 있습니다. Git Flow는 main과 develop을 두고 릴리스 브랜치에서 다듬어 내보내고, GitHub Flow는 main 하나에서 짧은 브랜치를 따 PR로 합칩니다. 트렁크 기반은 하루에 한 번 이상 main에 합치고 덜 된 기능은 플래그로 끕니다.

고르는 기준은 여러 버전을 함께 돌봐야 하느냐입니다. 운영 버전이 하나인 웹 서비스라면 GitHub Flow가 단순하고, 옛 버전도 고쳐야 하는 앱이라면 릴리스 브랜치가 필요합니다.

답할 때는 실제로 쓴 방식과 이유, 불편했던 점을 함께 말합니다. 예를 들어 브랜치를 이틀 넘기지 않기로 하니 충돌이 줄었다고 이어 갑니다.`,
      keywords: [
        'Git Flow: main + develop + release',
        'GitHub Flow: main + PR',
        '트렁크 기반: 자주 합치기 + 플래그',
        '여러 버전을 돌보는가',
      ],
      followUps: ['which-merge'],
      sources: [
        {
          title: 'A successful Git branching model',
          url: 'https://nvie.com/posts/a-successful-git-branching-model/',
        },
        {
          title: 'GitHub — GitHub flow',
          url: 'https://docs.github.com/en/get-started/using-github/github-flow',
        },
        { title: 'Trunk Based Development', url: 'https://trunkbaseddevelopment.com/' },
      ],
    },
  ],
};
