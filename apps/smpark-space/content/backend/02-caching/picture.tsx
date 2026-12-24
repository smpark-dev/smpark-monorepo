import { Arrow, Card, Label, Person, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={362}
    label='손님이 자료를 찾으면 먼저 안내대의 복사본(캐시)을 본다. 있으면 바로 준다. 없으면 지하 서고의 원본(DB)을 찾아 복사본을 만들고, 버릴 시각을 적어 안내대에 둔다. 원본이 바뀌면 안내대의 복사본을 버린다.'
    caption='진짜는 언제나 서고의 원본입니다. 복사본은 빨리 주려고 둔 것이라, 버려도 다시 만들 수 있습니다.'
  >
    <Person x={62} y={16} />
    <Label x={62} y={64} tone='text' bold>
      손님 (요청)
    </Label>
    <Arrow from={[84, 34]} to={[142, 58]} />
    <Label x={118} y={28} anchor='start'>
      ① 먼저 안내대를 본다
    </Label>
    <Card
      x={148}
      y={50}
      w={204}
      title='안내대의 복사본'
      tag='캐시 (Redis)'
      lines={['가깝고 빠르지만 자리가 좁다']}
      tone='accent'
    />
    <Arrow from={[144, 100]} to={[76, 86]} tone='accent' />
    <Label x={14} y={116} tone='accent' anchor='start'>
      ② 있으면 바로 준다
    </Label>
    <Arrow from={[196, 126]} to={[196, 230]} />
    <Label x={186} y={160} anchor='end'>
      ③ 없으면
    </Label>
    <Label x={186} y={178} anchor='end'>
      서고로 간다
    </Label>
    <Arrow from={[300, 230]} to={[300, 126]} tone='link' />
    <Label x={290} y={196} tone='link' anchor='end'>
      ④ 복사본을
    </Label>
    <Label x={290} y={214} tone='link' anchor='end'>
      놓아 둔다
    </Label>
    <Card
      x={148}
      y={236}
      w={204}
      title='지하 서고의 원본'
      tag='DB'
      lines={['멀지만 언제나 진짜']}
      tone='link'
    />
    <Label x={14} y={262} tone='text' bold anchor='start'>
      복사본에는
    </Label>
    <Label x={14} y={281} anchor='start'>
      버릴 시각을
    </Label>
    <Label x={14} y={300} anchor='start'>
      적어 둔다 (TTL)
    </Label>
    <Label x={180} y={340}>
      원본을 고치면 안내대의 복사본은 버린다
    </Label>
  </Picture>
);
