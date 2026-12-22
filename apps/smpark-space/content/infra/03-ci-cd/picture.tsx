import { Area, Arrow, Card, Label, Name, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={452}
    label='요리사가 새 조리법을 제출하면(PR) 자동 검사대가 재료와 맛을 확인한다(CI: 린트, 테스트, 빌드). 통과하면 한 번만 만들어 포장한다(빌드 결과물). 같은 포장을 직원 시식(스테이징)에 먼저 내고, 문제가 없으면 손님상(운영)에 낸다.'
    caption='포장은 한 번만 합니다. 시식한 것과 손님상에 나가는 것이 같은 포장이어야 시식이 의미가 있습니다.'
  >
    <Person x={40} y={14} tone='accent' />
    <Label x={40} y={62}>
      요리사
    </Label>
    <Arrow from={[64, 34]} to={[100, 34]} tone='accent' />
    <Card x={106} y={6} w={248} title='새 조리법을 낸다' tag='PR (코드 변경)' />
    <Arrow from={[230, 66]} to={[230, 92]} tone='accent' />
    <Area x={6} y={98} w={348} h={114} tone='link' />
    <Label x={20} y={122} tone='text' size={15} bold anchor='start'>
      자동 검사대
    </Label>
    <Name x={106} y={122} anchor='start'>
      CI
    </Name>
    <Card x={16} y={134} w={102} title='글자 확인' tag='린트 · 타입' />
    <Card x={129} y={134} w={102} title='맛 확인' tag='테스트' />
    <Card x={242} y={134} w={102} title='조리 확인' tag='빌드' />
    <Arrow from={[180, 218]} to={[180, 244]} tone='accent' />
    <Label x={192} y={236} anchor='start'>
      모두 통과해야 합친다
    </Label>
    <Card
      x={66}
      y={250}
      w={228}
      title='한 번만 포장한다'
      tag='빌드 결과물 (이미지)'
      tone='accent'
    />
    <Arrow from={[120, 312]} to={[92, 344]} tone='accent' />
    <Card x={6} y={350} w={150} title='직원 시식' tag='스테이징' lines={['먼저 먹어 본다']} />
    <Arrow from={[160, 388]} to={[200, 388]} tone='accent' />
    <Card
      x={206}
      y={350}
      w={148}
      title='손님상'
      tag='운영'
      lines={['같은 포장 그대로']}
      tone='accent'
    />
    <Name x={180} y={444}>
      CD
    </Name>
  </Picture>
);
