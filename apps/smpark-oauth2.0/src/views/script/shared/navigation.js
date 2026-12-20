document.querySelectorAll('[data-nav="true"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');

    NProgress.start();

    window.location.href = href;

    NProgress.done();
  });
});

// 뒤로 가기 링크: 이전 페이지가 있으면 돌아가고, 없으면(주소로 바로 들어온 경우) 링크의 href로 간다.
// 예전에는 href='javascript:history.back()'이었는데, CSP가 javascript: 주소를 인라인 스크립트로 보고 막는다.
document.querySelectorAll('[data-back="true"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (window.history.length > 1) {
      e.preventDefault();
      window.history.back();
    }
  });
});
