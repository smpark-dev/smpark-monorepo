import { injectable } from 'inversify';

import Code from '@domain/code/entities/Code';
import CodeChallenge from '@domain/code/value-objects/CodeChallenge';
import BaseId from '@domain/shared/value-objects/BaseId';

import type { ICodeCollection } from '@infrastructure/interfaces/collections/ICodeCollection';

@injectable()
class CodeMapper {
  // 엔티티의 만료 시각은 초 단위 숫자, DB는 TTL 인덱스를 위해 Date로 저장한다
  static toDatabase(code: Code, userId: BaseId): ICodeCollection {
    return {
      code: code.code.getValue(),
      userId: userId.getValue(),
      clientId: code.clientId.getValue(),
      redirectUri: code.redirectUri.getValue(),
      codeChallenge: code.codeChallenge.getValue(),
      expiresAt: new Date(code.expiresAt.getValue() * 1000),
    };
  }

  static toEntity(data: ICodeCollection): Code {
    return Code.create(
      data.code,
      data.clientId,
      Math.floor(data.expiresAt.getTime() / 1000),
      data.redirectUri,
      CodeChallenge.restore(data.codeChallenge),
    );
  }
}

export default CodeMapper;
