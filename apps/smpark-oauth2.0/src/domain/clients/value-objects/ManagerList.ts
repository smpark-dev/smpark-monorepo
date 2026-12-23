import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

// 앱 하나의 채팅에 답할 수 있는 사람 수
export const MAX_MANAGERS = 5;

/** 채팅에 답하는 사람의 아이디 목록. 빈칸과 겹치는 아이디는 뺀다 */
class ManagerList {
  #managerList: string[];

  constructor(managerList: string[]) {
    if (!Array.isArray(managerList) || !managerList.every((item) => typeof item === 'string')) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.MANAGER_LIST);
    }
    const ids = managerList.map((item) => item.trim()).filter((item) => item !== '');
    this.#managerList = [...new Set(ids)];
  }

  /** 새로 저장할 때만 수를 확인한다. 이미 저장된 목록은 그대로 읽는다 */
  static validate(managerList: string[]): ManagerList {
    const list = new ManagerList(managerList);
    if (list.getValue().length > MAX_MANAGERS) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.MANAGER_COUNT);
    }
    return list;
  }

  has(id: string): boolean {
    return this.#managerList.includes(id);
  }

  getValue(): string[] {
    return this.#managerList;
  }
}

export default ManagerList;
