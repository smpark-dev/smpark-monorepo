import { Card, Label, Name, Picture } from '@content/picture';

const Row = ({
  y,
  tag,
  name,
  steps,
  note,
}: {
  y: number;
  tag: string;
  name: string;
  steps: { title: string; where: string; tone?: 'plain' | 'link' | 'accent' }[];
  note: string;
}) => (
  <g>
    <Name x={10} y={y + 16} anchor='start'>
      {tag}
    </Name>
    <Label x={52} y={y + 16} tone='text' bold anchor='start'>
      {name}
    </Label>
    {steps.map((step, i) => (
      <Card
        key={step.title}
        x={6 + i * 118}
        y={y + 26}
        w={112}
        title={step.title}
        lines={[step.where]}
        tone={step.tone}
      />
    ))}
    <Label x={10} y={y + 102} anchor='start'>
      {note}
    </Label>
  </g>
);

export const Overview = () => (
  <Picture
    height={366}
    label='세 가지 방식이 화면을 만드는 곳과 때. CSR 밀키트: 재료를 받아 집(브라우저)에서 조리해 먹는다. SSR 주문 즉시 조리: 주문이 오면 가게(서버)에서 조리하고, 받아서 먹는다. SSG 도시락: 문 열기 전에 미리 만들어 두고 바로 건넨다.'
    caption='색이 칠해진 칸이 "조리", 곧 HTML을 만드는 때와 장소입니다. 나머지 차이는 모두 여기서 나옵니다.'
  >
    <Row
      y={0}
      tag='CSR'
      name='밀키트'
      steps={[
        { title: '재료 받기', where: '빈 HTML + JS' },
        { title: '조리', where: '집 (브라우저)', tone: 'accent' },
        { title: '식사', where: '화면이 보인다' },
      ]}
      note='처음은 늦다. 그 뒤로는 가게에 덜 물어본다'
    />
    <Row
      y={122}
      tag='SSR'
      name='주문 즉시 조리'
      steps={[
        { title: '주문', where: '페이지 요청' },
        { title: '조리', where: '가게 (서버)', tone: 'accent' },
        { title: '식사', where: '화면이 보인다' },
      ]}
      note='늘 갓 만든 것. 주문마다 주방이 바쁘다'
    />
    <Row
      y={244}
      tag='SSG'
      name='미리 만든 도시락'
      steps={[
        { title: '조리', where: '문 열기 전 (빌드)', tone: 'accent' },
        { title: '주문', where: '페이지 요청' },
        { title: '식사', where: '바로 보인다' },
      ]}
      note='가장 빠르다. 대신 모두 같은 도시락이다'
    />
  </Picture>
);
