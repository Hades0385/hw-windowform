(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});
  var overlay = document.getElementById('loading-screen');
  var shell = document.getElementById('game-shell');
  var status = document.getElementById('loading-message');
  var progress = document.getElementById('loading-progress');
  var value = document.getElementById('loading-percent');
  var retry = document.getElementById('loading-retry');
  var state = 'loading';

  function setProgress(percent, message) {
    if (state !== 'loading' || !Number.isFinite(percent)) return;
    var next = Math.max(0, Math.min(100, Math.round(percent)));
    progress.setAttribute('aria-valuenow', String(next));
    progress.style.setProperty('--loading-progress', String(next / 100));
    value.textContent = next + '%';
    if (message && status.textContent !== message) status.textContent = message;
  }

  function revealMenu() {
    overlay.hidden = true;
    shell.removeAttribute('inert');
    shell.setAttribute('aria-busy', 'false');
  }

  function finish() {
    if (state !== 'loading') return;
    setProgress(100, '準備完成');
    state = 'finished';
    shell.classList.remove('is-loading');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealMenu();
      return;
    }
    overlay.classList.add('is-leaving');
    window.setTimeout(revealMenu, 240);
  }

  function fail(message) {
    if (state !== 'loading') return;
    state = 'failed';
    overlay.classList.add('has-error');
    status.textContent = message || '遊戲載入失敗，請重新載入頁面。';
    progress.hidden = true;
    value.hidden = true;
    retry.hidden = false;
  }

  retry.addEventListener('click', function () { window.location.reload(); });
  window.addEventListener('error', function (event) {
    if (event.target instanceof HTMLScriptElement && event.target.defer) {
      fail('遊戲程式載入失敗，請重新載入頁面。');
    }
  }, true);
  HW06.Loading = { setProgress: setProgress, finish: finish, fail: fail };
})();
