import { Arrow, Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={432}
    label='포스터를 만드는 순서. 원고(HTML)와 꾸밈 지시서(CSS)를 합쳐 붙일 것만 고르고(렌더 트리), 자리를 재고(레이아웃), 칠하고(페인트), 투명 필름을 겹친다(합성). 크기를 바꾸면 자리 재기부터, 색을 바꾸면 칠하기부터, 필름만 움직이면 겹치기만 다시 한다.'
    caption='위에서 아래로 한 번에 내려갑니다. 무엇을 바꾸느냐에 따라 어디부터 다시 하는지가 달라집니다.'
  >
    <Card x={6} y={6} w={108} title='원고' tag='HTML → DOM' />
    <Card x={124} y={6} w={122} title='꾸밈 지시서' tag='CSS → CSSOM' />
    <Arrow from={[60, 62]} to={[92, 88]} />
    <Arrow from={[185, 62]} to={[154, 88]} />
    <Card x={26} y={92} w={200} title='붙일 것만 고르기' tag='렌더 트리' />
    <Arrow from={[126, 148]} to={[126, 172]} />
    <Card x={26} y={178} w={200} title='자리와 크기 재기' tag='레이아웃' />
    <Arrow from={[126, 234]} to={[126, 258]} />
    <Card x={26} y={264} w={200} title='칠하기' tag='페인트' />
    <Arrow from={[126, 320]} to={[126, 344]} />
    <Card x={26} y={350} w={200} title='투명 필름 겹치기' tag='합성' />
    <Arrow from={[262, 204]} to={[232, 204]} tone='accent' />
    <Label x={354} y={196} tone='text' bold anchor='end'>
      크기를 바꾸면
    </Label>
    <Label x={354} y={214} tone='accent' anchor='end'>
      여기부터 다시
    </Label>
    <Arrow from={[262, 290]} to={[232, 290]} tone='accent' />
    <Label x={354} y={282} tone='text' bold anchor='end'>
      색을 바꾸면
    </Label>
    <Label x={354} y={300} tone='accent' anchor='end'>
      여기부터 다시
    </Label>
    <Arrow from={[262, 376]} to={[232, 376]} tone='accent' />
    <Label x={354} y={368} tone='text' bold anchor='end'>
      필름만 움직이면
    </Label>
    <Label x={354} y={386} tone='accent' anchor='end'>
      여기만 다시
    </Label>
  </Picture>
);
