import { Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={408}
    label='상황이 바뀌면(state 변경) 작가가 새 장면 지시서를 쓴다(렌더). 무대 감독이 이전 지시서와 비교해 달라진 곳을 찾는다(재조정). 무대 담당이 진짜 무대에서 달라진 것만 바꾼다(커밋).'
    caption='지시서는 통째로 새로 쓰지만, 무대는 달라진 곳만 손댑니다. 렌더와 화면 변경은 다른 일입니다.'
  >
    <Card x={90} y={6} w={180} title='상황이 바뀐다' tag='state 변경' tone='accent' />
    <Arrow from={[180, 66]} to={[180, 90]} tone='accent' />
    <Name x={10} y={116} anchor='start'>
      ① 렌더
    </Name>
    <Label x={62} y={116} anchor='start'>
      지시서를 새로 쓴다
    </Label>
    <Card x={6} y={128} w={160} title='이전 지시서' lines={['의자: 왼쪽', '조명: 노랑']} />
    <Card
      x={194}
      y={128}
      w={160}
      title='새 지시서'
      lines={['의자: 왼쪽', '조명: 파랑']}
      tone='link'
    />
    <Arrow from={[86, 212]} to={[136, 240]} />
    <Arrow from={[274, 212]} to={[224, 240]} />
    <Card x={70} y={246} w={220} title='“조명만 다르네”' tag='② 재조정 (비교)' tone='accent' />
    <Arrow from={[180, 306]} to={[180, 328]} tone='accent' />
    <Card
      x={6}
      y={334}
      w={348}
      title='진짜 무대에서 조명만 바꾼다'
      tag='③ 커밋 (DOM)'
      tone='link'
    />
  </Picture>
);
