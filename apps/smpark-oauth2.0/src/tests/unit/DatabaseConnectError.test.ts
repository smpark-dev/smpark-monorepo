import MongoDB from '@infrastructure/database/MongoDB';
import Redis from '@infrastructure/database/Redis';

/**
 * DB 연결에 실패하면 "무엇이 실패했나"(메시지)와 함께 "왜 실패했나"(원래 에러)를 cause로 남겨야 한다.
 * 예전에는 원래 에러를 버려서 로그에 "Failed to connect to MongoDB"만 남고 원인을 알 수 없었다.
 */
// Jest는 테스트를 별도 실행 공간(vm)에서 돌려서, Node 내부에서 만든 에러(예: URL 파싱의 TypeError)는
// instanceof Error가 거짓이 될 수 있다. 그래서 "에러 메시지를 가진 객체인가"로 확인한다.
const expectErrorCause = (error: Error) => {
  expect(error.cause).toEqual(expect.objectContaining({ message: expect.any(String) }));
};

describe('DB 연결 실패 시 원인(cause) 보존', () => {
  it('MongoDB: 잘못된 주소면 원래 에러를 cause로 함께 던진다', async () => {
    const db = new MongoDB('not-a-mongodb-uri', 'test');

    const error = await db.connect().catch((e: Error) => e);

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe('Failed to connect to MongoDB');
    expectErrorCause(error as Error);
  });

  it('Redis: 잘못된 주소면 원래 에러를 cause로 함께 던진다', async () => {
    const redis = new Redis('not-a-redis-url');

    const error = await redis.connect().catch((e: Error) => e);

    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toBe('Failed to connect to Redis');
    expectErrorCause(error as Error);
  });
});
