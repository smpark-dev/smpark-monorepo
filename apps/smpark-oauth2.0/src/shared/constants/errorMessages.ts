export const ERROR_MESSAGES = {
  REVOKE: {
    UNSUPPORTED_ACCESS_TOKEN:
      'access 토큰은 폐기할 수 없습니다(서명으로 검증하는 토큰이라 만료될 때까지 유효). refresh 토큰을 폐기하세요.',
  },
  LOGIN: {
    REQUIRED: '로그인이 필요한 서비스입니다.',
    LOCKED: '로그인에 여러 번 실패했습니다. 15분 뒤에 다시 시도해 주세요.',
  },
  SCOPE_CONSENT: {
    UPDATE_FAILURE: 'scope 동의여부를 업데이트하는 중 문제가 발생했습니다. 다시 시도해 주세요.',
  },
  SERVER: {
    ISSUE: '서버에 문제가 발생했습니다. 나중에 다시 시도해 주세요.',
  },
  RATE_LIMIT: {
    EXCEEDED: '해당 IP의 요청이 너무 많습니다. 잠시 후에 다시 시도해 주세요.',
  },
  REQUEST_ORIGIN: {
    FORBIDDEN:
      '다른 사이트에서 보낸 요청은 처리할 수 없습니다. 이 사이트의 화면에서 다시 시도해 주세요.',
  },
  CONSENT: {
    UPDATE_FAILURE: '동의 여부 업데이트에 실패했습니다.',
  },
  NOT_FOUND: {
    CHAT_SITE: '채팅을 쓰지 않는 사이트입니다. 앱 등록에서 채팅 관리자를 먼저 넣어 주세요.',
    CHAT_MANAGER: '가입하지 않은 아이디는 채팅 관리자로 넣을 수 없습니다.',
    USER: '등록되지 않은 유저입니다.',
    CODE: '등록되지 않은 코드입니다.',
    CLIENT: '등록되지 않은 클라이언트 입니다.',
    CLIENT_ID: '등록되지 않은 클라이언트 아이디 입니다.',
    PAGE: '페이지를 찾을 수 없습니다.',
    SCOPE: '허용 데이터 제공 범위가 없습니다.',
    CREDENTIAL: '생성 요청이 모두 누락되었습니다.',
    TOKEN: '등록되지 않은 토큰입니다.',
  },
  EMAIL_VERIFICATION: {
    REQUIRED: '이메일 인증이 필요합니다. 가입할 때 받은 메일의 링크를 눌러 주세요.',
    INVALID_LINK: '인증 링크가 올바르지 않거나 만료되었습니다. 인증 메일을 다시 받아 주세요.',
    SEND_FAILED: '인증 메일을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
  },
  VALIDATION: {
    MISSING: {
      PASSWORD_CONFIRM: '비밀번호 확인을 입력해 주세요.',
      CODE_CHALLENGE: 'code_challenge가 필요합니다(PKCE).',
      CODE_VERIFIER: 'code_verifier가 필요합니다(PKCE).',
      ID: 'id가 존재하지 않습니다.',
      PASSWORD: 'password가 존재하지 않습니다.',
      NAME: 'name이 존재하지 않습니다.',
      EMAIL: 'email이 존재하지 않습니다.',
      CLIENT_ID: 'client_id가 존재하지 않습니다.',
      CLIENT_SECRET: 'client_secret가 존재하지 않습니다.',
      REDIRECT_URI: 'redirect_uri가 존재하지 않습니다.',
      GRANT_TYPE: 'grant_type이 존재하지 않습니다.',
      CODE: 'code가 존재하지 않습니다.',
      STATUS: '존재하지 않는 status입니다.',
      RESPONSE_TYPE: 'response_type이 존재하지 않습니다.',
      SCOPE: 'scope가 존재하지 않습니다.',
      CONSENT_UPDATE: 'consent_update가 존재하지 않습니다.',
      ADDRESS_URI: 'address_uri가 존재하지 않습니다.',
      APPLICATION_NAME: 'application_name이 존재하지 않습니다.',
      TOKEN: 'token이 존재하지 않습니다.',
      CREDENTIAL: 'client_id, client_secret, api_key가 존재하지 않습니다.',
      EXPIRED: 'expiresAt이 존재하지 않습니다.',
    },
    MISMATCH: {
      CHAT_RETURN_URL: '돌아갈 주소가 앱 등록에 적은 홈페이지 주소와 다릅니다.',
      CHAT_MANAGER:
        '이 사이트의 채팅 관리자가 아닙니다. 다른 계정으로 들어가려면 "처음으로"에서 로그아웃해 주세요.',
      PASSWORD_CONFIRM: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
      CLIENT_ID: '등록된 client_id와 요청된 client_id가 일치하지 않습니다.',
      CLIENT_SECRET: '등록된 client_secret와 요청된 client_secret가 일치하지 않습니다.',
      REDIRECT_URI: '등록된 redirect_uri와 요청된 redirect_uri가 일치하지 않습니다.',
      ADDRESS_URI: '등록된 address_uri와 요청된 address_uri가 일치하지 않습니다.',
      CODE: '등록된 code와 요청된 code가 일치하지 않습니다.',
      CODE_VERIFIER: 'code_verifier가 code_challenge와 일치하지 않습니다.',
      CREDENTIALS: '아이디 또는 패스워드가 일치하지 않습니다.',
    },
    FORMAT: {
      PASSWORD_LENGTH: '비밀번호는 8자 이상 64자 이하로 입력해 주세요.',
      PASSWORD_CONTAINS_ID: '비밀번호에 아이디를 넣을 수 없습니다.',
      PASSWORD_COMMON: '너무 흔한 비밀번호입니다. 다른 비밀번호를 사용해 주세요.',
      CODE_CHALLENGE: 'code_challenge 형식이 올바르지 않습니다(S256 결과 43자).',
      USERNAME: '아이디는 영문으로 시작하는 4~16자의 영문, 숫자, 밑줄(_)만 사용 가능합니다.',
      EMAIL: '이메일 주소가 형식에 맞지 않습니다.',
      NAME: '이름은 1~15자로 구성되어야 합니다.',
      ADDRESS_URI:
        'address_uri(홈페이지 주소)는 https://로 시작하는 전체 주소여야 합니다(로컬 개발 주소만 http 허용, IP 주소·#·* 불가).',
      REDIRECT_URI:
        'redirect_uri(Authorization Callback URL)는 https://로 시작하는 전체 주소여야 합니다(로컬 개발 주소만 http 허용, IP 주소·#·* 불가).',
      TOKEN: '토큰 형식이 올바르지 않습니다. 유효한 토큰을 제공해 주세요.',
      AUTHENTICATION: '잘못된 형식의 클라이언트 인증 정보입니다. "Basic" 형식을 사용해야 합니다.',
      SCOPE: '잘못된 형식의 scope 정보입니다.',
      MANAGER_LIST: '채팅 관리자 목록의 형식이 올바르지 않습니다.',
      MANAGER_COUNT: '채팅 관리자는 5명까지 넣을 수 있습니다.',
      CLIENT_ID: 'client_id의 타입이 일치하지 않습니다.',
      CLIENT_SECRET: 'client_secret의 타입이 일치하지 않습니다.',
      API_KEY: 'api_key의 타입이 일치하지 않습니다.',
    },
    UNSUPPORTED: {
      CODE_CHALLENGE_METHOD: 'code_challenge_method는 S256만 지원합니다.',
      RESPONSE_TYPE: 'response_type은 code만 지원됩니다.',
      GRANT_TYPE: 'grant_type은 authorization_code 또는 refresh_token만 지원됩니다.',
    },
    EXPIRED: {
      TOKEN: '세션이 만료되었습니다. 다시 로그인해 주세요.',
      CODE: '코드의 유효기간이 만료되었습니다.',
    },
    REUSED: {
      TOKEN: '이미 사용된 토큰입니다. 다시 로그인해 주세요.',
    },
    DUPLICATE: {
      ID: '이미 등록된 아이디입니다.',
      EMAIL: '이미 등록된 이메일입니다.',
    },
  },
};
