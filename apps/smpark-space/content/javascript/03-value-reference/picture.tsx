import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={420}
    label='위: 숫자 같은 원시 값은 쪽지에 값이 직접 적혀 있어 복사하면 서로 상관없다. 아래: 객체는 쪽지에 집 주소가 적혀 있어, 쪽지를 복사해도 같은 집을 가리킨다. 한 명이 벽을 칠하면 다른 사람이 가도 칠해져 있다. 얕은 복사는 새 집을 짓지만 안에 적힌 별장 주소는 그대로 베낀다.'
    caption='쪽지를 복사하는 것과 집을 새로 짓는 것은 다릅니다. 얕은 복사는 그 중간입니다.'
  >
    <Name x={10} y={20} anchor='start'>
      원시 타입
    </Name>
    <Label x={78} y={20} anchor='start'>
      쪽지에 값을 직접 적는다
    </Label>
    <Card x={40} y={32} w={120} title='쪽지 a' lines={['30']} />
    <Card x={200} y={32} w={120} title='쪽지 b' lines={['30 → 31로 고침']} />
    <Label x={180} y={108}>
      b를 고쳐도 a는 그대로
    </Label>
    <line x1={6} y1={124} x2={354} y2={124} stroke='rgb(var(--c-border))' />
    <Name x={10} y={150} anchor='start'>
      참조 타입
    </Name>
    <Label x={78} y={150} anchor='start'>
      쪽지에 집 주소를 적는다
    </Label>
    <Card x={6} y={162} w={104} title='쪽지 a' lines={['장미길 7']} />
    <Card x={128} y={162} w={104} title='쪽지 b' lines={['장미길 7']} />
    <Card x={250} y={162} w={104} title='쪽지 c' lines={['장미길 8']} tone='link' />
    <Arrow from={[58, 218]} to={[84, 256]} tone='accent' />
    <Arrow from={[180, 218]} to={[154, 256]} tone='accent' />
    <Arrow from={[302, 218]} to={[302, 256]} tone='link' />
    <Card
      x={36}
      y={262}
      w={166}
      title='장미길 7의 집'
      tag='객체'
      lines={['b가 칠하면 a도 본다']}
      tone='accent'
    />
    <Card
      x={226}
      y={262}
      w={128}
      title='장미길 8'
      tag='얕은 복사'
      lines={['새로 지은 집']}
      tone='link'
    />
    <Arrow from={[120, 342]} to={[156, 370]} dashed />
    <Arrow from={[290, 342]} to={[254, 370]} dashed />
    <Card x={104} y={376} w={202} h={38} title='별장은 하나 (안쪽 객체)' />
  </Picture>
);
