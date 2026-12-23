import { Area, Arrow, Card, Label, Name, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={470}
    label='잡지 편집부에서 기사 하나가 나가는 길. 아이디어 상자(백로그)에서 이번 호에 실을 것(스프린트)을 고르고, 쓰고(진행 중), 동료가 읽고(리뷰), 교정하고(QA), 인쇄한다(배포). 나간 뒤 큰 오타가 있으면 급히 고쳐 다시 낸다(핫픽스).'
    caption='회사에서 듣는 말은 대부분 이 길의 어느 한 칸을 가리킵니다.'
  >
    <Card x={6} y={6} w={150} title='아이디어 상자' tag='백로그' lines={['중요한 순서로 쌓는다']} />
    <Arrow from={[160, 44]} to={[198, 44]} tone='accent' />
    <Card
      x={204}
      y={6}
      w={150}
      title='이번 호에 실을 것'
      tag='스프린트'
      lines={['기간을 정해 고른다']}
      tone='accent'
    />
    <Arrow from={[279, 86]} to={[279, 114]} tone='accent' />
    <Area x={6} y={120} w={348} h={190} tone='link' />
    <Label x={20} y={144} tone='text' size={15} bold anchor='start'>
      편집부 벽의 판
    </Label>
    <Name x={128} y={144} anchor='start'>
      보드 (카드 하나 = 이슈)
    </Name>
    <Card x={16} y={156} w={98} title='쓸 것' tag='투두 (To Do)' />
    <Arrow from={[116, 184]} to={[128, 184]} tone='accent' />
    <Card x={131} y={156} w={98} title='쓰는 중' tag='진행 중' />
    <Arrow from={[231, 184]} to={[243, 184]} tone='accent' />
    <Card x={246} y={156} w={98} title='동료가 읽기' tag='코드 리뷰' />
    <Arrow from={[295, 214]} to={[295, 236]} tone='accent' />
    <Card x={214} y={242} w={130} title='교정 보기' tag='QA' />
    <Arrow from={[210, 270]} to={[152, 270]} tone='accent' />
    <Card x={16} y={242} w={130} title='다 됐다' tag='완료의 정의' tone='link' />
    <Arrow from={[81, 300]} to={[81, 340]} tone='accent' />
    <Card x={6} y={346} w={150} title='인쇄해서 내보내기' tag='배포 · 릴리스' tone='accent' />
    <Arrow from={[160, 374]} to={[198, 374]} dashed />
    <Card x={204} y={346} w={150} title='급한 오타 고치기' tag='핫픽스' />
    <Label x={180} y={432}>
      편집부 사람들이 매일 아침 판 앞에 잠깐 모인다
    </Label>
    <Name x={180} y={454}>
      데일리 스크럼
    </Name>
  </Picture>
);
