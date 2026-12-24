import { Arrow, Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={452}
    label='집을 지어 달라는 손님을 만난 건축가의 다섯 걸음. 누가 어떻게 살지 묻고(요구사항), 몇 명이 살지 셈하고(어림 계산), 큰 방 배치를 그리고(전체 구조), 중요한 곳을 자세히 그리고(깊이 들어가기), 약한 곳을 스스로 찾는다(병목과 트레이드오프).'
    caption='그리기부터 시작하지 않습니다. 앞의 두 걸음이 뒤의 그림을 정합니다.'
  >
    <Card
      x={6}
      y={6}
      w={348}
      title='① 누가, 어떻게 살 집인가요?'
      tag='요구사항 정리'
      lines={['꼭 필요한 것과 이번에 뺄 것을 정한다']}
      tone='accent'
    />
    <Arrow from={[180, 86]} to={[180, 102]} tone='accent' />
    <Card
      x={6}
      y={108}
      w={348}
      title='② 몇 명이 살고, 짐은 얼마나?'
      tag='어림 계산 (QPS · 저장 용량)'
      lines={['정확한 숫자보다 자릿수']}
    />
    <Arrow from={[180, 188]} to={[180, 204]} tone='accent' />
    <Card
      x={6}
      y={210}
      w={348}
      title='③ 큰 방부터 배치하기'
      tag='API · 데이터 모델 · 전체 구조'
      lines={['손님 → 문 → 서버 → 창고']}
    />
    <Arrow from={[180, 290]} to={[180, 306]} tone='accent' />
    <Card
      x={6}
      y={312}
      w={162}
      h={92}
      title='④ 중요한 곳 자세히'
      tag='깊이 들어가기'
      lines={['어려운 한두 곳만']}
    />
    <Arrow from={[171, 358]} to={[187, 358]} tone='accent' />
    <Card
      x={192}
      y={312}
      w={162}
      h={92}
      title='⑤ 약한 곳 찾기'
      tag='병목 · 트레이드오프'
      lines={['내가 먼저 말한다']}
      tone='accent'
    />
    <Label x={180} y={430}>
      막히면 ①로 돌아가 “무엇이 더 중요한가요?”를 묻는다
    </Label>
  </Picture>
);
