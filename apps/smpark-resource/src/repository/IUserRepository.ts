// 사용자 조회 저장소. 서비스는 이 인터페이스만 알고, MongoDB인지는 모른다(테스트에서 가짜로 바꿔 끼움)
export type UserProfile = { id: string; name: string; email: string };

export interface IUserRepository {
  findById(id: string): Promise<UserProfile | null>;
}
