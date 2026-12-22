import { Area, Card, Label, Picture } from '@content/picture';

export const Overview = () => (
  <Picture
    height={424}
    label='상태를 어디에 둘지 묻는 순서. 원본이 본사(서버)에 있나? 그렇다면 서버 상태 라이브러리. 주소로 공유하거나 새로 고침해도 남아야 하나? 그렇다면 URL. 한 사람만 쓰나? 자기 메모판, useState. 옆 사람과 함께 쓰나? 가까운 부모로 올리기. 가게 전체가 쓰나? 공용 게시판, Context나 전역 상태.'
    caption='위에서부터 차례로 물어봅니다. 처음으로 "네"가 나온 곳이 그 상태의 자리입니다.'
  >
    <Label x={180} y={20} tone='text' size={15} bold>
      이 정보는 어디에 적어 둘까?
    </Label>
    <Area x={6} y={32} w={348} h={68} tone='accent' />
    <Label x={20} y={60} tone='text' bold anchor='start'>
      원본이 본사에 있나?
    </Label>
    <Label x={20} y={82} anchor='start'>
      상품 목록, 재고
    </Label>
    <Card x={212} y={38} w={134} title='본사에 확인' tag='서버 상태' tone='accent' />
    <Area x={6} y={110} w={348} h={68} />
    <Label x={20} y={138} tone='text' bold anchor='start'>
      주소로 나누고 싶나?
    </Label>
    <Label x={20} y={160} anchor='start'>
      검색어, 페이지 번호
    </Label>
    <Card x={212} y={116} w={134} title='주소창' tag='URL' />
    <Area x={6} y={188} w={348} h={68} />
    <Label x={20} y={216} tone='text' bold anchor='start'>
      나만 쓰나?
    </Label>
    <Label x={20} y={238} anchor='start'>
      입력 중인 글자, 열림·닫힘
    </Label>
    <Card x={212} y={194} w={134} title='내 메모판' tag='useState' />
    <Area x={6} y={266} w={348} h={68} />
    <Label x={20} y={294} tone='text' bold anchor='start'>
      옆 사람도 쓰나?
    </Label>
    <Label x={20} y={316} anchor='start'>
      목록과 상세가 함께 보는 선택
    </Label>
    <Card x={212} y={272} w={134} title='팀장 메모판' tag='부모로 올리기' />
    <Area x={6} y={344} w={348} h={74} tone='link' />
    <Label x={20} y={372} tone='text' bold anchor='start'>
      가게 전체가 쓰나?
    </Label>
    <Label x={20} y={394} anchor='start'>
      로그인한 사람, 화면 테마
    </Label>
    <Card x={212} y={353} w={134} title='공용 게시판' tag='Context 등' tone='link' />
  </Picture>
);
