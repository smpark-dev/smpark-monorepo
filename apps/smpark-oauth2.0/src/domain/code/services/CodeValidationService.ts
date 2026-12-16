import { inject, injectable } from 'inversify';

import { ERROR_MESSAGES } from '@constants/errorMessages';
import Clients from '@domain/clients/entities/Clients';
import Code from '@domain/code/entities/Code';
import { CustomError } from '@domain/shared/errors/CustomError';
import BaseId from '@domain/shared/value-objects/BaseId';

import type { ICodeRepository } from '@domain/code/interfaces/repository/ICodeRepository';
import type { ICodeValidationService } from '@domain/code/interfaces/services/ICodeValidationService';

@injectable()
class CodeValidationService implements ICodeValidationService {
  constructor(@inject('ICodeRepository') private codeRepository: ICodeRepository) {}

  async validateCode(
    codeRequest: string | undefined,
    clientId: string,
  ): Promise<{ code: Code; userId: BaseId }> {
    const validatedRequestCode = Code.validateCode(codeRequest);
    const validatedClientId = Clients.validateClientsId(clientId);

    // 꺼내는 순간 DB에서 지워진다. 이후 같은 code는 다시 쓸 수 없다.
    const consumed = await this.codeRepository.consume(validatedRequestCode, validatedClientId);
    if (!consumed) {
      throw new CustomError(400, ERROR_MESSAGES.NOT_FOUND.CODE);
    }

    if (Code.validateExpiresAt(consumed.code.expiresAt.getValue()).isExpired()) {
      throw new CustomError(401, ERROR_MESSAGES.VALIDATION.EXPIRED.CODE);
    }

    return consumed;
  }
}
export default CodeValidationService;
