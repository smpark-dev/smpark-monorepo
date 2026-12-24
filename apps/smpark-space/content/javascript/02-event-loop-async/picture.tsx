import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={424}
    label='요리사 한 명이 조리대(콜 스택)에서 일한다. 오래 걸리는 일은 오븐(브라우저나 Node.js)에 맡긴다. 끝난 일은 두 줄로 돌아온다. 급한 쪽지(마이크로태스크)는 조리대가 비면 전부 처리하고, 일반 주문서(태스크)는 한 번에 한 장만 처리한다.'
    caption='조리대가 비면 급한 쪽지를 모두 처리하고, 그다음 주문서를 한 장만 집습니다. 이것을 계속 되풀이합니다.'
  >
    <Area x={6} y={6} w={204} h={136} tone='accent' />
    <Person x={46} y={28} tone='accent' />
    <Label x={46} y={78}>
      한 명뿐
    </Label>
    <Label x={136} y={34} tone='text' size={15} bold>
      조리대
    </Label>
    <Name x={136} y={53}>
      콜 스택
    </Name>
    <Label x={136} y={80}>
      지금 하는 요리는
    </Label>
    <Label x={136} y={98}>
      끝까지 마친다
    </Label>
    <Arrow from={[216, 60]} to={[248, 60]} />
    <Label x={232} y={48}>
      맡긴다
    </Label>
    <Card
      x={254}
      y={16}
      w={100}
      h={110}
      title='오븐'
      tag='브라우저'
      lines={['타이머', '네트워크']}
      tone='link'
    />
    <Arrow from={[290, 132]} to={[290, 186]} />
    <Label x={282} y={164} anchor='end'>
      다 되면 줄에 선다
    </Label>
    <Card
      x={150}
      y={192}
      w={204}
      title='① 급한 쪽지'
      tag='마이크로태스크'
      lines={['있는 대로 전부 처리']}
      tone='accent'
    />
    <Card x={150} y={282} w={204} title='② 일반 주문서' tag='태스크' lines={['한 장만 집는다']} />
    <path d='M144 229 H100 V152' fill='none' stroke='rgb(var(--c-accent))' strokeWidth={1.8} />
    <Arrow from={[100, 170]} to={[100, 148]} tone='accent' />
    <path d='M144 319 H50 V152' fill='none' stroke='rgb(var(--c-muted))' strokeWidth={1.8} />
    <Arrow from={[50, 170]} to={[50, 148]} />
    <Label x={180} y={386} tone='text' bold>
      빈 조리대 → ① 전부 → (화면 그리기) → ② 한 장
    </Label>
    <Name x={180} y={408}>
      이벤트 루프
    </Name>
  </Picture>
);
