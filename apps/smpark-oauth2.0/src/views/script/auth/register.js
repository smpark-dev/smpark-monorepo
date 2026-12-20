import { checkSpace, validateId, validateEmail, readJson } from '../utils/utils.js';

  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await registerCheck();
    });
  }

  const registerCheck = async () => {
    const id = document.getElementById('regInputId').value.trim();
    const pw = document.getElementById('regInputPassword').value.trim();
    const pwConfirm = document.getElementById('regInputPasswordConfirm').value.trim();
    const email = document.getElementById('regInputEmail').value.trim();
    const name = document.getElementById('regInputName').value.trim();

    if (!id) {
      alert('아이디를 입력해주세요.');
      document.getElementById('regInputId').focus();
      return false;
    }
    if (!pw) {
      alert('패스워드를 입력해주세요.');
      document.getElementById('regInputPassword').focus();
      return false;
    }
    if (!pwConfirm) {
      alert('비밀번호 확인을 입력해주세요.');
      document.getElementById('regInputPasswordConfirm').focus();
      return false;
    }
    if (pw !== pwConfirm) {
      alert('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      document.getElementById('regInputPasswordConfirm').focus();
      return false;
    }
    if (!email) {
      alert('이메일을 입력해주세요.');
      document.getElementById('regInputEmail').focus();
      return false;
    }

    if (checkSpace(id) || checkSpace(pw) || checkSpace(email)) {
      alert('공백은 사용하실 수 없습니다.');
      document.getElementById('regInputId').focus();
      return false;
    }

    if (!validateId(id)) {
      alert('특수문자는 사용하실 수 없습니다.');
      document.getElementById('regInputId').focus();
      return false;
    }

    if (!validateEmail(email)) {
      alert('이메일 아이디 @ 도메인주소 형식을 지켜주세요.');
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
      if (response.ok) {
        // 이메일 인증 안내
        if (result.message) {
          alert(result.message);
        }
        if (result.redirect) {
          window.location.replace(result.redirect);
        }
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      NProgress.done();
    }
  };
