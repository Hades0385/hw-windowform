(function () {
  'use strict';

  window.HW06 = window.HW06 || {};

  var renderer = null;
  var scene = null;
  var camera = null;
  var canvas = null;
  var skipVictoryButton = null;
  var skipSpaceHeld = false;
  var worldData = null;
  var cutInBackdrop = null;
  var cutInBackdropDirty = true;
  var MENU_FRAME_MS = 1000 / 30;

  var mode = 'standard'; // 'standard' | 'shift'
  var phase = 'menu';    // 'menu' | 'starting' | 'paused' | 'playing' | 'ai_turn' | 'ai_cast' | 'ended'
  var turn = 'player';   // 'player' | 'ai' | 'ended'
  var board = new Array(9).fill(null);
  var xQueue = []; // Array of { cellIndex, piece }
  var oQueue = []; // Array of { cellIndex, piece }
  var winLine = null;
  var scores = { player: 0, ai: 0, draw: 0 };

  var matchId = 0;
  var startedOnce = false;
  var resultTimer = null;
  var lastTimeMs = 0;
  var nextMenuFrameMs = 0;
  var lastHudPush = 0;
  var prePausePhase = 'playing';

  function getOldestFadeIndex() {
    if (mode !== 'shift' || turn === 'ended' || phase === 'ai_cast') return null;
    if (turn === 'player' && xQueue.length >= 3) {
      return xQueue[0].cellIndex;
    }
    if (turn === 'ai' && oQueue.length >= 3) {
      return oQueue[0].cellIndex;
    }
    if (xQueue.length >= 3) {
      return xQueue[0].cellIndex;
    }
    return null;
  }

  function buildPromptAndCrosshair() {
    var carrying = Boolean(HW06.Player.getCarryingPiece());
    var look = HW06.Player.getLookTarget();
    var touchInput = HW06.Player.usesTouchControls();
    var returnHint = touchInput ? '點按「放回原位」' : 'Q / 右鍵 放回原位';

    if (phase === 'menu' || phase === 'paused') {
      return {
        promptText: touchInput
          ? '用左下搖桿移動，拖曳場景轉向'
          : '點擊開始進入森林空地（滑鼠控制視角，WASD 移動）',
        promptTone: 'neutral',
        crosshairState: 'default'
      };
    }

    if (phase === 'ended') {
      return {
        promptText: '本局結束，可以在場地自由走動',
        promptTone: 'neutral',
        crosshairState: 'default'
      };
    }

    if (turn === 'ai') {
      var aiSt = HW06.Character.getStatus ? HW06.Character.getStatus() : { state: 'walking', isCarrying: false };
      return {
        promptText: aiSt.isCarrying
          ? '芙莉蓮正用法杖讓木製 O 飄向九宮格…'
          : '芙莉蓮正前往場邊施法取棋…',
        promptTone: 'neutral',
        crosshairState: 'default'
      };
    }

    // Player's turn
    if (!carrying) {
      if (look.type === 'piece' && look.piece) {
        return {
          promptText: touchInput
            ? '點按「撿起」搬起木製 X（負重減速）'
            : '按 E 或左鍵 撿起巨型木製 X（注意負重減速！）',
          promptTone: 'action',
          crosshairState: 'pickup'
        };
      }
      var hint = touchInput || HW06.Player.isPointerLocked() ? '' : '（點擊畫面可鎖定滑鼠或拖曳轉向）';
      return {
        promptText: '走近場邊木樁，瞄準並撿起一個木製 X' + hint,
        promptTone: 'neutral',
        crosshairState: 'default'
      };
    }

    // Player is carrying X
    if (look.type === 'cell' && look.cellIndex !== null) {
      if (look.valid) {
        var extra = '';
        if (mode === 'shift' && xQueue.length >= 3) {
          extra = '（將收回第 ' + (xQueue[0].cellIndex + 1) + ' 格最舊 X）';
        }
        return {
          promptText: (touchInput ? '點按「放置」將棋子放在第 ' : '按 E 或左鍵 放置於第 ') +
            (look.cellIndex + 1) + ' 格' + extra + '｜' + returnHint,
          promptTone: 'action',
          crosshairState: 'place'
        };
      }
      return {
        promptText: '第 ' + (look.cellIndex + 1) + ' 格已有棋子！請瞄準其他空格（' + returnHint + '）',
        promptTone: 'warn',
        crosshairState: 'blocked'
      };
    }

    return {
      promptText: '負重搬運中！走往中央石頭九宮格並瞄準空格放置（' + returnHint + '）',
      promptTone: 'warn',
      crosshairState: 'default'
    };
  }

  function pushHUD(force) {
    if (!HW06.UI || typeof HW06.UI.updateHUD !== 'function') return;
    var now = performance.now();
    if (!force && now - lastHudPush < 50) return;
    lastHudPush = now;

    var aiStatus = HW06.Character && typeof HW06.Character.getStatus === 'function'
      ? HW06.Character.getStatus()
      : { state: 'idle', isCarrying: false };
    var promptInfo = buildPromptAndCrosshair();
    var nextFade = getOldestFadeIndex();

    if (HW06.World && typeof HW06.World.setWarningCell === 'function') {
      HW06.World.setWarningCell(nextFade !== null ? nextFade : -1);
    }

    HW06.UI.updateHUD({
      turn: turn,
      mode: mode,
      viewMode: HW06.Player.getViewMode(),
      board: board.slice(),
      winLine: winLine ? winLine.slice() : null,
      nextFadeIndex: nextFade,
      scores: {
        player: scores.player,
        ai: scores.ai,
        draw: scores.draw
      },
      isCarrying: Boolean(HW06.Player.getCarryingPiece()),
      aiStatus: aiStatus,
      promptText: promptInfo.promptText,
      promptTone: promptInfo.promptTone,
      crosshairState: promptInfo.crosshairState,
      touchInput: HW06.Player.usesTouchControls(),
      pointerLocked: HW06.Player.isPointerLocked(),
      muted: HW06.Audio ? HW06.Audio.isMuted() : false
    });
  }

  function clearResultTimer() {
    if (resultTimer !== null) {
      clearTimeout(resultTimer);
      resultTimer = null;
    }
  }

  function resetMatch(keepOverlay) {
    clearResultTimer();
    matchId += 1;
    skipVictoryButton.hidden = true;
    var canceledCutIn = isCutInActive();
    if (HW06.CutIn) HW06.CutIn.cancel();
    hideCutInBackdrop();
    if (HW06.Magic) HW06.Magic.cancel();
    HW06.FlowerField.clear();
    HW06.Fireflies.clear();
    if (HW06.Audio) {
      HW06.Audio.stopFlowerSpell();
      HW06.Audio.stopDraw();
    }
    if (canceledCutIn && HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(false);

    board = new Array(9).fill(null);
    xQueue = [];
    oQueue = [];
    winLine = null;
    turn = 'player';
    phase = keepOverlay ? 'menu' : 'playing';

    if (HW06.World) {
      if (typeof HW06.World.clearWinLine === 'function') HW06.World.clearWinLine();
      if (typeof HW06.World.setWarningCell === 'function') HW06.World.setWarningCell(-1);
      if (typeof HW06.World.setHoveredCell === 'function') HW06.World.setHoveredCell(-1, false);
      if (typeof HW06.World.setHoveredPiece === 'function') HW06.World.setHoveredPiece(null);
      if (typeof HW06.World.resetPieces === 'function') HW06.World.resetPieces();
    }

    if (HW06.Character && typeof HW06.Character.reset === 'function') {
      HW06.Character.reset();
    }

    if (HW06.Player) {
      HW06.Player.resetPose();
      HW06.Player.setEnabled(!keepOverlay);
    }

    if (HW06.UI && typeof HW06.UI.hideResultModal === 'function') {
      HW06.UI.hideResultModal();
    }

    pushHUD(true);
  }

  function handleMatchEnd(result, usedWinningSpell) {
    phase = 'ended';
    turn = 'ended';
    winLine = result.line || null;
    HW06.Player.disableInteraction();
    HW06.Player.setEnabled(true);

    var msg = '';
    if (result.winner === 'X') {
      scores.player += 1;
      msg = mode === 'shift'
        ? '太神啦！你在三子循環變體中擊敗了電腦！'
        : '恭喜獲勝！';
      if (HW06.Audio) HW06.Audio.playWin();
      if (HW06.Character) HW06.Character.setMood('sad');
      if (HW06.World && winLine) HW06.World.showWinLine(winLine, 'X');
    } else if (result.winner === 'O') {
      scores.ai += 1;
      msg = '芙莉蓮讓木製 O 落在致勝石格，完成三連線！';
      if (HW06.Character) HW06.Character.setMood('happy');
      if (HW06.World && winLine) HW06.World.showWinLine(winLine, 'O');
      if (!usedWinningSpell && HW06.Audio) HW06.Audio.playLose();
    } else {
      scores.draw += 1;
      msg = '勢均力敵！這是一場精彩的森林平手對決。';
      HW06.Fireflies.play(board);
      if (HW06.Audio) HW06.Audio.playDraw();
      if (HW06.Character) HW06.Character.setMood('draw');
    }

    pushHUD(true);
    scheduleResultPanel(result, msg, 680);
  }

  function scheduleResultPanel(result, msg, delayMs) {
    var capturedMatchId = matchId;
    clearResultTimer();
    resultTimer = setTimeout(function () {
      if (capturedMatchId !== matchId) return;
      resultTimer = null;
      if (HW06.UI && typeof HW06.UI.showResultModal === 'function') {
        HW06.UI.showResultModal({
          winner: result.winner,
          mode: mode,
          scores: {
            player: scores.player,
            ai: scores.ai,
            draw: scores.draw
          },
          message: msg
        });
      }
    }, delayMs);
  }

  function pickAvailableOPiece(targetCellIndex) {
    var availO = HW06.World.getAvailablePieces('O');
    if (!availO || availO.length === 0) return null;

    // Pick closest available O piece to the target cell for crisp pacing
    var targetPos = HW06.World.getCellWorldPos(targetCellIndex);
    if (!targetPos) return availO[0];

    var best = availO[0];
    var bestDist = Infinity;
    for (var i = 0; i < availO.length; i++) {
      var p = availO[i];
      if (!p || !p.mesh) continue;
      var dx = p.mesh.position.x - targetPos.x;
      var dz = p.mesh.position.z - targetPos.z;
      var d = dx * dx + dz * dz;
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    return best;
  }

  function startAITurn() {
    turn = 'ai';
    phase = 'ai_turn';
    HW06.Player.disableInteraction();
    if (HW06.Character) HW06.Character.setMood('thinking');

    var xIndices = xQueue.map(function (item) { return item.cellIndex; });
    var oIndices = oQueue.map(function (item) { return item.cellIndex; });

    var move = HW06.AI.getBestMove(board, {
      aiSymbol: 'O',
      playerSymbol: 'X',
      mode: mode,
      xQueue: xIndices,
      oQueue: oIndices
    });

    var targetCell = typeof move === 'number'
      ? move
      : (move && typeof move.cellIndex === 'number' ? move.cellIndex : -1);

    if (targetCell < 0 || targetCell > 8 || board[targetCell] !== null) {
      // Defensive fallback to any empty cell
      for (var k = 0; k < 9; k++) {
        if (board[k] === null) {
          targetCell = k;
          break;
        }
      }
    }

    if (targetCell < 0) {
      handleMatchEnd({ winner: 'draw', line: null });
      return;
    }

    var oPiece = pickAvailableOPiece(targetCell);
    var nextMove = HW06.AI.simulateMove(board, targetCell, 'O', mode, oIndices);
    var hasWinningSpell = Boolean(oPiece && HW06.AI.checkWinner(nextMove.nextBoard).winner === 'O');
    var capturedMatchId = matchId;
    var spellResult = null;

    function onPlaced(placedPiece, placedCell) {
      if (capturedMatchId !== matchId) return;

      if (mode === 'shift' && oQueue.length >= 3) {
        var oldestO = oQueue.shift();
        if (oldestO) {
          board[oldestO.cellIndex] = null;
          if (oldestO.piece && HW06.World && typeof HW06.World.returnPieceToHome === 'function') {
            HW06.World.returnPieceToHome(oldestO.piece);
          }
        }
      }

      board[placedCell] = 'O';
      oQueue.push({ cellIndex: placedCell, piece: placedPiece });

      if (placedPiece && !hasWinningSpell && HW06.Audio) {
        HW06.Audio.playPlace('O');
      }

      var result = HW06.AI.checkWinner(board);
      if (hasWinningSpell) {
        spellResult = result;
        pushHUD(true);
        return;
      }
      if (result && result.winner) {
        handleMatchEnd(result);
        return;
      }

      turn = 'player';
      phase = 'playing';
      if (HW06.Character) HW06.Character.setMood('idle');
      if (HW06.UI && typeof HW06.UI.toast === 'function') {
        HW06.UI.toast('輪到你了！請前往場邊搬運木製 X', 2000);
      }
      pushHUD(true);
    }

    if (!oPiece) {
      onPlaced(null, targetCell);
      return;
    }

    pushHUD(true);
    HW06.Character.startTurn(oPiece, targetCell, onPlaced, hasWinningSpell ? {
      onCast: function () {
        phase = 'ai_cast';
        HW06.Player.setEnabled(false);
        skipVictoryButton.hidden = false;
        pushHUD(true);
      },
      onImpact: function (position) {
        if (capturedMatchId !== matchId) return;
        HW06.FlowerField.play(position);
        if (HW06.Audio) HW06.Audio.playFlowerSpell();
      },
      onDone: function () {
        if (capturedMatchId !== matchId) return;
        skipVictoryButton.hidden = true;
        handleMatchEnd(spellResult, true);
      }
    } : null);
  }

  function onPlayerPlacePiece(piece, cellIndex) {
    if (phase !== 'playing' || turn !== 'player') return false;
    if (cellIndex < 0 || cellIndex > 8 || board[cellIndex] !== null) return false;

    if (mode === 'shift' && xQueue.length >= 3) {
      var oldestX = xQueue.shift();
      if (oldestX) {
        board[oldestX.cellIndex] = null;
        if (oldestX.piece && HW06.World && typeof HW06.World.returnPieceToHome === 'function') {
          HW06.World.returnPieceToHome(oldestX.piece);
        }
        if (HW06.UI && typeof HW06.UI.toast === 'function') {
          HW06.UI.toast('三子循環：已收回第 ' + (oldestX.cellIndex + 1) + ' 格最舊的 X', 2100);
        }
      }
    }

    board[cellIndex] = 'X';
    xQueue.push({ cellIndex: cellIndex, piece: piece });

    if (HW06.World && typeof HW06.World.placePieceOnCell === 'function') {
      HW06.World.placePieceOnCell(piece, cellIndex, true);
    }
    if (HW06.Audio && typeof HW06.Audio.playPlace === 'function') {
      HW06.Audio.playPlace('X');
    }

    var result = HW06.AI.checkWinner(board);
    if (result && result.winner) {
      handleMatchEnd(result);
      return true;
    }

    startAITurn();
    return true;
  }

  function isPauseOverlayOpen() {
    var startEl = document.getElementById('start-overlay');
    return Boolean(startEl && !startEl.classList.contains('hidden'));
  }

  function canRoam() {
    return phase === 'playing' || phase === 'ai_turn' || phase === 'ended';
  }

  function handleStart(selectedMode) {
    if (phase === 'starting') return;
    if (HW06.Audio) {
      HW06.Audio.init();
      HW06.Audio.startBgm();
    }

    var nextMode = selectedMode === 'shift' ? 'shift' : 'standard';
    var modeChanged = nextMode !== mode;
    mode = nextMode;

    if (!startedOnce) {
      startedOnce = true;
      phase = 'starting';
      HW06.UI.showStartOverlay(false, { mode: mode });
      HW06.UI.showMainMenu(false, { hideHud: true });
      HW06.Player.requestPointerLock();
      HW06.Magic.playStartTransition({
        onDone: function () {
          phase = 'playing';
          HW06.UI.showMainMenu(false);
          HW06.Player.setEnabled(true);
          showMatchStartToast();
          pushHUD(true);
        }
      });
      return;
    }

    if (!modeChanged && (phase === 'paused' || phase === 'playing' || phase === 'ai_turn')) {
      if (phase === 'paused') {
        phase = prePausePhase;
      }
      if (HW06.UI) HW06.UI.showStartOverlay(false, { mode: mode, paused: false });
      HW06.Player.setEnabled(true);
      HW06.Player.requestPointerLock();
      pushHUD(true);
      return;
    }

    if (HW06.UI) HW06.UI.showStartOverlay(false, { mode: mode, paused: false });
    resetMatch(false);
    HW06.Player.setEnabled(true);
    HW06.Player.requestPointerLock();
    showMatchStartToast();
  }

  function showMatchStartToast() {
    if (HW06.UI && typeof HW06.UI.toast === 'function') {
      HW06.UI.toast(
        mode === 'shift'
          ? '動態模式開始！每方最多保留 3 顆棋子'
          : '標準模式開始！你執 X 先手',
        2600
      );
    }
  }

  function handleRestart(overrideMode) {
    if (HW06.Audio) {
      HW06.Audio.init();
      HW06.Audio.startBgm();
      HW06.Audio.playClick();
    }
    if (overrideMode === 'standard' || overrideMode === 'shift') {
      mode = overrideMode;
    }
    if (HW06.UI) {
      HW06.UI.showStartOverlay(false, { mode: mode, paused: false });
    }
    startedOnce = true;
    resetMatch(false);
    HW06.Player.setEnabled(true);
    HW06.Player.requestPointerLock();
    if (HW06.UI && typeof HW06.UI.toast === 'function') {
      HW06.UI.toast('棋局已重置，輪到你搬運木製 X！', 2000);
    }
  }

  function handleModeChange(newMode) {
    if (phase === 'starting') return;
    var nextMode = newMode === 'shift' ? 'shift' : 'standard';
    if (nextMode === mode) return;
    mode = nextMode;
    if (HW06.Audio) HW06.Audio.playClick();
    if (phase !== 'menu') {
      var keepPaused = phase === 'paused' || isPauseOverlayOpen();
      resetMatch(keepPaused);
      if (!keepPaused) {
        HW06.Player.setEnabled(true);
        HW06.Player.requestPointerLock();
      }
      if (HW06.UI && typeof HW06.UI.toast === 'function') {
        HW06.UI.toast(
          mode === 'shift' ? '已切換至：動態變體（三子限位循環）' : '已切換至：標準模式（電腦後手不敗）',
          2400
        );
      }
    } else {
      pushHUD(true);
    }
  }

  function handleToggleMute() {
    if (!HW06.Audio) return;
    HW06.Audio.init();
    var nextMuted = !HW06.Audio.isMuted();
    HW06.Audio.setMuted(nextMuted);
    if (!nextMuted) HW06.Audio.playClick();
    if (HW06.UI && typeof HW06.UI.toast === 'function') {
      HW06.UI.toast(nextMuted ? '遊戲聲音已關閉' : '遊戲聲音已開啟', 1600);
    }
    pushHUD(true);
  }

  function handleToggleView() {
    if (canRoam() && !isPauseOverlayOpen()) {
      HW06.Player.toggleView();
      pushHUD(true);
    }
  }

  function handleResumePointerLock() {
    if (canRoam() && !isPauseOverlayOpen()) {
      HW06.Player.setEnabled(true);
      HW06.Player.requestPointerLock();
    }
  }

  function showMainMenuGuide(visible) {
    if (phase !== 'menu' || startedOnce) return;
    HW06.UI.showStartOverlay(visible, { mode: mode, fromMainMenu: visible });
  }

  function applyMainMenuCamera() {
    var boardHeight = HW06.World.getGridTopY();
    var distance = 13.8 * Math.max(1, Math.sqrt(1.05 / Math.max(0.4, camera.aspect)));
    var angle = Math.PI / 8;
    camera.position.set(distance * Math.sin(angle), boardHeight + distance, distance * Math.cos(angle));
    camera.lookAt(0, boardHeight, 0);
  }

  function skipVictory() {
    if (phase === 'ai_cast') HW06.Character.skipWinningPlacement();
  }

  function onVictorySkipKeyDown(e) {
    if (e.code !== 'Space') return;
    if (!e.repeat) skipSpaceHeld = false;
    if (!skipSpaceHeld && (phase !== 'ai_cast' || e.ctrlKey || e.metaKey || e.altKey)) return;

    // Stop this press and its repeats before the player can consume them as jump input.
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) {
      skipSpaceHeld = true;
      skipVictory();
    }
  }

  function onVictorySkipKeyUp(e) {
    if (e.code !== 'Space' || !skipSpaceHeld) return;
    skipSpaceHeld = false;
    e.preventDefault();
  }

  function onGlobalKeyDown(e) {
    if (phase === 'starting' || e.repeat) return;
    if (phase === 'menu' && document.getElementById('game-shell').hasAttribute('inert')) return;
    var plainKey = !e.ctrlKey && !e.metaKey && !e.altKey;
    if (e.code === 'KeyR' && plainKey) {
      if (phase !== 'menu') {
        handleRestart();
      }
    } else if (e.code === 'KeyT' && plainKey && phase === 'ended' && !isPauseOverlayOpen()) {
      handleModeChange(mode === 'standard' ? 'shift' : 'standard');
    } else if (e.code === 'KeyM') {
      handleToggleMute();
    } else if (e.code === 'KeyV' && plainKey) {
      handleToggleView();
    } else if (e.code === 'KeyP') {
      if (canRoam()) {
        prePausePhase = phase;
        phase = 'paused';
        HW06.Player.setEnabled(false);
        if (document.pointerLockElement && typeof document.exitPointerLock === 'function') {
          try { document.exitPointerLock(); } catch (err) {}
        }
        if (HW06.UI) HW06.UI.showStartOverlay(true, { mode: mode, paused: true });
        pushHUD(true);
      } else if (phase === 'paused') {
        handleStart(mode);
      }
    }
  }

  function onWindowResize() {
    if (!renderer || !camera) return;
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 720;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (phase === 'menu' && !startedOnce) applyMainMenuCamera();
    invalidateCutInBackdrop();
  }

  function onVisibilityChange() {
    if (document.hidden) {
      lastTimeMs = performance.now();
    } else {
      invalidateCutInBackdrop();
    }
  }

  function invalidateCutInBackdrop() {
    cutInBackdropDirty = true;
  }

  function isCutInActive() {
    return HW06.CutIn && typeof HW06.CutIn.isActive === 'function' && HW06.CutIn.isActive();
  }

  function captureCutInBackdrop() {
    if (renderer.getContext().isContextLost()) return;
    if (!cutInBackdrop) {
      cutInBackdrop = document.createElement('canvas');
      cutInBackdrop.setAttribute('aria-hidden', 'true');
      cutInBackdrop.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
      cutInBackdrop.hidden = true;
      canvas.after(cutInBackdrop);
    }

    var backdropContext = cutInBackdrop.getContext('2d');
    if (!backdropContext) return;
    cutInBackdrop.width = canvas.width;
    cutInBackdrop.height = canvas.height;
    // Copy in the same frame as WebGL renders, before the drawing buffer is cleared.
    backdropContext.drawImage(canvas, 0, 0);
    cutInBackdrop.hidden = false;
    cutInBackdropDirty = false;
  }

  function hideCutInBackdrop() {
    if (!cutInBackdrop || cutInBackdrop.hidden) return;
    cutInBackdrop.hidden = true;
    cutInBackdrop.width = 0;
    cutInBackdrop.height = 0;
    invalidateCutInBackdrop();
  }

  function animate(nowMs) {
    requestAnimationFrame(animate);

    if (phase === 'menu') {
      if (nowMs + 1 < nextMenuFrameMs) return;
      nextMenuFrameMs = Math.max(nowMs, nextMenuFrameMs) + MENU_FRAME_MS;
    }

    if (!lastTimeMs) lastTimeMs = nowMs;
    var rawDt = (nowMs - lastTimeMs) * 0.001;
    lastTimeMs = nowMs;
    var dt = Math.max(0.001, Math.min(rawDt, 0.05));
    var timeSec = nowMs * 0.001;

    // 必殺技特寫演出期間暫停遊戲邏輯，結束後才繼續
    if (isCutInActive()) {
      HW06.CutIn.update(dt);
      if (!isCutInActive()) {
        hideCutInBackdrop();
        renderer.render(scene, camera);
      } else if (cutInBackdropDirty) {
        renderer.render(scene, camera);
        captureCutInBackdrop();
      }
      return;
    }
    hideCutInBackdrop();

    var pauseOpen = isPauseOverlayOpen();
    if (pauseOpen && canRoam()) {
      prePausePhase = phase;
      phase = 'paused';
      if (HW06.Player) HW06.Player.setEnabled(false);
    }

    var canPlayerInteract = !pauseOpen && phase === 'playing' && turn === 'player';

    if (HW06.World && typeof HW06.World.update === 'function') {
      HW06.World.update(timeSec, dt);
    }
    if (phase !== 'paused' && HW06.Character && typeof HW06.Character.update === 'function') {
      HW06.Character.update(timeSec, dt);
    }
    if (HW06.Player && typeof HW06.Player.update === 'function') {
      HW06.Player.update(timeSec, dt, canPlayerInteract, board);
    }
    // 需在 Player 之後更新，讓過場控制鏡頭
    if (HW06.Magic) HW06.Magic.update(timeSec, dt);
    HW06.FlowerField.update(dt);
    HW06.Fireflies.update(dt);

    if (phase !== 'menu') pushHUD(false);
    renderer.render(scene, camera);
    if (isCutInActive()) captureCutInBackdrop();
  }

  function showLoadingFrame() {
    return new Promise(function (resolve) {
      if (document.hidden) {
        window.setTimeout(resolve, 0);
        return;
      }
      requestAnimationFrame(function () { requestAnimationFrame(resolve); });
    });
  }

  function prepareMenuPortraits() {
    var portraits = Array.from(document.querySelectorAll('.main-portrait'));
    var pending = portraits.map(function (portrait) {
      if (typeof portrait.decode === 'function') return portrait.decode();
      if (portrait.complete) return;
      return new Promise(function (resolve) {
        portrait.addEventListener('load', resolve, { once: true });
        portrait.addEventListener('error', resolve, { once: true });
      });
    });

    return new Promise(function (resolve) {
      // A stalled portrait request should not make the game unavailable.
      var deadline = window.setTimeout(resolve, 10000);
      Promise.allSettled(pending).then(function () {
        window.clearTimeout(deadline);
        resolve();
      });
    });
  }

  async function initializeGame() {
    canvas = document.getElementById('game-canvas');
    if (!canvas) throw new Error('Game canvas is missing');
    skipVictoryButton = document.getElementById('btn-skip-victory');

    var artworkReady = prepareMenuPortraits();
    HW06.Loading.setProgress(20, '建立森林場地…');
    await showLoadingFrame();

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (typeof THREE.sRGBEncoding !== 'undefined') {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }
    if (typeof THREE.ACESFilmicToneMapping !== 'undefined') {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
    }

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(
      68,
      (window.innerWidth || 1280) / (window.innerHeight || 720),
      0.1,
      240
    );
    scene.add(camera);

    if (HW06.World && typeof HW06.World.init === 'function') {
      worldData = HW06.World.init(scene);
    }
    var flowerField = HW06.FlowerField.init(scene, worldData);
    HW06.Fireflies.init(scene, worldData);

    HW06.Loading.setProgress(57, '準備角色與魔法…');
    await showLoadingFrame();
    HW06.Magic.init(scene, camera, renderer);

    if (HW06.Character && typeof HW06.Character.init === 'function') {
      HW06.Character.init(scene, HW06.World);
    }

    if (HW06.Player && typeof HW06.Player.init === 'function') {
      HW06.Player.init(camera, canvas, HW06.World, HW06.Audio);
      if (worldData && typeof HW06.Player.setWorldData === 'function') {
        HW06.Player.setWorldData(worldData);
      }
      HW06.Player.setCallbacks({
        onPickupPiece: function () {
          if (HW06.UI && typeof HW06.UI.toast === 'function') {
            HW06.UI.toast('已撿起木製 X！負重移動速度降低', 1800);
          }
          pushHUD(true);
        },
        onDropPiece: function () {
          if (HW06.UI && typeof HW06.UI.toast === 'function') {
            HW06.UI.toast('已將木製 X 放回原位', 1500);
          }
          pushHUD(true);
        },
        onPlacePiece: onPlayerPlacePiece,
        onInvalidInteract: function (reason) {
          if (reason === 'occupied' && HW06.UI && typeof HW06.UI.toast === 'function') {
            HW06.UI.toast('這格已經有棋子了，請選擇空的石格！', 1600);
          }
        }
      });
    }

    if (HW06.UI && typeof HW06.UI.init === 'function') {
      HW06.UI.init({
        onStart: handleStart,
        onMainMenuHelp: function () { showMainMenuGuide(true); },
        onMainMenuBack: function () { showMainMenuGuide(false); },
        onRestart: handleRestart,
        onModeChange: handleModeChange,
        onToggleMute: handleToggleMute,
        onToggleView: handleToggleView,
        onResumePointerLock: handleResumePointerLock
      });
      HW06.UI.showStartOverlay(false, { mode: mode, paused: false });
    }

    HW06.Loading.setProgress(83, '準備主畫面…');
    await artworkReady;
    if (HW06.CutIn && typeof HW06.CutIn.init === 'function') {
      HW06.CutIn.init();
    }
    if (HW06.Audio) HW06.Audio.preload();

    window.addEventListener('resize', onWindowResize);
    window.addEventListener('keydown', onVictorySkipKeyDown, true);
    window.addEventListener('keyup', onVictorySkipKeyUp, true);
    window.addEventListener('keydown', onGlobalKeyDown);
    skipVictoryButton.addEventListener('click', skipVictory);
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextrestored', invalidateCutInBackdrop);

    resetMatch(true);
    HW06.Player.setCinematic(true);
    onWindowResize();
    HW06.UI.showMainMenu(true);
    HW06.Loading.setProgress(91, '準備勝利魔法…');
    await showLoadingFrame();
    HW06.Magic.preloadWinningMove(renderer, flowerField);
    HW06.Loading.setProgress(94, '繪製森林場地…');
    await showLoadingFrame();
    renderer.render(scene, camera);
    HW06.Loading.finish();
    requestAnimationFrame(animate);
  }

  function boot() {
    initializeGame().catch(function (error) {
      console.error(error);
      if (HW06.Loading) HW06.Loading.fail('無法啟動遊戲。請確認瀏覽器支援 WebGL，然後重新載入。');
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
