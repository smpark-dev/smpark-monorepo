import { checkSpace, checkSpecial, readJson, showFormMessage, takeFlashMessage } from '../utils/utils.js';

  const oauthLoginForm = document.getElementById('oauthLoginForm');

  // 오류·완료 문구는 경고창 대신 폼 위 안내 띠에 보여 준다
  const messageEl = document.getElementById('formMessage');
  const showMessage = (text, kind) => showFormMessage(messageEl, text, kind);
  // 앞 화면에서 남긴 안내(가입 완료 등)가 있으면 보여 준다
  const flash = takeFlashMessage();
  if (flash) showMessage(flash, 'ok');


  if (oauthLoginForm) {
    oauthLoginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await oauthLoginCheck();
    });
  }


  const oauthLoginCheck = async () => {
    showMessage('');
    const id = document.getElementById('oauthInputId').value;
    const pw = document.getElementById('oauthInputPassword').value;

    // 로그인 폼 빈칸 검사
    if (!id) {
      showMessage('아이디를 입력해주세요.');
      document.getElementById('oauthInputId').focus();
      return false;
    }
    if (!pw) {
      showMessage('패스워드를 입력해주세요.');
      document.getElementById('oauthInputPassword').focus();
      return false;
    }

    if (checkSpace(id) || checkSpace(pw)) {
      showMessage('공백은 사용하실 수 없습니다.');
      document.getElementById('oauthInputId').focus();
      return false;
    }
    if (checkSpecial(id)) {
      showMessage('특수문자는 사용하실 수 없습니다.');
      document.getElementById('oauthInputId').focus();
      return false;
    }

    // FormData 객체를 일반 객체로 변환
    const oauthLoginForm = document.getElementById('oauthLoginForm');
    const formData = new FormData(oauthLoginForm);
    const loginData = {};

    formData.forEach((value, key) => {
      loginData[key] = value;
    });

    try {
      NProgress.start();
      const response = await fetch('/oauth/authorize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData),
      });

      const result = await readJson(response);
      if (response.ok) {
        if (result.redirect) {
          window.location.replace(result.redirect);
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
