import { Area, Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={440}
    label='함께 산을 오르는 팀. 출발 전에 서로 장비를 확인한다(코드 리뷰). 오르는 동안 예상 도착 시각을 무전으로 알린다(일정 공유). 사고가 나면 원인을 따지기 전에 사람부터 구한다(장애 대응). 내려와서 무엇을 바꿀지 적는다(포스트모템). 적은 것은 다음 산행의 장비 확인에 들어간다.'
    caption='장비를 보는 것이지 사람을 평가하는 것이 아닙니다. 그래서 편하게 묻고 빨리 알릴 수 있습니다.'
  >
    <Card
      x={6}
      y={6}
      w={348}
      title='출발 전: 서로 장비를 봐 준다'
      tag='코드 리뷰'
      lines={['“고리가 풀려 있어요” (사람이 아니라 장비 이야기)']}
      tone='link'
    />
    <Arrow from={[180, 86]} to={[180, 110]} tone='accent' />
    <Card
      x={6}
      y={116}
      w={348}
      title='오르는 중: 늦으면 바로 무전한다'
      tag='일정 산정 · 공유'
      lines={['“3시 도착 예정이었는데 4시쯤 될 것 같아요”']}
    />
    <Arrow from={[180, 196]} to={[180, 220]} dashed />
    <Label x={192} y={214} anchor='start'>
      사고가 났다면
    </Label>
    <Area x={6} y={226} w={348} h={98} tone='accent' />
    <Name x={20} y={248} anchor='start'>
      장애 대응
    </Name>
    <Card x={16} y={258} w={98} title='알린다' lines={['바로, 짧게']} />
    <Arrow from={[117, 286]} to={[128, 286]} tone='accent' />
    <Card x={131} y={258} w={98} title='먼저 구한다' lines={['복구가 우선']} tone='accent' />
    <Arrow from={[232, 286]} to={[243, 286]} tone='accent' />
    <Card x={246} y={258} w={98} title='원인을 찾는다' lines={['그다음에']} />
    <Arrow from={[180, 330]} to={[180, 352]} tone='accent' />
    <Card
      x={6}
      y={358}
      w={348}
      title='내려와서: 다음을 위해 적는다'
      tag='포스트모템 · 회고'
      lines={['누구 탓이 아니라, 무엇을 바꿀까']}
      tone='link'
    />
  </Picture>
);
