import crypto from 'crypto';

import { injectable, inject } from 'inversify';
import { Collection } from 'mongodb';

import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import AuthToken from '@domain/token/value-objects/AuthToken';
import MongoDB from '@infrastructure/database/MongoDB';

import type {
  ITokenRepository,
  UsedRefreshToken,
} from '@domain/token/interfaces/repository/ITokenRepository';
import type { ITokenCollection } from '@infrastructure/interfaces/collections/ITokenCollection';

// refresh 토큰은 충분히 긴 무작위 값이라 비밀번호용 느린 해시(argon2)가 아니라 SHA-256이면 된다.
// DB가 유출돼도 해시로는 토큰을 쓸 수 없다.
const hashToken = (token: AuthToken): string =>
  crypto.createHash('sha256').update(token.getValue()).digest('hex');

@injectable()
class TokenRepository implements ITokenRepository {
  private collection: Collection<ITokenCollection>;

  constructor(@inject(MongoDB) database: MongoDB) {
    this.collection = database.getCollection('refresh_tokens');
  }

  async save(data: {
    refreshToken: AuthToken;
    userId: BaseId;
    clientId: BaseClientId;
    familyId: string;
    expiresAt: Date;
  }): Promise<void> {
    await this.collection.insertOne({
      tokenHash: hashToken(data.refreshToken),
      userId: data.userId.getValue(),
      clientId: data.clientId.getValue(),
      familyId: data.familyId,
      usedAt: null,
      expiresAt: data.expiresAt,
      createdAt: new Date(),
    });
  }

  async markUsed(
    refreshToken: AuthToken,
    clientId: BaseClientId,
    now: Date,
  ): Promise<UsedRefreshToken | null> {
    // usedAt이 비어 있을 때만 now를 넣는다($ifNull). 처음 쓴 시각을 덮어쓰지 않아야
    // 유예 시간을 "처음 사용"부터 잴 수 있다. returnDocument: 'before'로 표시 전 상태를 받는다.
    const before = await this.collection.findOneAndUpdate(
      { tokenHash: hashToken(refreshToken), clientId: clientId.getValue() },
      [{ $set: { usedAt: { $ifNull: ['$usedAt', now] } } }],
      { returnDocument: 'before' },
    );
    if (!before) {
      return null;
    }
    return {
      userId: BaseId.validate(before.userId),
      familyId: before.familyId,
      usedAt: before.usedAt ?? null,
    };
  }

  async revokeFamily(familyId: string): Promise<void> {
    await this.collection.deleteMany({ familyId });
  }

  async revokeFamilyOf(refreshToken: AuthToken, clientId: BaseClientId): Promise<void> {
    const found = await this.collection.findOne({
      tokenHash: hashToken(refreshToken),
      clientId: clientId.getValue(),
    });
    if (found) {
      await this.revokeFamily(found.familyId);
    }
  }
}

export default TokenRepository;
