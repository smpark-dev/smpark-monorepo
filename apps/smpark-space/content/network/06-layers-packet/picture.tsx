import { Area, Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={430}
    label='물건(HTTP 데이터)을 상자에 담고 송장에 호수를 적는다(TCP, 포트). 도시와 건물 주소를 붙인다(IP 주소). 이번에 갈 물류센터 표를 붙인다(이더넷, MAC 주소). 물류센터를 지날 때마다 맨 바깥 표만 새것으로 바뀌고, 안쪽 주소는 그대로다. 도착하면 바깥부터 차례로 뜯는다.'
    caption='안쪽 주소(IP)는 끝까지 그대로이고, 맨 바깥 표(MAC)는 물류센터마다 바뀝니다. NAT를 지나는 경우는 11장에서 다룹니다.'
  >
    <Area x={6} y={6} w={348} h={186} tone='accent' />
    <Label x={18} y={28} tone='text' bold anchor='start'>
      이번 구간 표
    </Label>
    <Name x={100} y={28} anchor='start'>
      이더넷 · MAC 주소
    </Name>
    <Area x={20} y={38} w={320} h={142} tone='link' />
    <Label x={32} y={60} tone='text' bold anchor='start'>
      최종 주소
    </Label>
    <Name x={100} y={60} anchor='start'>
      IP · IP 주소
    </Name>
    <Area x={34} y={70} w={292} h={98} />
    <Label x={46} y={92} tone='text' bold anchor='start'>
      상자와 호수
    </Label>
    <Name x={126} y={92} anchor='start'>
      TCP · 포트 번호
    </Name>
    <Card x={50} y={102} w={260} title='보낼 물건' tag='HTTP 데이터' tone='link' />
    <Arrow from={[180, 198]} to={[180, 222]} tone='accent' />
    <Card x={6} y={228} w={100} title='우리 집' lines={['차례로 싼다']} />
    <Card x={130} y={228} w={100} title='물류센터' tag='라우터' tone='accent' />
    <Card x={254} y={228} w={100} title='받는 집' lines={['차례로 뜯는다']} />
    <Arrow from={[108, 256]} to={[127, 256]} tone='accent' />
    <Arrow from={[232, 256]} to={[251, 256]} tone='accent' />
    <Label x={118} y={306} tone='accent' bold>
      표 1
    </Label>
    <Label x={242} y={306} tone='accent' bold>
      표 2 (새로 붙임)
    </Label>
    <Label x={180} y={328}>
      최종 주소는 끝까지 같다
    </Label>
    <line x1={6} y1={344} x2={354} y2={344} stroke='rgb(var(--c-border))' />
    <Name x={48} y={370}>
      응용 (L7)
    </Name>
    <Name x={136} y={370}>
      전송 (L4)
    </Name>
    <Name x={224} y={370}>
      네트워크 (L3)
    </Name>
    <Name x={314} y={370}>
      링크 (L2)
    </Name>
    <Label x={48} y={392}>
      무엇을
    </Label>
    <Label x={136} y={392}>
      어느 프로그램
    </Label>
    <Label x={224} y={392}>
      어느 컴퓨터
    </Label>
    <Label x={314} y={392}>
      다음 어디로
    </Label>
  </Picture>
);
