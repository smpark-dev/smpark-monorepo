import { Arrow, Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={420}
    label='위: 비밀번호에 사람마다 다른 소금(솔트)을 넣고 아주 느린 믹서(Argon2id)로 갈아, 갈린 결과(해시)만 장부에 적는다. 아래: 로그인할 때는 입력한 것을 같은 소금으로 같은 믹서에 갈아 장부와 같은지 본다. 되돌리지 않는다.'
    caption='갈린 주스로 과일을 되돌릴 수 없듯, 장부를 도둑맞아도 비밀번호가 바로 드러나지 않습니다.'
  >
    <Label x={12} y={20} tone='text' size={15} bold anchor='start'>
      가입할 때
    </Label>
    <Card x={6} y={32} w={100} title='과일' tag='비밀번호' />
    <Label x={118} y={66} tone='text' size={18} bold>
      +
    </Label>
    <Card x={130} y={32} w={100} title='내 소금' tag='솔트' tone='accent' />
    <Arrow from={[234, 60]} to={[252, 60]} />
    <Card x={256} y={32} w={98} title='느린 믹서' tag='Argon2id' tone='link' />
    <Label x={12} y={112} anchor='start'>
      소금은 사람마다 다르다. 같은 과일도 다른 주스
    </Label>
    <Arrow from={[318, 94]} to={[290, 136]} />
    <Card
      x={56}
      y={140}
      w={248}
      title='장부에는 주스와 소금만'
      tag='해시 + 솔트'
      lines={['과일(비밀번호)은 적지 않는다']}
      tone='accent'
    />
    <line x1={6} y1={234} x2={354} y2={234} stroke='rgb(var(--c-border))' />
    <Label x={12} y={260} tone='text' size={15} bold anchor='start'>
      로그인할 때
    </Label>
    <Card x={6} y={272} w={100} title='넣은 과일' lines={['+ 장부의 소금']} />
    <Arrow from={[110, 300]} to={[128, 300]} />
    <Card x={132} y={272} w={96} title='같은 믹서' lines={['다시 간다']} tone='link' />
    <Arrow from={[232, 300]} to={[250, 300]} />
    <Card x={254} y={272} w={100} title='같은가?' lines={['주스끼리 비교']} tone='accent' />
    <Label x={180} y={362} tone='text' bold>
      그리고 문 앞에서는
    </Label>
    <Label x={180} y={384}>
      너무 많이 시도하면 늦추고 (요청 제한)
    </Label>
    <Label x={180} y={404}>
      하나 더 확인한다 (다중 인증 MFA)
    </Label>
  </Picture>
);
