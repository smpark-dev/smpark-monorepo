import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={390}
    label='책에서 수아를 찾는 두 방법. 찾아보기가 없으면 첫 쪽부터 끝까지 다 넘긴다(풀 테이블 스캔). 찾아보기(인덱스)가 있으면 맨 위에서 ㄱ~ㄹ, ㅁ~ㅅ, ㅇ~ㅎ 가운데 하나를 고르고, 그 아래에서 수아 412쪽을 찾아 바로 그 쪽을 편다.'
    caption='한 단계 내려갈 때마다 볼 범위가 확 줄어듭니다. 그래서 책이 두꺼워져도 몇 걸음이면 찾습니다.'
  >
    <Label x={180} y={20} tone='text' size={15} bold>
      “수아”를 찾아 주세요
    </Label>
    <Name x={180} y={40}>
      SELECT … WHERE name = &apos;수아&apos;
    </Name>
    <Arrow from={[214, 50]} to={[214, 72]} tone='accent' />
    <Card x={118} y={78} w={236} title='ㄱ~ㄹ │ ㅁ~ㅅ │ ㅇ~ㅎ' tag='B-트리의 맨 위' tone='accent' />
    <Arrow from={[236, 134]} to={[236, 160]} tone='accent' />
    <Card
      x={118}
      y={166}
      w={236}
      title='민지 88 · 수아 412 · 승우 27'
      tag='B-트리의 맨 아래'
      tone='accent'
    />
    <Label x={296} y={246} tone='accent'>
      412쪽으로!
    </Label>
    <Arrow from={[236, 222]} to={[236, 262]} tone='accent' />
    <Label x={52} y={104} tone='text' bold>
      찾아보기가
    </Label>
    <Label x={52} y={123} tone='text' bold>
      없다면
    </Label>
    <Arrow from={[52, 134]} to={[52, 262]} dashed />
    <Label x={62} y={180} anchor='start'>
      1쪽,
    </Label>
    <Label x={62} y={198} anchor='start'>
      2쪽,
    </Label>
    <Label x={62} y={216} anchor='start'>
      3쪽…
    </Label>
    <Card
      x={6}
      y={268}
      w={348}
      title='책 본문'
      tag='테이블'
      lines={['412쪽: 수아, 010-1234-5678, 서울']}
      tone='link'
    />
    <Name x={52} y={364}>
      풀 스캔
    </Name>
    <Label x={52} y={382}>
      끝까지 다 본다
    </Label>
    <Name x={236} y={364}>
      인덱스 사용
    </Name>
    <Label x={236} y={382}>
      그 쪽만 편다
    </Label>
  </Picture>
);
