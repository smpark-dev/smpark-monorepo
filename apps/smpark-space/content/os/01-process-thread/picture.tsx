import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={398}
    label='요리책(프로그램)을 보고 문을 연 식당이 프로세스다. 식당 A에는 요리사(스레드) 두 명이 냉장고(힙 메모리)를 함께 쓰고, 도마(스택)는 각자 쓴다. 식당 B의 냉장고는 식당 A가 열 수 없다. 두 식당은 푸드코트의 공용 화구(CPU 코어)를 번갈아 쓰고, 순서는 관리인(운영체제)이 정한다.'
    caption='냉장고는 같은 식당끼리만 함께 씁니다. 화구는 모든 식당의 요리사가 번갈아 씁니다.'
  >
    <Card x={98} y={6} w={164} title='요리책' tag='프로그램' />
    <Arrow from={[140, 62]} to={[106, 88]} />
    <Arrow from={[220, 62]} to={[276, 88]} />
    <Area x={6} y={94} w={212} h={186} tone='link' />
    <Label x={74} y={118} tone='text' size={15} bold>
      식당 A
    </Label>
    <Name x={144} y={118}>
      프로세스
    </Name>
    <Person x={60} y={138} tone='accent' />
    <Person x={164} y={138} tone='accent' />
    <Label x={60} y={184}>
      내 도마
    </Label>
    <Label x={164} y={184}>
      내 도마
    </Label>
    <Name x={112} y={156}>
      스레드
    </Name>
    <Name x={112} y={184}>
      스택
    </Name>
    <Card x={24} y={200} w={176} title='함께 쓰는 냉장고' tag='힙' />
    <Area x={230} y={94} w={124} h={186} tone='link' />
    <Label x={292} y={118} tone='text' size={15} bold>
      식당 B
    </Label>
    <Person x={292} y={138} />
    <Card x={240} y={200} w={104} title='B 냉장고' lines={['A는 못 연다']} />
    <Arrow from={[112, 286]} to={[150, 316]} tone='accent' dashed />
    <Arrow from={[292, 286]} to={[214, 316]} dashed />
    <Card
      x={56}
      y={322}
      w={248}
      title='푸드코트의 공용 화구'
      tag='CPU 코어'
      lines={['관리인(운영체제)이 순서를 정한다']}
      tone='accent'
    />
  </Picture>
);
