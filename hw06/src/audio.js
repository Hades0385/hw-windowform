(function (global) {
  'use strict';

  var HW06 = global.HW06 = global.HW06 || {};

  var BGM_SRC = 'assets/audio/bgm/bgm.mp3';
  var BGM_VOLUME = 0.5;
  var FLOWER_SRC = 'assets/audio/sfx/flower.mp3';
  var WINNING_BLAST_SRC = 'assets/audio/sfx/victory-blast.mp3';
  var WINNING_CHARGE_SRC = 'assets/audio/sfx/victory-charge.mp3';
  var VICTORY_REFERENCE_SRC = 'assets/audio/sfx/victory-reference.mp3';

  var ctx = null;
  var masterGain = null;
  var compressor = null;
  var noiseBuffer = null;
  var winningSpellGain = null;
  var winningBlastAudio = null;
  var winningChargeAudio = null;
  var victoryReferenceAudio = null;
  var victoryReferencePrimed = false;
  var victoryReferencePlaying = false;
  var victoryReferenceAttempt = 0;
  var cutInGain = null;
  var drawGain = null;
  var muted = false;
  var lastStepTime = 0;
  var lastClickTime = 0;

  var bgmAudio = null;
  var bgmWanted = false;
  var bgmPaused = false;
  var winningSpellPausesBgm = false;
  var bgmPlayAttempt = 0;
  var bgmNeedsRetry = false;
  var bgmRetryAttached = false;
  var retryEvents = ['pointerdown', 'keydown', 'mousedown', 'touchstart', 'click'];

  var flowerAudio = null;
  var flowerPlaying = false;
  var flowerPlayAttempt = 0;

  function getAudioContextConstructor() {
    return global.AudioContext || global.webkitAudioContext || null;
  }

  function createNoiseBuffer(audioCtx) {
    var length = Math.floor(audioCtx.sampleRate * 0.6);
    var buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        try {
          var p = ctx.resume();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {});
          }
        } catch (err) {
          // Ignore autoplay restriction errors until user gesture.
        }
      }
      return ctx;
    }

    var AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) {
      return null;
    }

    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.72;

      if (typeof ctx.createDynamicsCompressor === 'function') {
        compressor = ctx.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.knee.value = 18;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.14;
        masterGain.connect(compressor);
        compressor.connect(ctx.destination);
      } else {
        masterGain.connect(ctx.destination);
      }

      noiseBuffer = createNoiseBuffer(ctx);
    } catch (err) {
      ctx = null;
      masterGain = null;
      compressor = null;
      noiseBuffer = null;
      return null;
    }

    return ctx;
  }

  function canPlay() {
    if (muted) {
      return null;
    }
    var audioCtx = ensureContext();
    if (!audioCtx || !masterGain) {
      return null;
    }
    return audioCtx;
  }

  function playTone(audioCtx, options, destination) {
    var now = options.startTime !== undefined ? options.startTime : audioCtx.currentTime;
    var duration = options.duration || 0.15;
    var type = options.type || 'sine';
    var freqStart = options.freqStart || 220;
    var freqEnd = options.freqEnd !== undefined ? options.freqEnd : freqStart;
    var gainPeak = options.gain !== undefined ? options.gain : 0.25;
    var attack = options.attack !== undefined ? options.attack : 0.006;

    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(attack, duration * 0.45));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    if (options.filterFreq) {
      var filter = audioCtx.createBiquadFilter();
      filter.type = options.filterType || 'lowpass';
      filter.frequency.setValueAtTime(options.filterFreq, now);
      if (options.filterQ) {
        filter.Q.setValueAtTime(options.filterQ, now);
      }
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(destination || masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise(audioCtx, options, destination) {
    if (!noiseBuffer) {
      return;
    }
    var now = options.startTime !== undefined ? options.startTime : audioCtx.currentTime;
    var duration = options.duration || 0.08;
    var gainPeak = options.gain !== undefined ? options.gain : 0.15;
    var filterType = options.filterType || 'bandpass';
    var freqStart = options.freqStart || 800;
    var freqEnd = options.freqEnd !== undefined ? options.freqEnd : freqStart;
    var q = options.q || 1.2;
    var attack = options.attack !== undefined ? options.attack : 0.005;

    var src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    var filter = audioCtx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(Math.max(40, freqStart), now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    var gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(destination || masterGain);

    var maxOffset = Math.max(0, noiseBuffer.duration - duration - 0.02);
    var offset = maxOffset > 0 ? Math.random() * maxOffset : 0;
    src.start(now, offset, duration + 0.02);
  }

  function ensureBgm() {
    if (bgmAudio) {
      return bgmAudio;
    }
    if (typeof global.Audio !== 'function') {
      return null;
    }
    try {
      bgmAudio = new global.Audio(BGM_SRC);
      bgmAudio.loop = true;
      bgmAudio.preload = 'auto';
      bgmAudio.volume = BGM_VOLUME;
      bgmAudio.muted = muted;
    } catch (err) {
      bgmAudio = null;
    }
    return bgmAudio;
  }

  function detachBgmRetryListeners() {
    if (!bgmRetryAttached) {
      return;
    }
    bgmRetryAttached = false;
    var target = global.document || global;
    if (!target || typeof target.removeEventListener !== 'function') {
      return;
    }
    for (var i = 0; i < retryEvents.length; i++) {
      target.removeEventListener(retryEvents[i], onBgmRetryGesture, true);
    }
  }

  function onBgmRetryGesture() {
    if (bgmPaused || !bgmWanted || !bgmNeedsRetry || !bgmAudio) {
      detachBgmRetryListeners();
      return;
    }
    tryPlayBgm(bgmAudio);
  }

  function attachBgmRetryListeners() {
    if (bgmRetryAttached) {
      return;
    }
    var target = global.document || global;
    if (!target || typeof target.addEventListener !== 'function') {
      return;
    }
    bgmRetryAttached = true;
    for (var i = 0; i < retryEvents.length; i++) {
      target.addEventListener(retryEvents[i], onBgmRetryGesture, { capture: true, passive: true });
    }
  }

  function clearBgmRetry() {
    bgmNeedsRetry = false;
    detachBgmRetryListeners();
  }

  function retryBgmIfCurrent(attempt) {
    if (bgmPaused || attempt !== bgmPlayAttempt) return;
    bgmNeedsRetry = true;
    attachBgmRetryListeners();
  }

  function tryPlayBgm(track) {
    if (bgmPaused || !track) {
      return null;
    }
    track.loop = true;
    track.muted = muted;
    if (!track.paused) {
      clearBgmRetry();
      return null;
    }
    var attempt = ++bgmPlayAttempt;
    try {
      var playPromise = track.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise.then(function () {
          if (bgmPaused) {
            track.pause();
          } else if (attempt === bgmPlayAttempt) {
            clearBgmRetry();
          }
        }, function () {
          retryBgmIfCurrent(attempt);
        });
      }
      clearBgmRetry();
      return playPromise;
    } catch (err) {
      retryBgmIfCurrent(attempt);
      return null;
    }
  }

  function startBgm() {
    bgmWanted = true;
    var track = ensureBgm();
    if (!track) {
      return null;
    }
    track.loop = true;
    track.volume = BGM_VOLUME;
    track.muted = muted;
    tryPlayBgm(track);
    primeVictoryReference();
    return track;
  }

  function syncBgmPause() {
    var next = winningSpellPausesBgm || flowerPlaying;
    if (bgmPaused === next) return;
    bgmPaused = next;

    if (bgmPaused) {
      // Ignore settlements from play requests interrupted by this pause.
      bgmPlayAttempt++;
      clearBgmRetry();
      if (bgmAudio) bgmAudio.pause();
    } else if (bgmWanted) {
      tryPlayBgm(bgmAudio);
    }
  }

  function setBgmPaused(paused) {
    winningSpellPausesBgm = Boolean(paused);
    syncBgmPause();
    if (winningSpellPausesBgm) ensureFlowerAudio();
  }

  function ensureFlowerAudio() {
    if (flowerAudio || typeof global.Audio !== 'function') return flowerAudio;

    try {
      var track = new global.Audio(FLOWER_SRC);
      track.preload = 'auto';
      track.loop = false;
      track.muted = muted;
      track.onended = function () {
        if (flowerAudio === track && track.ended) stopFlowerSpell();
      };
      track.onerror = function () {
        if (flowerAudio === track && track.error) {
          stopFlowerSpell();
          flowerAudio = null;
        }
      };
      flowerAudio = track;
    } catch (err) {
      return null;
    }
    return flowerAudio;
  }

  function playFlowerSpell() {
    if (flowerPlaying) return;
    var track = ensureFlowerAudio();
    if (!track || track.error) return;

    var attempt = ++flowerPlayAttempt;
    flowerPlaying = true;
    syncBgmPause();
    try {
      track.currentTime = 0;
      var playback = track.play();
      if (playback && typeof playback.catch === 'function') {
        playback.catch(function () {
          if (attempt === flowerPlayAttempt) stopFlowerSpell();
        });
      }
    } catch (err) {
      stopFlowerSpell();
    }
  }

  function stopFlowerSpell() {
    if (!flowerPlaying) return;
    flowerPlaying = false;
    flowerPlayAttempt++;
    flowerAudio.pause();
    syncBgmPause();
  }

  function init() {
    return ensureContext();
  }

  function preload() {
    ensureBgm();
    ensureFlowerAudio();
    if (!winningBlastAudio) winningBlastAudio = prepareWinningRecording(WINNING_BLAST_SRC, 0.85);
    if (!winningChargeAudio) winningChargeAudio = prepareWinningRecording(WINNING_CHARGE_SRC, 0.84);
    ensureVictoryReference();
  }

  function setMuted(isNowMuted) {
    muted = Boolean(isNowMuted);
    if (masterGain && ctx) {
      try {
        masterGain.gain.setValueAtTime(muted ? 0 : 0.72, ctx.currentTime);
      } catch (err) {
        masterGain.gain.value = muted ? 0 : 0.72;
      }
    }
    if (bgmAudio) {
      bgmAudio.muted = muted;
      if (!muted && bgmWanted && !bgmPaused && bgmAudio.paused) {
        tryPlayBgm(bgmAudio);
      }
    }
    if (flowerAudio) flowerAudio.muted = muted;
    if (winningBlastAudio) winningBlastAudio.muted = muted;
    if (winningChargeAudio) winningChargeAudio.muted = muted;
    if (victoryReferenceAudio) victoryReferenceAudio.muted = muted || !victoryReferencePlaying;
    return muted;
  }

  function isMuted() {
    return muted;
  }

  function playStep(isHeavy) {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }

    var nowMs = Date.now();
    if (nowMs - lastStepTime < 85) {
      return;
    }
    lastStepTime = nowMs;

    var now = audioCtx.currentTime;
    var jitter = 0.93 + Math.random() * 0.14;

    if (isHeavy) {
      // Deep, slow, weighty thud + subtle wood-creak strain under load.
      playTone(audioCtx, {
        startTime: now,
        duration: 0.17,
        type: 'sine',
        freqStart: 94 * jitter,
        freqEnd: 36 * jitter,
        gain: 0.34,
        attack: 0.008
      });
      playTone(audioCtx, {
        startTime: now + 0.012,
        duration: 0.12,
        type: 'triangle',
        freqStart: 138 * jitter,
        freqEnd: 68 * jitter,
        gain: 0.14,
        attack: 0.01,
        filterType: 'lowpass',
        filterFreq: 320
      });
      playNoise(audioCtx, {
        startTime: now,
        duration: 0.11,
        filterType: 'lowpass',
        freqStart: 420 * jitter,
        freqEnd: 160,
        q: 0.9,
        gain: 0.14
      });
    } else {
      // Light brisk forest-clearing footstep.
      playTone(audioCtx, {
        startTime: now,
        duration: 0.065,
        type: 'triangle',
        freqStart: 135 * jitter,
        freqEnd: 68 * jitter,
        gain: 0.12,
        attack: 0.004
      });
      playNoise(audioCtx, {
        startTime: now,
        duration: 0.055,
        filterType: 'bandpass',
        freqStart: 780 * jitter,
        freqEnd: 420,
        q: 1.4,
        gain: 0.08
      });
    }
  }

  function playPickup() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;

    // Chunky timber grab knock.
    playTone(audioCtx, {
      startTime: now,
      duration: 0.085,
      type: 'triangle',
      freqStart: 250,
      freqEnd: 120,
      gain: 0.28,
      attack: 0.004
    });
    playNoise(audioCtx, {
      startTime: now,
      duration: 0.06,
      filterType: 'bandpass',
      freqStart: 920,
      freqEnd: 520,
      q: 2.2,
      gain: 0.18
    });

    // Creaky upward hoist strain.
    var osc = audioCtx.createOscillator();
    var filter = audioCtx.createBiquadFilter();
    var gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(108, now + 0.03);
    osc.frequency.linearRampToValueAtTime(178, now + 0.14);
    osc.frequency.linearRampToValueAtTime(148, now + 0.21);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(460, now + 0.03);
    filter.Q.setValueAtTime(3.2, now + 0.03);

    gain.gain.setValueAtTime(0.0001, now + 0.03);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.065);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(now + 0.03);
    osc.stop(now + 0.24);
  }

  function playDrop() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;

    // Hollow wooden thunk back onto stump/ground.
    playTone(audioCtx, {
      startTime: now,
      duration: 0.12,
      type: 'triangle',
      freqStart: 195,
      freqEnd: 74,
      gain: 0.26,
      attack: 0.004
    });
    playNoise(audioCtx, {
      startTime: now,
      duration: 0.075,
      filterType: 'bandpass',
      freqStart: 620,
      freqEnd: 280,
      q: 1.6,
      gain: 0.14
    });

    // Secondary light wood settle bounce.
    playTone(audioCtx, {
      startTime: now + 0.09,
      duration: 0.075,
      type: 'triangle',
      freqStart: 165,
      freqEnd: 88,
      gain: 0.13,
      attack: 0.004
    });
  }

  function playPlace(symbol) {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;
    var isO = symbol === 'O';

    // 1. Crisp wood-clack transient (distinct warm character for X vs O).
    playTone(audioCtx, {
      startTime: now,
      duration: 0.065,
      type: 'triangle',
      freqStart: isO ? 560 : 690,
      freqEnd: isO ? 260 : 320,
      gain: 0.30,
      attack: 0.003
    });
    playTone(audioCtx, {
      startTime: now + 0.006,
      duration: 0.05,
      type: 'sine',
      freqStart: isO ? 880 : 1040,
      freqEnd: isO ? 440 : 510,
      gain: 0.14,
      attack: 0.002
    });
    playNoise(audioCtx, {
      startTime: now,
      duration: 0.045,
      filterType: 'bandpass',
      freqStart: 1350,
      freqEnd: 780,
      q: 2.0,
      gain: 0.20
    });

    // 2. Deep heavy stone-slab thud underneath.
    playTone(audioCtx, {
      startTime: now + 0.008,
      duration: 0.24,
      type: 'sine',
      freqStart: 118,
      freqEnd: 36,
      gain: 0.44,
      attack: 0.006
    });
    playNoise(audioCtx, {
      startTime: now + 0.008,
      duration: 0.19,
      filterType: 'lowpass',
      freqStart: 360,
      freqEnd: 95,
      q: 1.0,
      gain: 0.22
    });
  }

  function playWin() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;
    var notes = [523.25, 659.25, 783.99, 1046.50]; // C5 - E5 - G5 - C6

    for (var i = 0; i < notes.length; i++) {
      var t = now + i * 0.095;
      var dur = i === notes.length - 1 ? 0.38 : 0.16;
      playTone(audioCtx, {
        startTime: t,
        duration: dur,
        type: 'triangle',
        freqStart: notes[i],
        freqEnd: notes[i],
        gain: 0.24,
        attack: 0.008
      });
      playTone(audioCtx, {
        startTime: t,
        duration: dur * 0.7,
        type: 'sine',
        freqStart: notes[i] * 2,
        freqEnd: notes[i] * 2,
        gain: 0.07,
        attack: 0.006
      });
    }
  }

  function playLose() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;
    var notes = [
      { f1: 349.23, f2: 344.00, t: 0.00, d: 0.17 },
      { f1: 329.63, f2: 324.00, t: 0.18, d: 0.17 },
      { f1: 311.13, f2: 304.00, t: 0.36, d: 0.17 },
      { f1: 293.66, f2: 225.00, t: 0.54, d: 0.42 }
    ];

    for (var i = 0; i < notes.length; i++) {
      var n = notes[i];
      playTone(audioCtx, {
        startTime: now + n.t,
        duration: n.d,
        type: 'sawtooth',
        freqStart: n.f1,
        freqEnd: n.f2,
        gain: 0.16,
        attack: 0.015,
        filterType: 'lowpass',
        filterFreq: 950
      });
    }
  }

  function playDraw() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    stopDraw();
    var output = audioCtx.createGain();
    output.connect(masterGain);
    drawGain = output;

    var now = audioCtx.currentTime;
    var strikes = [
      { time: now + 0.08, frequency: 659.25 },
      { time: now + 1.03, frequency: 987.77 }
    ];
    var partials = [
      { ratio: 1, duration: 1.32, gain: 0.16, attack: 0.018 },
      { ratio: 2.01, duration: 0.72, gain: 0.04, attack: 0.011 },
      { ratio: 2.76, duration: 0.34, gain: 0.014, attack: 0.007 }
    ];

    strikes.forEach(function (strike) {
      partials.forEach(function (partial) {
        playTone(audioCtx, {
          startTime: strike.time,
          duration: partial.duration,
          freqStart: strike.frequency * partial.ratio,
          gain: partial.gain,
          attack: partial.attack
        }, output);
      });
    });
  }

  function stopDraw() {
    if (!drawGain) return;
    var output = drawGain;
    drawGain = null;
    output.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
    global.setTimeout(function () { output.disconnect(); }, 75);
  }

  function playClick() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var nowMs = Date.now();
    if (nowMs - lastClickTime < 25) {
      return;
    }
    lastClickTime = nowMs;

    var now = audioCtx.currentTime;
    playTone(audioCtx, {
      startTime: now,
      duration: 0.04,
      type: 'triangle',
      freqStart: 760,
      freqEnd: 410,
      gain: 0.18,
      attack: 0.002
    });
    playNoise(audioCtx, {
      startTime: now,
      duration: 0.02,
      filterType: 'bandpass',
      freqStart: 1500,
      freqEnd: 900,
      q: 1.5,
      gain: 0.08
    });
  }

  // 法杖施法：上揚的清脆鈴音
  function playCast() {
    var audioCtx = canPlay();
    if (!audioCtx) {
      return;
    }
    var now = audioCtx.currentTime;
    var notes = [659.25, 987.77, 1318.51];

    for (var i = 0; i < notes.length; i++) {
      playTone(audioCtx, {
        startTime: now + i * 0.07,
        duration: 0.28,
        type: 'sine',
        freqStart: notes[i],
        freqEnd: notes[i] * 1.04,
        gain: 0.13,
        attack: 0.012
      });
    }
  }

  function prepareWinningRecording(src, volume) {
    if (typeof global.Audio !== 'function') return null;
    try {
      var track = new global.Audio(src);
      track.preload = 'auto';
      track.volume = volume;
      track.muted = muted;
      return track;
    } catch (err) {
      return null;
    }
  }

  function playWinningRecording(track) {
    // Skip unready recordings so a delayed media request cannot play out of sync.
    if (!track || track.error || track.readyState < track.HAVE_FUTURE_DATA) return false;
    try {
      if (track.currentTime !== 0) track.currentTime = 0;
      var request = track.play();
      if (request && typeof request.catch === 'function') request.catch(function () {});
      return true;
    } catch (err) {
      return false;
    }
  }

  function ensureVictoryReference() {
    if (!victoryReferenceAudio) {
      victoryReferenceAudio = prepareWinningRecording(VICTORY_REFERENCE_SRC, 1);
    }
    return victoryReferenceAudio;
  }

  function primeVictoryReference() {
    var track = ensureVictoryReference();
    if (!track || track.error || victoryReferencePrimed || victoryReferencePlaying) return;

    // Use the start button's user gesture for browsers that authorize media per element.
    var attempt = ++victoryReferenceAttempt;
    track.muted = true;
    function stopPriming() {
      if (attempt !== victoryReferenceAttempt) return;
      victoryReferencePrimed = true;
      track.pause();
    }
    try {
      var playback = track.play();
      if (playback && typeof playback.then === 'function') {
        playback.then(stopPriming, function () {});
      } else {
        stopPriming();
      }
    } catch (err) {
      // The actual cast will request playback again.
    }
  }

  function playVictoryReference() {
    var track = ensureVictoryReference();
    if (!track || track.error) return;

    var attempt = ++victoryReferenceAttempt;
    var startedAt = global.performance.now();
    victoryReferencePlaying = true;
    track.muted = muted;
    try {
      track.currentTime = 0;
      var playback = track.play();
      if (playback && typeof playback.then === 'function') {
        playback.then(function () {
          if (attempt !== victoryReferenceAttempt) return;
          victoryReferencePrimed = true;
          var elapsed = (global.performance.now() - startedAt) * 0.001;
          if (elapsed >= track.duration) stopVictoryReference();
          else if (elapsed - track.currentTime > 0.2) track.currentTime = elapsed;
        }).catch(function () {
          if (attempt === victoryReferenceAttempt) stopVictoryReference();
        });
      }
    } catch (err) {
      stopVictoryReference();
    }
  }

  function stopVictoryReference() {
    victoryReferenceAttempt++;
    victoryReferencePlaying = false;
    if (!victoryReferenceAudio) return;
    victoryReferenceAudio.pause();
    victoryReferenceAudio.muted = true;
  }

  function playWinningSpell(cue) {
    if (cue === 'charge') {
      stopWinningSpell();
      if (!muted) playWinningRecording(winningChargeAudio);
      return;
    }
    if (cue !== 'release' && cue !== 'impact' && cue !== 'land') return;
    if (cue === 'release' && winningChargeAudio && !winningChargeAudio.paused) winningChargeAudio.pause();
    var audioCtx = canPlay();
    if (!audioCtx) return;

    if (!winningSpellGain) {
      winningSpellGain = audioCtx.createGain();
      winningSpellGain.connect(masterGain);
    }

    var now = audioCtx.currentTime;
    var output = winningSpellGain;

    if (cue === 'release') {
      // The tone and wind dive together as the lance crosses the seals.
      playNoise(audioCtx, {
        startTime: now,
        duration: 0.32,
        freqStart: 5200,
        freqEnd: 470,
        q: 0.9,
        gain: 0.29
      }, output);
      playTone(audioCtx, {
        startTime: now,
        duration: 0.32,
        type: 'sawtooth',
        freqStart: 1140,
        freqEnd: 139,
        gain: 0.19,
        attack: 0.016,
        filterFreq: 1900
      }, output);
      playTone(audioCtx, {
        startTime: now + 0.009,
        duration: 0.16,
        freqStart: 2100,
        freqEnd: 810,
        gain: 0.11,
        attack: 0.008
      }, output);
    } else if (cue === 'impact') {
      // A sharp crack, deep pressure wave and short debris tail stay clear of the flower cue.
      var hasSample = playWinningRecording(winningBlastAudio);
      playNoise(audioCtx, {
        startTime: now,
        duration: 0.11,
        filterType: 'highpass',
        freqStart: 4100,
        freqEnd: 1430,
        q: 0.8,
        gain: hasSample ? 0.18 : 0.32
      }, output);
      playTone(audioCtx, {
        startTime: now,
        duration: 0.49,
        freqStart: 118,
        freqEnd: 32,
        gain: 0.33,
        attack: 0.007
      }, output);
      playTone(audioCtx, {
        startTime: now + 0.017,
        duration: 0.38,
        type: 'triangle',
        freqStart: 213,
        freqEnd: 51,
        gain: 0.18,
        attack: 0.011,
        filterFreq: 440
      }, output);
      playNoise(audioCtx, {
        startTime: now + 0.015,
        duration: 0.55,
        filterType: 'lowpass',
        freqStart: 2780,
        freqEnd: 190,
        attack: 0.021,
        q: 0.7,
        gain: hasSample ? 0.28 : 0.47
      }, output);
      playNoise(audioCtx, {
        startTime: now + 0.07,
        duration: 0.51,
        freqStart: 1140,
        freqEnd: 240,
        attack: 0.055,
        q: 0.7,
        gain: 0.16
      }, output);
    } else {
      // Keep the wooden ring's contact short and distinguish it from the detonation.
      playTone(audioCtx, {
        startTime: now,
        duration: 0.092,
        type: 'triangle',
        freqStart: 489,
        freqEnd: 174,
        gain: 0.23,
        attack: 0.003
      }, output);
      playTone(audioCtx, {
        startTime: now + 0.009,
        duration: 0.17,
        freqStart: 165,
        freqEnd: 63,
        gain: 0.15,
        attack: 0.004
      }, output);
      playNoise(audioCtx, {
        startTime: now,
        duration: 0.11,
        freqStart: 2370,
        freqEnd: 720,
        q: 1.05,
        gain: 0.14
      }, output);
    }
  }

  function stopWinningSpell() {
    if (winningChargeAudio && !winningChargeAudio.paused) winningChargeAudio.pause();
    if (winningBlastAudio && !winningBlastAudio.paused) winningBlastAudio.pause();
    if (!winningSpellGain) return;
    var output = winningSpellGain;
    winningSpellGain = null;
    output.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
    global.setTimeout(function () { output.disconnect(); }, 75);
  }

  function playCutIn() {
    var audioCtx = canPlay();
    if (!audioCtx) return;

    if (!cutInGain) {
      cutInGain = audioCtx.createGain();
      cutInGain.connect(masterGain);
    }

    var now = audioCtx.currentTime;
    // 0.00s: 分鏡切入銳利風聲與高音結晶鳴響
    playNoise(audioCtx, {
      startTime: now,
      duration: 0.22,
      freqStart: 3600,
      freqEnd: 920,
      q: 1.3,
      gain: 0.20
    }, cutInGain);
    playTone(audioCtx, {
      startTime: now + 0.02,
      duration: 0.28,
      type: 'sine',
      freqStart: 1318.51,
      freqEnd: 1567.98,
      gain: 0.14,
      attack: 0.008
    }, cutInGain);

    // 0.32s: 招式名「蓋章」落定衝擊重音
    playTone(audioCtx, {
      startTime: now + 0.31,
      duration: 0.28,
      type: 'sine',
      freqStart: 155,
      freqEnd: 42,
      gain: 0.36,
      attack: 0.004
    }, cutInGain);
    playTone(audioCtx, {
      startTime: now + 0.32,
      duration: 0.42,
      type: 'triangle',
      freqStart: 1046.50,
      freqEnd: 1046.50,
      gain: 0.14,
      attack: 0.006
    }, cutInGain);
    playNoise(audioCtx, {
      startTime: now + 0.32,
      duration: 0.16,
      freqStart: 2200,
      freqEnd: 520,
      q: 1.0,
      gain: 0.18
    }, cutInGain);
  }

  function stopCutIn() {
    if (!cutInGain) return;
    var output = cutInGain;
    cutInGain = null;
    output.gain.setTargetAtTime(0, ctx.currentTime, 0.012);
    global.setTimeout(function () { output.disconnect(); }, 75);
  }

  HW06.Audio = {
    init: init,
    preload: preload,
    startBgm: startBgm,
    setBgmPaused: setBgmPaused,
    playFlowerSpell: playFlowerSpell,
    stopFlowerSpell: stopFlowerSpell,
    playWinningSpell: playWinningSpell,
    stopWinningSpell: stopWinningSpell,
    playVictoryReference: playVictoryReference,
    stopVictoryReference: stopVictoryReference,
    playCutIn: playCutIn,
    stopCutIn: stopCutIn,
    playCast: playCast,
    setMuted: setMuted,
    isMuted: isMuted,
    playStep: playStep,
    playPickup: playPickup,
    playDrop: playDrop,
    playPlace: playPlace,
    playWin: playWin,
    playLose: playLose,
    playDraw: playDraw,
    stopDraw: stopDraw,
    playClick: playClick
  };
})(typeof window !== 'undefined' ? window : globalThis);
