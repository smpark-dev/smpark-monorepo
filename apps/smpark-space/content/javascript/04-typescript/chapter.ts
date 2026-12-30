import DeepNote from './deep.mdx';
import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const TS_EVERYDAY = {
  title: 'TypeScript 핸드북 — Everyday Types',
  url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
};
const TS_IFACE = {
  title: 'TypeScript 핸드북 — type과 interface의 차이',
  url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces',
};
const TS_NARROW = {
  title: 'TypeScript 핸드북 — Narrowing',
  url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
};
const TS_GENERICS = {
  title: 'TypeScript 핸드북 — Generics',
  url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
};
const TS_UTILITY = {
  title: 'TypeScript — Utility Types',
  url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
};

export const typescriptBasics: Chapter = {
  slug: 'typescript',
  order: 4,
  title: 'TypeScript 핵심 — 택배 상자의 라벨과 검수원',
  summary: 'TypeScript를 쓰는 이유와 한계, interface와 type, any와 unknown, 타입 좁히기, 제네릭',
  importance: 'core',
  goals: [
    'TypeScript를 쓰면 얻는 것과 잃는 것을 말할 수 있습니다.',
    'interface와 type, any와 unknown의 차이를 설명할 수 있습니다.',
    '제네릭과 타입 좁히기를 예로 설명할 수 있습니다.',
  ],
  minutes: 19,
  prerequisites: '3장(값과 참조)',
  Note,
  deep: {
    summary: '나온 자바스크립트를 열어, 라벨이 정말 사라지는지 봅니다',
    minutes: 12,
    Note: DeepNote,
  },
  questions: [
    {
      id: 'why-typescript',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'TypeScript를 쓰는 이유는 무엇인가요?',
      answer: `TypeScript는 자바스크립트에 정적 타입을 더해, 오타나 빠진 속성, 잘못된 인자 타입, null 처리 누락 같은 오류를 실행하기 전에 컴파일 단계에서 잡아 줍니다. 또 편집기가 타입 정보를 이용해 정확한 자동 완성, 정의로 이동, 안전한 이름 변경을 제공하고, 타입 자체가 함수와 데이터의 문서 역할을 해 협업과 리팩터링이 쉬워집니다.

한계도 있습니다. 빌드 단계와 학습 비용이 추가되고, 타입은 컴파일 후 지워지므로 API 응답이나 사용자 입력처럼 외부에서 들어오는 데이터는 런타임에 별도로 검증해야 합니다.`,
      keywords: [
        '정적 타입',
        '컴파일 시점 오류 발견',
        '자동 완성·리팩터링',
        '타입 = 문서',
        '빌드·학습 비용',
        '런타임 검증은 별도',
      ],
      followUps: ['any-unknown', 'runtime-validation'],
      sources: [TS_EVERYDAY],
    },
    {
      id: 'interface-vs-type',
      level: 'basic',
      frequent: true,
      must: true,
      question: 'interface와 type의 차이는?',
      answer: `둘 다 객체의 모양을 정의할 수 있고 대부분의 경우 서로 바꿔 쓸 수 있습니다. 차이는 interface는 객체 타입에만 쓸 수 있고 extends로 확장하며, 같은 이름으로 여러 번 선언하면 자동으로 합쳐지는 선언 병합이 된다는 점입니다. 그래서 라이브러리 타입을 확장할 때 유용합니다.

type은 객체뿐 아니라 유니온, 튜플, 원시 타입 별칭, 매핑·조건부 타입처럼 타입 조합을 표현할 수 있고, 확장은 교차 타입(&)으로 합니다. 같은 이름으로 다시 선언하면 오류가 납니다. 실무에서는 팀 규칙을 정해 일관되게 쓰는 것이 중요합니다.`,
      keywords: [
        '둘 다 객체 모양 정의',
        'interface = extends, 선언 병합',
        'type = 유니온·튜플·조건부',
        '& 교차 타입',
        '팀 규칙으로 일관성',
      ],
      followUps: ['generics', 'narrowing'],
      sources: [TS_IFACE],
    },
    {
      id: 'any-unknown',
      level: 'basic',
      frequent: true,
      question: 'any와 unknown의 차이는?',
      answer: `any는 타입 검사를 사실상 끄는 타입으로, 어떤 값이든 넣을 수 있고 어떤 속성이나 메서드도 검사 없이 쓸 수 있습니다. 그래서 오류를 놓치기 쉽고, any가 다른 변수로 전파되며 타입 안전성이 무너집니다.

unknown도 어떤 값이든 받을 수 있지만, 사용하기 전에 typeof, instanceof, 속성 검사 같은 타입 좁히기를 거쳐야 합니다. 그래서 외부 입력이나 JSON 파싱 결과, catch의 오류처럼 타입을 알 수 없는 값은 unknown으로 받고 확인한 뒤 쓰는 것이 안전합니다.`,
      keywords: [
        'any = 검사 끔',
        'any 전파',
        'unknown = 사용 전 확인 강제',
        '타입 좁히기',
        '외부 입력·catch 오류',
      ],
      followUps: ['narrowing'],
      sources: [TS_EVERYDAY, TS_NARROW],
    },
    {
      id: 'generics',
      level: 'practical',
      frequent: true,
      question: '제네릭이란 무엇이고, 왜 쓰나요?',
      answer: `제네릭은 타입을 매개변수처럼 받아서, 함수나 클래스, 타입을 사용하는 시점에 구체적인 타입을 정하게 하는 기능입니다. 예를 들어 배열의 첫 요소를 반환하는 함수를 any로 만들면 반환 타입 정보를 잃지만, 제네릭 T로 만들면 number 배열을 넣으면 number, string 배열을 넣으면 string이 반환 타입이 됩니다.

이렇게 하나의 구현을 여러 타입에 재사용하면서도 입력과 출력의 타입 관계를 유지할 수 있습니다. Array<T>, Promise<T>, useState<T>가 대표적이며, extends로 T에 제약을 걸 수 있고, Partial, Pick, Omit, Record 같은 유틸리티 타입도 제네릭으로 만들어져 있습니다.`,
      keywords: [
        '타입 매개변수',
        '사용 시점에 타입 결정',
        'any와 달리 타입 관계 유지',
        'Array<T>·Promise<T>',
        'extends 제약',
        '유틸리티 타입',
      ],
      sources: [TS_GENERICS, TS_UTILITY],
    },
    {
      id: 'narrowing',
      level: 'practical',
      question: '타입 좁히기(narrowing)와 구분된 유니온이란?',
      answer: `타입 좁히기는 typeof, instanceof, in, 동등 비교, 사용자 정의 타입 가드 같은 검사를 통과한 코드 블록 안에서 컴파일러가 변수의 타입을 더 구체적으로 판단하는 것입니다. 예를 들어 string | number인 값을 typeof === 'string'으로 검사하면 그 블록 안에서는 string으로 다룰 수 있습니다.

구분된 유니온은 유니온의 각 타입이 status나 type 같은 공통 리터럴 속성을 갖게 해서, 그 속성 값만 검사하면 어떤 타입인지 좁혀지게 하는 패턴입니다. 로딩·성공·실패 상태처럼 경우마다 필요한 데이터가 다를 때 쓰며, switch에서 never를 이용해 처리하지 않은 경우를 컴파일 오류로 잡을 수 있습니다.`,
      keywords: [
        '검사 통과 후 타입 구체화',
        'typeof·instanceof·in',
        '타입 가드',
        '공통 리터럴 속성',
        '로딩·성공·실패 상태',
        'never로 누락 검사',
      ],
      sources: [TS_NARROW],
    },
    {
      id: 'runtime-validation',
      level: 'advanced',
      question: 'TypeScript를 써도 API 응답을 검증해야 하는 이유는?',
      answer: `TypeScript의 타입은 컴파일 시점에만 존재하고 자바스크립트로 변환되면 지워지므로, 실행 중에 들어오는 데이터의 실제 모양을 보장하지 못합니다. res.json()의 결과에 as User처럼 타입 단언을 하면 검사 없이 컴파일러를 믿게 만들 뿐이라, 서버가 다른 모양을 보내면 엉뚱한 곳에서 오류가 납니다.

그래서 API 응답, 폼 입력, 환경 변수, 로컬 저장소 값처럼 신뢰할 수 없는 경계의 데이터는 zod 같은 스키마 라이브러리로 런타임에 검증합니다. 스키마에서 타입을 추출해 쓰면 검증 로직과 타입 정의가 하나로 유지되어 서로 어긋나지 않습니다.`,
      keywords: [
        '타입은 컴파일 후 사라짐',
        'as = 검사 아님',
        '외부 경계 데이터',
        'zod 런타임 검증',
        '스키마에서 타입 추출',
      ],
      sources: [TS_EVERYDAY],
    },
  ],
};
