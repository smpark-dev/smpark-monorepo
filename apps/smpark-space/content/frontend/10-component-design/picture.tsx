import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={424}
    label='코너가 바꿔 달라는 신청서를 낸다(액션). 편성 담당이 신청서와 지금 편성표를 보고 새 편성표를 만든다(리듀서). 편성표는 한 곳에 있다(스토어). 바뀌었다고 알리면 각 코너는 자기가 보는 줄만 확인한다(셀렉터). 다른 방송국에서 받은 녹화본은 따로 보관한다(서버 상태).'
    caption='편성표는 누구도 직접 고치지 않습니다. 신청서를 내고, 바뀐 줄을 보는 코너만 다시 준비합니다.'
  >
    <Card
      x={6}
      y={6}
      w={164}
      title='음악 코너'
      tag='컴포넌트'
      lines={['“한 곡 더 넣자”']}
      tone='accent'
    />
    <Card x={190} y={6} w={164} title='날씨 코너' tag='컴포넌트' lines={['날씨 줄만 본다']} />
    <Arrow from={[88, 78]} to={[88, 112]} tone='accent' />
    <Label x={100} y={100} anchor='start' tone='accent' bold>
      신청서(액션)
    </Label>
    <Card
      x={6}
      y={118}
      w={164}
      title='편성 담당'
      tag='리듀서'
      lines={['지금 표 + 신청서', '→ 새 편성표']}
      tone='accent'
    />
    <Arrow from={[88, 208]} to={[88, 236]} tone='accent' />
    <Card
      x={6}
      y={242}
      w={348}
      title='편성표 한 장'
      tag='스토어'
      lines={['음악: 3곡 → 4곡', '날씨: 맑음']}
      tone='link'
    />
    <Arrow from={[272, 240]} to={[272, 84]} tone='link' />
    <Name x={262} y={164} anchor='end'>
      셀렉터
    </Name>
    <Label x={282} y={158} anchor='start'>
      날씨 줄은
    </Label>
    <Label x={282} y={176} anchor='start'>
      그대로네
    </Label>
    <Card
      x={6}
      y={348}
      w={348}
      title='다른 방송국에서 받은 녹화본'
      tag='서버 상태'
      lines={['오래되면 새로 받는다. 편성표와 따로 둔다']}
    />
  </Picture>
);
