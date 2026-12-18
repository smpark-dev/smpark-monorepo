import MongoDB from '@infrastructure/database/MongoDB';

/**
 * 서버 시작 시 MongoDB 인덱스를 만든다(이미 있으면 그대로 둔다).
 *
 * unique 인덱스는 "같은 값은 하나만"을 DB가 보장하게 한다.
 * 코드에서 먼저 확인(findById 등)하더라도, 동시에 들어온 요청은 확인을 같이 통과할 수 있어서
 * 최종 보장은 DB가 해야 한다.
 *
 * 주의: 이미 중복된 데이터가 있으면 인덱스 생성이 실패하고 서버가 시작되지 않는다.
 */
export const ensureIndexes = async (database: MongoDB): Promise<void> => {
  const users = database.getCollection('users');

  await users.createIndex({ id: 1 }, { unique: true, name: 'users_id_unique' });
  await users.createIndex({ email: 1 }, { unique: true, name: 'users_email_unique' });

  // 동의는 사용자 × 앱마다 하나
  const grants = database.getCollection('grants');
  await grants.createIndex(
    { userId: 1, clientId: 1 },
    { unique: true, name: 'grants_user_client_unique' },
  );

  // code: 하나당 문서 하나. 값은 유일하고, 만료되면 MongoDB가 자동으로 지운다
  const codes = database.getCollection('authorization_codes');
  await codes.createIndex({ code: 1 }, { unique: true, name: 'authorization_codes_code_unique' });
  await codes.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0, name: 'authorization_codes_ttl' },
  );

  // refresh 토큰: 해시는 유일, 묶음(family) 폐기용 인덱스, 만료되면 자동 삭제
  const refreshTokens = database.getCollection('refresh_tokens');
  await refreshTokens.createIndex(
    { tokenHash: 1 },
    { unique: true, name: 'refresh_tokens_hash_unique' },
  );
  await refreshTokens.createIndex({ familyId: 1 }, { name: 'refresh_tokens_family' });
  await refreshTokens.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0, name: 'refresh_tokens_ttl' },
  );

  const verifications = database.getCollection('email_verifications');
  await verifications.createIndex(
    { tokenHash: 1 },
    { unique: true, name: 'email_verifications_token_unique' },
  );
  await verifications.createIndex({ userId: 1 }, { name: 'email_verifications_user' });
  // TTL: expiresAt 시각이 지나면 MongoDB가 문서를 자동으로 지운다(만료 토큰 청소)
  await verifications.createIndex(
    { expiresAt: 1 },
    { expireAfterSeconds: 0, name: 'email_verifications_ttl' },
  );
};
