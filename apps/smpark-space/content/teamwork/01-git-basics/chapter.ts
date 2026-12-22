import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const RESET_BOOK = {
  title: 'Pro Git — Reset Demystified',
  url: 'https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified',
};
const OBJECTS = {
  title: 'Pro Git — Git Objects',
  url: 'https://git-scm.com/book/en/v2/Git-Internals-Git-Objects',
};
const REVERT = { title: 'Git 문서 — git-revert', url: 'https://git-scm.com/docs/git-revert' };
const RESET = { title: 'Git 문서 — git-reset', url: 'https://git-scm.com/docs/git-reset' };
const REFLOG = { title: 'Git 문서 — git-reflog', url: 'https://git-scm.com/docs/git-reflog' };

export const gitBasics: Chapter = {
  slug: 'git-basics',
  order: 1,
  title: 'Git 기초 — 방 사진을 찍어 두는 앨범',
  summary: '커밋과 브랜치가 실제로 무엇인지, 내 변경이 지금 어디에 있는지, 안전하게 되돌리는 방법',
  importance: 'core',
  goals: [
    '작업 폴더, 스테이징 영역, 저장소를 구분해 설명할 수 있습니다.',
    '브랜치가 복사본이 아니라 이름표라는 것을 설명할 수 있습니다.',
    'reset과 revert 중 무엇을 써야 하는지 고를 수 있습니다.',
  ],
  minutes: 15,
  Note,
  deep: {
    summary: '.git 폴더를 열어 add와 commit이 만드는 파일을 하나씩 읽습니다.',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'three-areas',
      level: 'basic',
      frequent: true,
      question: 'git add와 git commit은 무엇이 다른가요? 스테이징 영역은 왜 있나요?',
      answer: `add는 작업 폴더의 변경 중 다음 커밋에 담을 것을 스테이징 영역에 올리는 것이고, commit은 스테이징 영역의 내용을 저장소에 기록으로 남기는 것입니다.

스테이징 영역이 있어서 한꺼번에 고친 내용도 주제별로 나눠 커밋할 수 있습니다. 버튼 수정과 오타 수정을 따로 커밋해 두면, 나중에 하나만 되돌리거나 리뷰하기 쉽습니다.`,
      keywords: ['작업 폴더 → 스테이징 → 저장소', '담을 것을 고른다', '주제별 커밋'],
      followUps: ['what-branch'],
      sources: [RESET_BOOK],
    },
    {
      id: 'what-branch',
      level: 'basic',
      frequent: true,
      question: 'Git의 브랜치란 무엇인가요?',
      answer: `커밋 하나를 가리키는 이름표입니다. 브랜치를 만들 때 파일을 복사하지 않고 이름표만 하나 더 붙이므로 빠르고 가볍습니다. 그 브랜치에서 커밋하면 이름표가 새 커밋으로 옮겨 갑니다.

지금 어느 브랜치에서 일하는지는 HEAD가 가리킵니다. 브랜치를 나누면 안정된 코드는 그대로 두고 따로 작업한 뒤 합칠 수 있습니다.`,
      keywords: ['커밋을 가리키는 이름표', '복사하지 않음', 'HEAD', '따로 작업 후 병합'],
      sources: [OBJECTS],
    },
    {
      id: 'fetch-pull',
      level: 'basic',
      question: 'git fetch와 git pull의 차이는?',
      answer: `fetch는 원격 저장소의 새 커밋을 내려받아 원격 추적 브랜치(origin/main 등)만 갱신하고, 내 브랜치와 작업 파일은 건드리지 않습니다. pull은 fetch한 다음 현재 브랜치에 합치는 것까지 합니다. 합치는 방식은 설정에 따라 병합이나 리베이스가 됩니다.

들어온 변경을 먼저 확인하고 싶으면 fetch 후 비교하고, 바로 합쳐도 되면 pull을 씁니다.`,
      keywords: ['fetch = 받기만', 'pull = 받기 + 합치기', '병합 또는 리베이스'],
      sources: [{ title: 'Git 문서 — git-pull', url: 'https://git-scm.com/docs/git-pull' }],
    },
    {
      id: 'reset-revert',
      level: 'practical',
      frequent: true,
      question: '이미 push한 커밋을 되돌려야 합니다. reset과 revert 중 무엇을 쓰나요?',
      answer: `revert를 씁니다. revert는 그 커밋의 변경을 반대로 적용한 새 커밋을 만들기 때문에 기존 기록이 유지되고, 이미 받아 간 동료도 평소처럼 받아서 이어 갈 수 있습니다.

reset은 브랜치를 이전 커밋으로 옮겨 뒤의 커밋을 기록에서 빼는 것이라, 공유한 브랜치에 쓰면 강제 푸시가 필요하고 동료의 기록과 어긋납니다. 동료가 옛 기록을 다시 올려 지운 커밋이 되살아날 수도 있습니다. 그래서 reset은 아직 공유하지 않은 커밋에만 씁니다.`,
      keywords: [
        '공유 여부가 기준',
        'revert = 반대 커밋 추가',
        'reset = 기록에서 제외',
        '강제 푸시의 위험',
      ],
      followUps: ['reset-modes'],
      sources: [REVERT, RESET],
    },
    {
      id: 'reset-modes',
      level: 'practical',
      question: 'git reset의 --soft, --mixed, --hard는 어떻게 다른가요?',
      answer: `셋 다 현재 브랜치를 지정한 커밋으로 옮기고, 스테이징 영역과 작업 폴더를 어떻게 할지가 다릅니다.

--soft는 둘 다 그대로 두어 커밋만 취소합니다. 기본값인 --mixed는 스테이징 영역을 그 커밋에 맞추고 작업 폴더는 그대로 둡니다. --hard는 작업 폴더까지 그 커밋의 상태로 되돌리므로, 커밋하지 않은 변경이 사라져 되살릴 수 없습니다.`,
      keywords: [
        'soft = 커밋만',
        'mixed = 스테이징까지',
        'hard = 파일까지',
        '커밋 안 한 변경은 복구 불가',
      ],
      sources: [RESET, RESET_BOOK],
    },
    {
      id: 'commit-hash',
      level: 'advanced',
      question: '커밋 메시지만 고쳤는데 커밋 해시가 바뀌는 이유는?',
      answer: `커밋 해시는 커밋의 내용으로 계산한 값이기 때문입니다. 계산에는 파일 전체 상태를 나타내는 트리, 부모 커밋의 해시, 작성자와 시각, 메시지가 모두 들어갑니다. 하나라도 바뀌면 다른 커밋이 됩니다.

부모의 해시도 들어가므로, 중간 커밋을 바꾸면 그 뒤의 커밋도 모두 새 해시를 갖게 됩니다. 그래서 amend나 리베이스는 커밋을 고치는 것이 아니라 새 커밋으로 바꾸는 것이고, 이미 공유한 커밋에 쓰면 다른 사람의 기록과 어긋납니다.`,
      keywords: [
        '내용으로 계산한 해시',
        '트리·부모·작성자·메시지',
        '뒤 커밋도 연쇄 변경',
        'amend·rebase = 새 커밋',
      ],
      sources: [OBJECTS],
    },
    {
      id: 'lost-commit',
      level: 'advanced',
      question: '실수로 reset --hard를 해서 커밋이 사라졌습니다. 복구할 수 있나요?',
      answer: `커밋을 했던 내용이라면 대개 복구할 수 있습니다. reset은 브랜치가 가리키는 곳을 옮길 뿐 커밋을 바로 지우지 않기 때문입니다. git reflog로 HEAD가 가리켰던 커밋을 찾아, 그 커밋에 새 브랜치를 만들면 됩니다.

reflog는 내 저장소에만 있는 기록이고, 어디에서도 가리키지 않는 커밋은 시간이 지나면 정리되므로 빨리 찾아야 합니다. 커밋도 add도 하지 않은 변경은 Git이 저장한 적이 없어 이 방법으로 되살릴 수 없습니다.`,
      keywords: [
        'reflog',
        '브랜치를 다시 붙이기',
        '로컬에만 있음',
        '시간이 지나면 정리',
        '커밋 안 한 변경은 불가',
      ],
      sources: [REFLOG],
    },
  ],
};
