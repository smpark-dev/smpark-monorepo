export const checkSpace = (str) => /\s/.test(str);

export const checkSpecial = (str) => /[^a-zA-Z0-9]/.test(str);

export const validateId = (id) => !/[`~!@#$%^&*|\\\'\";:\/?]/i.test(id);

export const validateEmail = (email) => {
  const email_pattern =
    /^[\w-]+(?:\.[\w-]+)*@(?:[\w-]+\.)*\w[\w-]{0,66}\.[a-z]{2,6}(?:\.[a-z]{2})?$/i;
  return email_pattern.test(email);
};

export const addEnterKeyListener = (elementId, callback) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        callback();
      }
    });
  }
};

export const copyToClipboard = (inputId) => {
  const inputElement = document.getElementById(inputId);
  if (inputElement) {
    inputElement.select();
    document.execCommand('copy');
  }
};

export const checkDuplicateArrWord = (arrList) => {
  return [...new Set(arrList)];
};

export const blankPattern = (str, id) => {
  if (str.trim().length === 0) {
    alert('아이디를 입력 해주세요.');
    const element = document.querySelector(id);
    if (element) {
      element.value = '';
      element.focus();
    }
    return false;
  }
  return true;
};

// 서버 응답을 JSON으로 읽는다. JSON이 아니면(오류 페이지, 프록시 오류 등)
// "Unexpected token '<'" 같은 문구 대신 사용자가 이해할 수 있는 안내를 던진다.
export const readJson = async (response) => {
  try {
    return await response.json();
  } catch {
    throw new Error('서버 응답을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  }
};

// 폼 위 안내 띠(.shell-alert)에 문구를 보여 준다(경고창 alert 대신). 빈 문자열이면 숨긴다
export const showFormMessage = (el, text, kind = 'error') => {
  if (!el) return;
  el.textContent = text || '';
  el.hidden = !text;
  el.classList.toggle('is-ok', kind === 'ok');
};

// 다른 화면으로 이동한 뒤 보여 줄 문구(가입 완료 안내 등). 이 탭에서 한 번 꺼내면 지운다
const FLASH_KEY = 'smpark-flash';
export const setFlashMessage = (text) => {
  try {
    sessionStorage.setItem(FLASH_KEY, text);
  } catch {
    // 저장소를 쓸 수 없는 브라우저면 안내 없이 이동한다
  }
};
export const takeFlashMessage = () => {
  try {
    const text = sessionStorage.getItem(FLASH_KEY);
    sessionStorage.removeItem(FLASH_KEY);
    return text;
  } catch {
    return null;
  }
};
