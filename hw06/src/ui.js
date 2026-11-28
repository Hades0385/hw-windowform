(function (global) {
  'use strict';

  var HW06 = (global.HW06 = global.HW06 || {});

  function iconMarkup(id, size, viewBoxSize) {
    return '<svg viewBox="0 0 ' + viewBoxSize + ' ' + viewBoxSize + '" width="' + size + '" height="' + size +
      '" aria-hidden="true" focusable="false"><use href="#' + id + '"></use></svg>';
  }

  var SVG_X_MINI = iconMarkup('glyph-piece-x', 22, 24);
  var SVG_O_MINI = iconMarkup('glyph-piece-o', 22, 24);
  var SVG_MAGE_BADGE = iconMarkup('glyph-turn-magic', 22, 24);
  var SVG_TURN_DONE = iconMarkup('glyph-turn-done', 22, 24);
  var SVG_X_WIN = iconMarkup('glyph-medal-x', 66, 64);
  var SVG_O_WIN = iconMarkup('glyph-medal-o', 66, 64);
  var SVG_DRAW = iconMarkup('glyph-medal-draw', 66, 64);

  var els = {};
  var cells = [];
  var callbacks = {};
  var currentMode = 'standard';
  var isPausedView = false;
  var memo = {
    boardKey: '',
    turnKey: '',
    scoreKey: '',
    modeKey: '',
    promptKey: '',
    crosshair: '',
    pointerLocked: null,
    muted: null,
    viewMode: ''
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function buildMiniBoard() {
    if (!els.miniBoard) return;
    els.miniBoard.innerHTML = '';
    cells = [];
    for (var i = 0; i < 9; i++) {
      var cell = document.createElement('div');
      cell.className = 'mini-cell';
      cell.setAttribute('role', 'gridcell');
      cell.setAttribute('aria-label', '第 ' + (i + 1) + ' 格');
      els.miniBoard.appendChild(cell);
      cells.push(cell);
    }
  }

  function syncModeRadios(mode) {
    currentMode = mode === 'shift' ? 'shift' : 'standard';
    var radios = document.querySelectorAll('input[name="game-mode"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].checked = radios[i].value === currentMode;
    }
    if (els.hudModeBtnLabel) {
      els.hudModeBtnLabel.textContent = currentMode === 'shift' ? '切標準' : '切變體';
    }
    if (els.modePill) {
      els.modePill.textContent = currentMode === 'shift' ? '動態變體 · 三子循環' : '標準模式 · 不敗';
    }
    if (els.shiftRuleNote) {
      els.shiftRuleNote.classList.toggle('hidden', currentMode !== 'shift');
    }
  }

  function formatAiSubtitle(aiStatus) {
    if (!aiStatus || !aiStatus.state) {
      return '芙莉蓮正在準備施法…';
    }
    var state = String(aiStatus.state).toLowerCase();
    if (state === 'winning_cast') {
      return '芙莉蓮正展開大型魔法陣，讓木製 O 落在致勝石格！';
    }
    if (state === 'slamming') {
      return '芙莉蓮正讓木頭 O 緩緩降落在石格上！';
    }
    if (aiStatus.isCarrying || state.indexOf('carry') !== -1 || state.indexOf('tocell') !== -1 || state.indexOf('to_cell') !== -1) {
      return '芙莉蓮用法杖讓木頭 O 飄浮搬運中';
    }
    if (state.indexOf('think') !== -1) {
      return '芙莉蓮正在思考下一步…';
    }
    if (state.indexOf('piece') !== -1 || state.indexOf('pick') !== -1) {
      return '芙莉蓮正前往場邊施展飄浮魔法…';
    }
    if (state.indexOf('plac') !== -1) {
      return '芙莉蓮正讓木頭 O 緩緩降落在石格上！';
    }
    if (state.indexOf('return') !== -1 || state.indexOf('home') !== -1) {
      return '芙莉蓮放好棋子，正走回場邊…';
    }
    return '芙莉蓮正讓木頭 O 飄向九宮格…';
  }

  function stopAndCall(e, fn) {
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    if (typeof fn === 'function') {
      fn();
    }
  }

  function init(cb) {
    callbacks = cb || {};

    els.gameShell = byId('game-shell');
    els.mainMenu = byId('main-menu');
    els.btnMainStart = byId('btn-main-start');
    els.btnMainGuide = byId('btn-main-guide');
    els.btnMainBack = byId('btn-main-back');
    els.startOverlay = byId('start-overlay');
    els.pausedPill = byId('paused-pill');
    els.btnStart = byId('btn-start');
    els.btnOverlayRestart = byId('btn-overlay-restart');

    els.resultModal = byId('result-modal');
    els.resultIllustration = byId('result-illustration');
    els.resultModeTag = byId('result-mode-tag');
    els.resultTitle = byId('result-title');
    els.resultMessage = byId('result-message');
    els.resultScorePlayer = byId('result-score-player');
    els.resultScoreDraw = byId('result-score-draw');
    els.resultScoreAi = byId('result-score-ai');
    els.btnPlayAgain = byId('btn-play-again');
    els.btnSwitchMode = byId('btn-switch-mode');
    els.btnResultLock = byId('btn-result-lock');

    els.scorePlayer = byId('score-player');
    els.scoreDraw = byId('score-draw');
    els.scoreAi = byId('score-ai');

    els.turnBanner = byId('turn-banner');
    els.turnBadgeIcon = byId('turn-badge-icon');
    els.turnTitle = byId('turn-title');
    els.turnSubtitle = byId('turn-subtitle');
    els.modePill = byId('mode-pill');
    els.pointerLockHint = byId('pointer-lock-hint');

    els.hud = byId('hud');
    els.btnMute = byId('btn-mute');
    els.btnView = byId('btn-view');
    els.viewLabel = byId('view-label');
    els.iconSoundOn = byId('icon-sound-on');
    els.iconSoundOff = byId('icon-sound-off');
    els.btnHudMode = byId('btn-hud-mode');
    els.hudModeBtnLabel = byId('hud-mode-btn-label');
    els.btnRestart = byId('btn-restart');
    els.btnHelp = byId('btn-help');

    els.miniBoard = byId('mini-board');
    els.shiftRuleNote = byId('shift-rule-note');
    els.crosshair = byId('crosshair');
    els.toastContainer = byId('toast-container');

    els.promptPill = byId('prompt-pill');
    els.promptText = byId('prompt-text');
    els.touchInteract = byId('touch-interact');
    els.touchReturn = byId('touch-return');

    buildMiniBoard();
    syncModeRadios(currentMode);

    var radios = document.querySelectorAll('input[name="game-mode"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener('change', function (e) {
        if (e.target.checked) {
          syncModeRadios(e.target.value);
          if (typeof callbacks.onModeChange === 'function') {
            callbacks.onModeChange(currentMode);
          }
        }
      });
    }

    [els.btnMainStart, els.btnStart].forEach(function (button) {
      if (!button) return;
      button.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          if (typeof callbacks.onStart === 'function') {
            callbacks.onStart(currentMode);
          } else {
            showStartOverlay(false);
          }
        });
      });
    });

    if (els.btnMainGuide) {
      els.btnMainGuide.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onMainMenuHelp);
      });
    }
    if (els.btnMainBack) {
      els.btnMainBack.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onMainMenuBack);
      });
    }

    if (els.btnOverlayRestart) {
      els.btnOverlayRestart.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          showStartOverlay(false);
          if (typeof callbacks.onRestart === 'function') {
            callbacks.onRestart();
          }
        });
      });
    }

    if (els.btnMute) {
      els.btnMute.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onToggleMute);
      });
    }

    if (els.btnView) {
      els.btnView.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onToggleView);
      });
      els.btnView.addEventListener('keydown', function (e) {
        if (e.code === 'Space') e.stopPropagation();
      });
    }

    if (els.btnHudMode) {
      els.btnHudMode.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          var nextMode = currentMode === 'standard' ? 'shift' : 'standard';
          syncModeRadios(nextMode);
          if (typeof callbacks.onModeChange === 'function') {
            callbacks.onModeChange(nextMode);
          }
        });
      });
    }

    if (els.btnRestart) {
      els.btnRestart.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onRestart);
      });
    }

    if (els.btnHelp) {
      els.btnHelp.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          // 觸發全域 KeyP 暫停流程，確保遊戲核心同步進入 paused 狀態
          try {
            global.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyP', key: 'p', bubbles: true }));
          } catch (err) {}
          if (els.startOverlay && els.startOverlay.classList.contains('hidden')) {
            showStartOverlay(true, { paused: false, mode: currentMode });
          }
        });
      });
    }

    [els.pointerLockHint, els.btnResultLock].forEach(function (button) {
      if (!button) return;
      button.addEventListener('click', function (e) {
        stopAndCall(e, callbacks.onResumePointerLock);
      });
    });

    if (els.btnPlayAgain) {
      els.btnPlayAgain.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          hideResultModal();
          if (typeof callbacks.onRestart === 'function') {
            callbacks.onRestart();
          }
        });
      });
    }

    if (els.btnSwitchMode) {
      els.btnSwitchMode.addEventListener('click', function (e) {
        stopAndCall(e, function () {
          var nextMode = currentMode === 'standard' ? 'shift' : 'standard';
          syncModeRadios(nextMode);
          hideResultModal();
          if (typeof callbacks.onModeChange === 'function') {
            callbacks.onModeChange(nextMode);
          }
        });
      });
    }

    if (els.resultModal) {
      els.resultModal.addEventListener('keydown', function (e) {
        if (e.code === 'Space') e.stopPropagation();
      });
    }
  }

  function showMainMenu(show, opts) {
    if (els.mainMenu) {
      els.mainMenu.classList.toggle('hidden', !show);
      if (!show) els.mainMenu.inert = false;
    }
    if (els.gameShell) {
      els.gameShell.classList.toggle('title-screen', Boolean(show || (opts && opts.hideHud)));
    }
  }

  function showStartOverlay(show, opts) {
    if (!els.startOverlay) return;
    opts = opts || {};
    if (opts.mode) {
      syncModeRadios(opts.mode);
    }
    isPausedView = Boolean(opts.paused || opts.isPaused || opts.canResume);
    var fromMainMenu = Boolean(show && opts.fromMainMenu);
    var returnToMainMenu = Boolean(els.mainMenu && els.mainMenu.inert && !fromMainMenu);

    if (els.pausedPill) {
      els.pausedPill.classList.toggle('hidden', !isPausedView);
    }
    if (els.btnStart) {
      els.btnStart.textContent = isPausedView ? '繼續遊戲' : '開始遊戲';
    }
    if (els.btnMainBack) els.btnMainBack.classList.toggle('hidden', !fromMainMenu);
    if (els.btnOverlayRestart) {
      els.btnOverlayRestart.classList.toggle('hidden', !isPausedView);
    }

    els.startOverlay.classList.toggle('hidden', !show);
    if (els.mainMenu) els.mainMenu.inert = fromMainMenu;
    if (fromMainMenu) {
      els.startOverlay.focus({ preventScroll: true });
    } else if (returnToMainMenu && els.btnMainGuide && !els.mainMenu.classList.contains('hidden')) {
      els.btnMainGuide.focus({ preventScroll: true });
    }
    if (show && els.pointerLockHint) {
      els.pointerLockHint.classList.add('hidden');
      memo.pointerLocked = null;
    }
  }

  function showResultModal(result) {
    if (!els.resultModal) return;
    result = result || {};
    if (result.mode) {
      syncModeRadios(result.mode);
    }
    var winner = result.winner;
    var scores = result.scores || { player: 0, ai: 0, draw: 0 };

    if (winner === 'X' || winner === 'player') {
      if (els.resultIllustration) els.resultIllustration.innerHTML = SVG_X_WIN;
      if (els.resultTitle) els.resultTitle.textContent = '修塔爾克獲勝！';
      if (els.resultMessage) {
        els.resultMessage.textContent = result.message || '你成功把木頭 X 連成一線，擊敗了芙莉蓮！';
      }
    } else if (winner === 'O' || winner === 'ai') {
      if (els.resultIllustration) els.resultIllustration.innerHTML = SVG_O_WIN;
      if (els.resultTitle) els.resultTitle.textContent = '芙莉蓮獲勝！';
      if (els.resultMessage) {
        els.resultMessage.textContent = result.message || '芙莉蓮以最後一枚木製 O 完成三連線！';
      }
    } else {
      if (els.resultIllustration) els.resultIllustration.innerHTML = SVG_DRAW;
      if (els.resultTitle) els.resultTitle.textContent = '平手收竿！';
      if (els.resultMessage) {
        els.resultMessage.textContent = result.message || '不愧是不敗模式，這場森林搬運對決難分高下！';
      }
    }

    if (els.resultModeTag) {
      els.resultModeTag.textContent =
        currentMode === 'shift' ? '動態變體 · 三子限位循環' : '標準模式 · 電腦後手不敗';
    }
    if (els.resultScorePlayer) els.resultScorePlayer.textContent = String(scores.player || 0);
    if (els.resultScoreDraw) els.resultScoreDraw.textContent = String(scores.draw || 0);
    if (els.resultScoreAi) els.resultScoreAi.textContent = String(scores.ai || 0);

    if (els.btnSwitchMode) {
      els.btnSwitchMode.title = currentMode === 'standard' ? '切換為動態變體' : '切換為標準不敗模式';
    }

    els.resultModal.classList.remove('hidden');
    if (els.gameShell) els.gameShell.classList.add('result-visible');
    if (els.pointerLockHint) {
      els.pointerLockHint.classList.add('hidden');
      memo.pointerLocked = null;
    }
  }

  function hideResultModal() {
    if (els.resultModal) {
      els.resultModal.classList.add('hidden');
    }
    if (els.gameShell) els.gameShell.classList.remove('result-visible');
    if (els.btnResultLock) els.btnResultLock.classList.add('hidden');
  }

  function updateHUD(state) {
    state = state || {};

    if (state.mode && state.mode !== memo.modeKey) {
      memo.modeKey = state.mode;
      syncModeRadios(state.mode);
    }

    var viewMode = state.viewMode === 'third' ? 'third' : 'first';
    if (viewMode !== memo.viewMode && els.btnView && els.viewLabel) {
      memo.viewMode = viewMode;
      var viewLabel = viewMode === 'third' ? '第三人稱' : '第一人稱';
      if (els.hud) els.hud.dataset.view = viewMode;
      els.viewLabel.textContent = viewLabel;
      els.btnView.setAttribute('aria-label', '切換視角，目前為' + viewLabel);
    }

    // 分數更新
    var scores = state.scores || {};
    var scoreKey = (scores.player || 0) + ':' + (scores.draw || 0) + ':' + (scores.ai || 0);
    if (scoreKey !== memo.scoreKey) {
      memo.scoreKey = scoreKey;
      if (els.scorePlayer) els.scorePlayer.textContent = String(scores.player || 0);
      if (els.scoreDraw) els.scoreDraw.textContent = String(scores.draw || 0);
      if (els.scoreAi) els.scoreAi.textContent = String(scores.ai || 0);
    }

    // 回合橫幅
    var turn = state.turn || 'player';
    var touchInput = Boolean(state.touchInput);
    var aiStatus = state.aiStatus || {};
    var turnKey =
      turn +
      '|' +
      Boolean(state.isCarrying) +
      '|' +
      (aiStatus.state || '') +
      '|' +
      Boolean(aiStatus.isCarrying) +
      '|' +
      touchInput;

    if (turnKey !== memo.turnKey && els.turnBanner) {
      memo.turnKey = turnKey;
      if (touchInput && els.touchInteract && els.touchReturn) {
        els.touchInteract.textContent = state.isCarrying ? '放置' : '撿起';
        els.touchInteract.disabled = turn !== 'player';
        els.touchReturn.hidden = !state.isCarrying;
      }
      els.turnBanner.classList.remove('tone-player', 'tone-ai', 'tone-ended');
      if (turn === 'ai') {
        els.turnBanner.classList.add('tone-ai');
        if (els.turnBadgeIcon) els.turnBadgeIcon.innerHTML = SVG_MAGE_BADGE;
        if (els.turnTitle) els.turnTitle.textContent = '輪到芙莉蓮了！(O)';
        if (els.turnSubtitle) els.turnSubtitle.textContent = formatAiSubtitle(aiStatus);
      } else if (turn === 'ended') {
        els.turnBanner.classList.add('tone-ended');
        if (els.turnBadgeIcon) els.turnBadgeIcon.innerHTML = SVG_TURN_DONE;
        if (els.turnTitle) els.turnTitle.textContent = '本局對戰結束';
        if (els.turnSubtitle) {
          els.turnSubtitle.textContent = touchInput
            ? '點按戰報中的「再玩一局」開啟下一回合'
            : '查看戰報或按 R 迅速展開下一回合';
        }
      } else {
        els.turnBanner.classList.add('tone-player');
        if (els.turnBadgeIcon) els.turnBadgeIcon.innerHTML = SVG_X_MINI;
        if (els.turnTitle) {
          els.turnTitle.textContent = state.isCarrying ? '負重搬運中！將木頭 X 放上九宮格' : '輪到修塔爾克了！搬運木頭 X';
        }
        if (els.turnSubtitle) {
          var placeHint = touchInput ? '瞄準石格後點按「放置」' : '瞄準石格按 E / 左鍵放置';
          els.turnSubtitle.textContent = state.isCarrying
            ? '雙手扛木移動速度大幅降低，' + placeHint
            : '走到森林空地邊緣的木架撿起巨大木頭「X」';
        }
      }
    }

    // 迷你九宮格雷達
    var board = Array.isArray(state.board) ? state.board : [];
    var winLine = Array.isArray(state.winLine) ? state.winLine : [];
    var nextFade = typeof state.nextFadeIndex === 'number' ? state.nextFadeIndex : -1;
    var boardKey = board.map(function (v) { return v || '_'; }).join('') + '|' + winLine.join(',') + '|' + nextFade;
    if (boardKey !== memo.boardKey && cells.length === 9) {
      memo.boardKey = boardKey;
      for (var i = 0; i < 9; i++) {
        var val = board[i];
        var cell = cells[i];
        var isWin = winLine.indexOf(i) !== -1;
        var isFade = nextFade === i && val !== null;
        cell.className = 'mini-cell';
        if (val === 'X') {
          cell.classList.add('has-x');
          cell.innerHTML = SVG_X_MINI;
        } else if (val === 'O') {
          cell.classList.add('has-o');
          cell.innerHTML = SVG_O_MINI;
        } else {
          cell.innerHTML = '';
        }
        if (isWin) cell.classList.add('is-win');
        if (isFade) cell.classList.add('is-fading');
      }
    }

    // 互動提示
    var promptText = typeof state.promptText === 'string' ? state.promptText : '';
    var promptTone = state.promptTone || 'neutral';
    var promptKey = promptText + '|' + promptTone;
    if (promptKey !== memo.promptKey && els.promptPill) {
      memo.promptKey = promptKey;
      els.promptPill.classList.toggle('hidden', !promptText);
      els.promptPill.classList.remove('tone-neutral', 'tone-action', 'tone-warn');
      els.promptPill.classList.add('tone-' + promptTone);
      if (els.promptText) els.promptText.textContent = promptText;
    }

    // 準心狀態
    var crosshairState = state.crosshairState || 'default';
    if (crosshairState !== memo.crosshair && els.crosshair) {
      memo.crosshair = crosshairState;
      els.crosshair.setAttribute('data-state', crosshairState);
    }

    // 戰報顯示時將重新鎖定滑鼠的操作留在小卡片內。
    var overlaysOpen =
      (els.mainMenu && !els.mainMenu.classList.contains('hidden')) ||
      (els.startOverlay && !els.startOverlay.classList.contains('hidden'));
    var resultOpen = els.resultModal && !els.resultModal.classList.contains('hidden');
    var canRelock = !touchInput && !overlaysOpen && state.pointerLocked === false;
    var showLockHint = canRelock && !resultOpen && turn !== 'ended';
    if (showLockHint !== memo.pointerLocked && els.pointerLockHint) {
      memo.pointerLocked = showLockHint;
      els.pointerLockHint.classList.toggle('hidden', !showLockHint);
    }
    if (els.btnResultLock) {
      els.btnResultLock.classList.toggle('hidden', !(canRelock && resultOpen));
    }

    // 靜音圖示
    var muted = Boolean(state.muted);
    if (muted !== memo.muted) {
      memo.muted = muted;
      if (els.iconSoundOn) els.iconSoundOn.classList.toggle('hidden', muted);
      if (els.iconSoundOff) els.iconSoundOff.classList.toggle('hidden', !muted);
      if (els.btnMute) {
        els.btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
        els.btnMute.title = muted ? '開啟遊戲聲音 (M)' : '關閉遊戲聲音 (M)';
      }
    }
  }

  function toast(message, durationMs) {
    if (!els.toastContainer || !message) return;
    var item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = String(message);
    els.toastContainer.appendChild(item);

    while (els.toastContainer.children.length > 3) {
      els.toastContainer.removeChild(els.toastContainer.firstChild);
    }

    var wait = typeof durationMs === 'number' && durationMs > 0 ? durationMs : 2600;
    global.setTimeout(function () {
      item.classList.add('is-leaving');
      global.setTimeout(function () {
        if (item.parentNode === els.toastContainer) {
          els.toastContainer.removeChild(item);
        }
      }, 220);
    }, wait);
  }

  HW06.UI = {
    init: init,
    showMainMenu: showMainMenu,
    showStartOverlay: showStartOverlay,
    showResultModal: showResultModal,
    hideResultModal: hideResultModal,
    updateHUD: updateHUD,
    toast: toast
  };
})(window);
