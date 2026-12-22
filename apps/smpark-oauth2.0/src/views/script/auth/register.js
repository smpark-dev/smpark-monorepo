import { checkSpace, validateId, validateEmail, readJson, showFormMessage, setFlashMessage } from '../utils/utils.js';

  const registerForm = document.getElementById('registerForm');

  // 오류·완료 문구는 경고창 대신 폼 위 안내 띠에 보여 준다
  const messageEl = document.getElementById('formMessage');
  const showMessage = (text, kind) => showFormMessage(messageEl, text, kind);


  // ---------- 비밀번호 규칙 실시간 안내 (최종 검사는 서버의 PasswordPolicy) ----------
  const idInput = document.getElementById('regInputId');
  const pwInput = document.getElementById('regInputPassword');
  const pwConfirmInput = document.getElementById('regInputPasswordConfirm');
  const pwHint = document.getElementById('pwHint');
  const pwConfirmHint = document.getElementById('pwConfirmHint');
  const pwHintDefault = pwHint ? pwHint.textContent : '';

  // 길이·아이디 조건을 어기면 이유를 돌려준다(흔한 비밀번호 목록은 서버에서만 검사한다)
  const passwordProblem = (pw, id) => {
    if (pw.length < 8 || pw.length > 64) {
      return '비밀번호는 8자 이상 64자 이하로 입력해 주세요.';
    }
    if (id && pw.toLowerCase().includes(id.toLowerCase())) {
      return '비밀번호에 아이디를 넣을 수 없습니다.';
    }
    return '';
  };

  const setHint = (el, text, state) => {
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-ok', state === 'ok');
    el.classList.toggle('is-bad', state === 'bad');
  };

  const showPasswordState = () => {
    if (!pwInput || !pwConfirmInput) return;
    const pw = pwInput.value;
    const confirm = pwConfirmInput.value;

    if (!pw) {
      setHint(pwHint, pwHintDefault, '');
    } else {
      const problem = passwordProblem(pw, idInput ? idInput.value.trim() : '');
      setHint(pwHint, problem || '길이와 아이디 조건을 지켰습니다.', problem ? 'bad' : 'ok');
    }

    if (!confirm) {
      setHint(pwConfirmHint, '', '');
    } else {
      const same = pw === confirm;
      setHint(
        pwConfirmHint,
        same ? '비밀번호가 일치합니다.' : '비밀번호가 일치하지 않습니다.',
        same ? 'ok' : 'bad',
      );
    }
  };

  [idInput, pwInput, pwConfirmInput].forEach((el) => {
    if (el) el.addEventListener('input', showPasswordState);
  });

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await registerCheck();
    });
  }

  const registerCheck = async () => {
    showMessage('');
    const id = document.getElementById('regInputId').value.trim();
    const pw = document.getElementById('regInputPassword').value.trim();
    const pwConfirm = document.getElementById('regInputPasswordConfirm').value.trim();
    const email = document.getElementById('regInputEmail').value.trim();
    const name = document.getElementById('regInputName').value.trim();

    if (!id) {
      showMessage('아이디를 입력해주세요.');
      document.getElementById('regInputId').focus();
      return false;
    }
    if (!pw) {
      showMessage('패스워드를 입력해주세요.');
      document.getElementById('regInputPassword').focus();
      return false;
    }
    const pwRuleProblem = passwordProblem(pw, id);
    if (pwRuleProblem) {
      showMessage(pwRuleProblem);
      document.getElementById('regInputPassword').focus();
      return false;
    }
    if (!pwConfirm) {
      showMessage('비밀번호 확인을 입력해주세요.');
      document.getElementById('regInputPasswordConfirm').focus();
      return false;
    }
    if (pw !== pwConfirm) {
      showMessage('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      document.getElementById('regInputPasswordConfirm').focus();
      return false;
    }
    if (!email) {
      showMessage('이메일을 입력해주세요.');
      document.getElementById('regInputEmail').focus();
      return false;
    }

    if (checkSpace(id) || checkSpace(pw) || checkSpace(email)) {
      showMessage('공백은 사용하실 수 없습니다.');
      document.getElementById('regInputId').focus();
      return false;
    }

    if (!validateId(id)) {
      showMessage('특수문자는 사용하실 수 없습니다.');
      document.getElementById('regInputId').focus();
      return false;
    }

    if (!validateEmail(email)) {
      showMessage('이메일 아이디 @ 도메인주소 형식을 지켜주세요.');
      document.getElementById('regInputEmail').focus();
      return false;
    }

    try {
      NProgress.start();
      const response = await fetch('/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id, password: pw, passwordConfirm: pwConfirm, email, name }),
      });

      const result = await readJson(response);
      if (response.ok && result.verificationEmailSent === false) {
        // 가입은 됐지만 메일을 못 보냈다. 로그인 화면이 아니라 다시 받는 화면으로 간다(안내는 그 화면에 있다)
        window.location.replace(result.redirect);
      } else if (response.ok) {
        // 앱 로그인 화면에서 왔으면 가입 뒤 그 화면으로 돌아간다(서버가 검사한 주소만 들어 있음)
        const returnTo = registerForm.dataset.returnTo;
        // 이메일 인증 안내는 이동한 화면(로그인 화면)의 안내 띠에 보여 준다
        if (result.message) {
          setFlashMessage(
            returnTo ? `${result.message} 인증을 마친 뒤 이 화면에서 로그인해 주세요.` : result.message,
          );
        }
        if (returnTo || result.redirect) {
          window.location.replace(returnTo || result.redirect);
        }
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      showMessage(error.message);
    } finally {
      NProgress.done();
    }
  };
