import { MongoBinary } from 'mongodb-memory-server-core';

/**
 * jest globalSetup: 모든 테스트 파일이 시작되기 전에 딱 한 번 실행된다.
 * 메모리 MongoDB 실행 파일을 미리 받아 둔다(이미 있으면 그대로 쓴다).
 * 이게 없으면 처음 실행할 때 통합 테스트 파일들이 동시에 같은 파일을 받다가
 * 다운로드가 꼬여 MD5 검사에 실패할 수 있다.
 */
export default async function downloadMongoBinary(): Promise<void> {
  await MongoBinary.getPath();
}
