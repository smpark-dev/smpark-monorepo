/** 붙이는 사이트가 정하는 글과 그림 */
export type ChatPanelContent = {
  title: string;
  /** 이름 아래 한 줄(예: 보통 하루 안에 답해요) */
  subtitle?: string;
  /** 아직 한마디도 하지 않았을 때 보이는 인사 */
  greeting: string;
  description?: string;
  /** 프로필 그림의 주소 */
  avatar?: string;
  /** 첫 인사 화면의 그림 주소 */
  picture?: string;
  /** 누르면 입력 칸에 들어가는 시작 문구 */
  starters?: string[];
};
