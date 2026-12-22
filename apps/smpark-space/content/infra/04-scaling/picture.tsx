import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={446}
    label='계산대 앞에 줄이 길어졌다. 방법 하나는 더 빠른 계산원으로 바꾸는 것(스케일 업), 다른 하나는 계산대를 늘리는 것(스케일 아웃)이다. 늘리려면 안내 직원(로드 밸런서)이 손님을 나누고, 손님 정보는 계산대가 아니라 공용 보관함(Redis)에 둔다. 모든 계산대가 쓰는 창고(DB)가 다음 병목이 된다.'
    caption='계산대를 늘리면 줄은 다음으로 느린 곳에 생깁니다. 대개 창고(DB)입니다.'
  >
    <Card
      x={6}
      y={6}
      w={158}
      title='더 빠른 한 대'
      tag='스케일 업'
      lines={['쉽지만 한계가 있다']}
    />
    <Card
      x={196}
      y={6}
      w={158}
      title='여러 대로 늘리기'
      tag='스케일 아웃'
      lines={['나눠 받는다']}
      tone='accent'
    />
    <Arrow from={[275, 86]} to={[230, 110]} tone='accent' />
    <Card x={86} y={116} w={188} title='안내 직원' tag='로드 밸런서' tone='link' />
    <Arrow from={[130, 176]} to={[66, 204]} />
    <Arrow from={[180, 176]} to={[180, 204]} />
    <Arrow from={[230, 176]} to={[294, 204]} dashed />
    <Area x={6} y={210} w={348} h={84} />
    <Person x={62} y={224} />
    <Person x={180} y={224} />
    <Person x={296} y={224} tone='accent' />
    <Label x={62} y={272}>
      계산대 1
    </Label>
    <Label x={180} y={272}>
      계산대 2
    </Label>
    <Label x={296} y={272} tone='accent' bold>
      바쁘면 추가
    </Label>
    <Name x={296} y={288}>
      오토스케일링
    </Name>
    <Arrow from={[92, 300]} to={[92, 332]} />
    <Arrow from={[268, 300]} to={[268, 332]} tone='accent' />
    <Card
      x={6}
      y={338}
      w={168}
      title='공용 보관함'
      tag='Redis (세션 등)'
      lines={['어느 계산대든 본다']}
    />
    <Card
      x={186}
      y={338}
      w={168}
      title='하나뿐인 창고'
      tag='DB'
      lines={['여기가 다음 병목']}
      tone='accent'
    />
    <Label x={180} y={436}>
      손님을 기억하지 않는 계산대라야 마음껏 늘릴 수 있다
    </Label>
  </Picture>
);
