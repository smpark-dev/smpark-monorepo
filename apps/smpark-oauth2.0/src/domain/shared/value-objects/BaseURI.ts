import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

type URIName = 'REDIRECT_URI' | 'ADDRESS_URI';
type uriType = string | null | undefined;

class BaseURI {
  #uri: string;

  constructor(uri: uriType) {
    this.#uri = uri?.trim() || '';
  }

  static validate(uri: uriType, uriName: URIName): BaseURI {
    if (!uri || uri.trim() === '') {
      const errorMessage =
        uriName === 'REDIRECT_URI'
          ? ERROR_MESSAGES.VALIDATION.MISSING.REDIRECT_URI
          : ERROR_MESSAGES.VALIDATION.MISSING.ADDRESS_URI;
      throw new DomainError('INVALID', errorMessage);
    }

    if (!BaseURI.isAllowed(uri.trim())) {
      const errorMessage =
        uriName === 'REDIRECT_URI'
          ? ERROR_MESSAGES.VALIDATION.FORMAT.REDIRECT_URI
          : ERROR_MESSAGES.VALIDATION.FORMAT.ADDRESS_URI;
      throw new DomainError('INVALID', errorMessage);
    }

    return new BaseURI(uri);
  }

  /**
   * 앱 주소 규칙: Google OAuth의 리디렉션 URI 규칙과 같게 한다(RFC 6749 3.1.2, OAuth 2.1 방향)
   * - 전체 주소여야 한다(https://로 시작). "evil.com/cb"처럼 scheme이 없으면 안 된다
   * - https만 허용. 로컬 개발 주소(localhost, 127.0.0.1, [::1])만 http 허용
   * - 호스트에 IP 주소를 그대로 쓸 수 없다(로컬 IP는 예외)
   * - #fragment, user:password@, * (와일드카드)는 안 된다
   * 정규식 대신 URL 파서로 검사한다(브라우저·서버가 실제로 해석하는 방식과 같게)
   */
  private static isAllowed(uri: string): boolean {
    let url: URL;
    try {
      url = new URL(uri);
    } catch {
      return false;
    }
    const host = url.hostname;
    const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(host);
    const isRawIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[');
    const schemeOk = url.protocol === 'https:' || (url.protocol === 'http:' && isLoopback);
    return (
      schemeOk &&
      !(isRawIp && !isLoopback) &&
      !uri.includes('#') &&
      !uri.includes('*') &&
      !url.username &&
      !url.password
    );
  }

  getValue(): string {
    return this.#uri;
  }
}

export default BaseURI;
