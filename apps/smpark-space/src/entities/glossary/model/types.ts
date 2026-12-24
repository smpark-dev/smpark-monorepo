export interface GlossaryEntry {
  // 화면에 보이는 이름(예: 리졸버)
  term: string;
  // 원어(예: resolver)
  en?: string;
  // 면접에서 말할 한글 발음(예: 리졸버)
  reading?: string;
  // 기초 지식 없이도 읽히는 한두 문장
  plain: string;
  // 예시나 덧붙임(선택)
  example?: string;
  // 이 용어를 자세히 다루는 장('분야/장'). 있으면 풀이 아래에 링크를 단다(선택)
  chapter?: string;
}
