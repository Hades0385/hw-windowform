(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  // 基準畫面尺寸
  var BASE_WIDTH = 1280;
  var BASE_HEIGHT = 800;
  var DRAW_FPS = 60;
  var BACKING_PIXEL_BUDGET = 1920 * 1080;

  // 時間軸常數（單位：秒，方便微調）
  var CUTIN_TIMELINE = {
    TOTAL_DURATION: 1.15,
    ENTER_START: 0.00,
    ENTER_END: 0.16,
    ICON_START: 0.05,
    ICON_END: 0.25,
    NAME_STAMP_START: 0.20,
    NAME_STAMP_END: 0.32,
    NAME_BOUNCE_END: 0.47,
    HOLD_END: 0.99,
    EXIT_START: 0.99,
    EXIT_END: 1.15,
    DYNAMIC_DRAW_END: 0.50
  };

  // 版面、傾斜角度與集中線常數（方便微調）
  var CUTIN_CONFIG = {
    BANNER_HEIGHT: 286,
    TILT_DEG: -2,
    BACKDROP_ALPHA: 0.70,
    SPEEDLINE_COUNT: 40,
    SPEEDLINE_FPS: 24,
    SPEEDLINE_INNER_MIN: 300,
    SPEEDLINE_INNER_MAX: 470,
    ENHANCED: true,
    ICON_X: 478,
    NAME_X: 124,
    NAME_FONT_SIZE: 65,
    NAME_TEXT: '贏得勝利的魔法',
    THEME: {
      primaryTop: '#2b4757',
      primaryMid: '#1e3546',
      primaryBottom: '#102030',
      shadowEdge: 'rgba(6, 23, 66, 0.64)',
      highlightEdge: 'rgba(255, 255, 255, 0.36)',
      speedLight: '#9ee8ff',
      speedGold: '#ffd864'
    }
  };

  var BANNER_CACHE_W = 2400;
  var BANNER_CACHE_PAD_Y = 20;
  var BANNER_CACHE_H = CUTIN_CONFIG.BANNER_HEIGHT + BANNER_CACHE_PAD_Y * 2;
  var ICON_CACHE_SIZE = 380;
  var ICON_DRAW_SIZE = 184;
  var NAME_CACHE_W = 540;
  var NAME_CACHE_H = 144;

  var canvas = null;
  var ctx = null;
  var portrait = null;
  var viewport = null;
  var caches = null;
  var active = null;

  // 預先配置集中線緩衝（3 顏色 × 2 透明度分桶，零 GC 分配、最多僅 6 次 fill()）
  var SPEED_LINE_COLORS = null;
  var SPEED_LINE_ALPHAS = [0.42, 0.84];
  var speedLineCoords = new Float32Array(CUTIN_CONFIG.SPEEDLINE_COUNT * 6);
  var bucketIndices = [[], [], [], [], [], []];

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function easeOutCubic(u) {
    var k = 1 - clamp01(u);
    return 1 - k * k * k;
  }

  function easeInCubic(u) {
    var k = clamp01(u);
    return k * k * k;
  }

  function createCanvas(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function drawPortrait(g, top, height) {
    var sourceWidth = portrait.naturalWidth * 0.64;
    var sourceHeight = portrait.naturalHeight * 0.24;
    var x = BANNER_CACHE_W / 2 - 645;
    var width = height * sourceWidth / sourceHeight;
    var layer = createCanvas(Math.ceil(width), height);
    var image = layer.getContext('2d');
    image.drawImage(
      portrait, portrait.naturalWidth * 0.18, portrait.naturalHeight * 0.008, sourceWidth, sourceHeight,
      0, 0, width, height
    );
    var edge = image.createLinearGradient(width * 0.71, 0, width, 0);
    edge.addColorStop(0, '#000');
    edge.addColorStop(1, 'rgba(0, 0, 0, 0)');
    image.globalCompositeOperation = 'destination-in';
    image.fillStyle = edge;
    image.fillRect(0, 0, layer.width, height);
    g.drawImage(layer, x, top);
  }

  function buildBannerCache(withPortrait) {
    var c = createCanvas(BANNER_CACHE_W, BANNER_CACHE_H);
    var g = c.getContext('2d');
    var h = CUTIN_CONFIG.BANNER_HEIGHT;
    var topY = BANNER_CACHE_PAD_Y;
    var botY = topY + h;
    var th = CUTIN_CONFIG.THEME;

    // 1. 技能屬性主色漸層底色
    var grad = g.createLinearGradient(0, topY, 0, botY);
    grad.addColorStop(0, th.primaryTop);
    grad.addColorStop(0.52, th.primaryMid);
    grad.addColorStop(1, th.primaryBottom);
    g.fillStyle = grad;
    g.fillRect(0, topY, BANNER_CACHE_W, h);

    // 2. 分鏡內斜向半透明白色光條（裁切在分鏡範圍內）
    g.save();
    g.beginPath();
    g.rect(0, topY, BANNER_CACHE_W, h);
    g.clip();

    var stripeSpecs = [
      [120, 44, 0.16], [230, 18, 0.22], [390, 66, 0.11], [540, 26, 0.18],
      [710, 52, 0.13], [860, 20, 0.21], [1030, 74, 0.10], [1190, 32, 0.17],
      [1350, 58, 0.12], [1510, 22, 0.20], [1680, 68, 0.11], [1840, 28, 0.18],
      [2010, 54, 0.13], [2180, 24, 0.20], [2310, 48, 0.14]
    ];
    for (var i = 0; i < stripeSpecs.length; i++) {
      var sx = stripeSpecs[i][0];
      var sw = stripeSpecs[i][1];
      var sa = stripeSpecs[i][2];
      g.fillStyle = 'rgba(255, 255, 255, ' + sa + ')';
      g.beginPath();
      g.moveTo(sx, botY + 8);
      g.lineTo(sx + 150, topY - 8);
      g.lineTo(sx + 150 + sw, topY - 8);
      g.lineTo(sx + sw, botY + 8);
      g.closePath();
      g.fill();
    }

    if (withPortrait) drawPortrait(g, topY, h);
    g.restore();

    g.fillStyle = th.shadowEdge;
    g.fillRect(0, topY - 4, BANNER_CACHE_W, 6);
    g.fillRect(0, botY - 2, BANNER_CACHE_W, 6);
    g.fillStyle = th.highlightEdge;
    g.fillRect(0, topY + 4, BANNER_CACHE_W, 1.5);
    g.fillRect(0, botY - 5.5, BANNER_CACHE_W, 1.5);

    return c;
  }

  function buildIconCache() {
    var c = createCanvas(ICON_CACHE_SIZE, ICON_CACHE_SIZE);
    var g = c.getContext('2d');
    var cx = ICON_CACHE_SIZE / 2;
    var cy = ICON_CACHE_SIZE / 2;
    var full = Math.PI * 2;
    g.translate(cx, cy);
    g.lineCap = 'round';
    g.lineJoin = 'round';

    // 1. 兩層半透明白色圓形光暈
    var outerHalo = g.createRadialGradient(0, 0, 20, 0, 0, 174);
    outerHalo.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
    outerHalo.addColorStop(0.65, 'rgba(220, 248, 255, 0.22)');
    outerHalo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    g.fillStyle = outerHalo;
    g.beginPath();
    g.arc(0, 0, 174, 0, full);
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.24)';
    g.beginPath();
    g.arc(0, 0, 136, 0, full);
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.34)';
    g.beginPath();
    g.arc(0, 0, 96, 0, full);
    g.fill();

    // 2. 精密魔法陣
    function ring(r) {
      g.moveTo(r, 0);
      g.arc(0, 0, r, 0, full);
    }
    function poly(sides, r, offset) {
      for (var i = 0; i <= sides; i++) {
        var a = offset + (full * i) / sides;
        var px = Math.cos(a) * r;
        var py = Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
    }

    g.beginPath();
    ring(146);
    ring(136);
    ring(104);
    ring(64);
    poly(6, 134, 0);
    poly(6, 134, Math.PI / 6);
    poly(3, 102, -Math.PI / 2);
    poly(3, 102, Math.PI / 2);
    for (var tick = 0; tick < 24; tick++) {
      var ta = (full * tick) / 24;
      g.moveTo(Math.cos(ta) * 136, Math.sin(ta) * 136);
      g.lineTo(Math.cos(ta) * 146, Math.sin(ta) * 146);
    }
    g.strokeStyle = 'rgba(9, 27, 66, 0.72)';
    g.lineWidth = 6.5;
    g.stroke();
    g.strokeStyle = '#d8f6ff';
    g.lineWidth = 3.2;
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.4;
    g.stroke();

    // 3. 勝利魔法圖示：芙莉蓮新月法杖 × 勝利 O 光環結晶
    g.save();
    g.rotate(-0.32);

    // 杖柄
    g.beginPath();
    g.moveTo(0, 26);
    g.lineTo(0, 104);
    g.strokeStyle = '#0c1836';
    g.lineWidth = 15;
    g.stroke();
    g.strokeStyle = '#9b5848';
    g.lineWidth = 8.5;
    g.stroke();

    // 金色環飾
    g.fillStyle = '#ffd35c';
    g.strokeStyle = '#0c1836';
    g.lineWidth = 4;
    g.beginPath();
    g.roundRect ? g.roundRect(-14, 18, 28, 12, 4) : g.rect(-14, 18, 28, 12);
    g.fill();
    g.stroke();

    // 彎月杖頭外輪廓與金色鑲邊
    g.beginPath();
    g.arc(0, -18, 44, Math.PI * 0.68, Math.PI * 2.32);
    g.strokeStyle = '#0c1836';
    g.lineWidth = 19;
    g.stroke();
    g.strokeStyle = '#a85a4a';
    g.lineWidth = 12;
    g.stroke();
    g.strokeStyle = '#ffe074';
    g.lineWidth = 4.2;
    g.stroke();

    // 中央八芒星魔法核心與勝利結晶
    g.beginPath();
    for (var s = 0; s < 16; s++) {
      var sa = (full * s) / 16;
      var sr = s % 2 === 0 ? 30 : 12;
      var sx = Math.cos(sa) * sr;
      var sy = -18 + Math.sin(sa) * sr;
      if (s === 0) g.moveTo(sx, sy);
      else g.lineTo(sx, sy);
    }
    g.closePath();
    g.fillStyle = '#eafcff';
    g.strokeStyle = '#2da8ff';
    g.lineWidth = 3.5;
    g.fill();
    g.stroke();

    g.beginPath();
    g.moveTo(0, -35);
    g.lineTo(13, -18);
    g.lineTo(0, -1);
    g.lineTo(-13, -18);
    g.closePath();
    g.fillStyle = '#e64067';
    g.strokeStyle = '#0c1836';
    g.lineWidth = 3.2;
    g.fill();
    g.stroke();

    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(-4, -22, 3.2, 0, full);
    g.fill();

    g.restore();
    return c;
  }

  function buildNameCache() {
    var c = createCanvas(NAME_CACHE_W, NAME_CACHE_H);
    var g = c.getContext('2d');
    var fontSize = CUTIN_CONFIG.NAME_FONT_SIZE;
    var text = CUTIN_CONFIG.NAME_TEXT;
    g.translate(NAME_CACHE_W / 2, NAME_CACHE_H / 2);
    g.font = '700 ' + fontSize + 'px "Noto Serif TC", "Source Han Serif TC", PMingLiU, "Yu Mincho", serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';

    g.strokeStyle = 'rgba(12, 22, 31, 0.84)';
    g.lineWidth = 4;
    g.strokeText(text, 0, -5);
    g.fillStyle = '#f8f1df';
    g.fillText(text, 0, -5);

    var lineHalfWidth = Math.min(205, g.measureText(text).width * 0.5);
    var rule = g.createLinearGradient(-lineHalfWidth, 0, lineHalfWidth, 0);
    rule.addColorStop(0, 'rgba(222, 201, 160, 0)');
    rule.addColorStop(0.32, 'rgba(222, 201, 160, 0.66)');
    rule.addColorStop(0.68, 'rgba(222, 201, 160, 0.66)');
    rule.addColorStop(1, 'rgba(222, 201, 160, 0)');
    g.fillStyle = rule;
    g.fillRect(-lineHalfWidth, fontSize * 0.64, lineHalfWidth * 2, 1.5);

    return c;
  }

  function buildSettledBannerCache(bannerCache, iconCache, nameCache) {
    var c = createCanvas(BANNER_CACHE_W, BANNER_CACHE_H);
    var g = c.getContext('2d');
    var midX = BANNER_CACHE_W / 2;
    var midY = BANNER_CACHE_H / 2;

    g.drawImage(bannerCache, 0, 0);
    g.drawImage(iconCache, midX + CUTIN_CONFIG.ICON_X - ICON_DRAW_SIZE / 2, midY - ICON_DRAW_SIZE / 2,
      ICON_DRAW_SIZE, ICON_DRAW_SIZE);
    g.drawImage(nameCache, midX + CUTIN_CONFIG.NAME_X - NAME_CACHE_W / 2, midY - NAME_CACHE_H / 2);
    return c;
  }

  function ensureCaches() {
    var withPortrait = Boolean(portrait && portrait.complete && portrait.naturalWidth && portrait.naturalHeight);
    if (caches && caches.withPortrait === withPortrait) return;
    var banner = buildBannerCache(withPortrait);
    var icon = caches ? caches.icon : buildIconCache();
    var name = caches ? caches.name : buildNameCache();
    caches = {
      banner: banner,
      icon: icon,
      name: name,
      settled: buildSettledBannerCache(banner, icon, name),
      withPortrait: withPortrait
    };
  }

  function refreshSpeedLines(outerRadius) {
    var th = CUTIN_CONFIG.THEME;
    if (!SPEED_LINE_COLORS) {
      SPEED_LINE_COLORS = CUTIN_CONFIG.ENHANCED
        ? ['#ffffff', th.speedLight, th.speedGold]
        : ['#ffffff', th.speedLight, '#ffffff'];
    }
    for (var b = 0; b < 6; b++) bucketIndices[b].length = 0;

    var count = CUTIN_CONFIG.SPEEDLINE_COUNT;
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      var innerR = CUTIN_CONFIG.SPEEDLINE_INNER_MIN +
        Math.random() * (CUTIN_CONFIG.SPEEDLINE_INNER_MAX - CUTIN_CONFIG.SPEEDLINE_INNER_MIN);
      var halfSpread = 0.005 + Math.random() * 0.015;
      var a1 = angle - halfSpread;
      var a2 = angle + halfSpread;
      var off = i * 6;
      speedLineCoords[off] = Math.cos(angle) * innerR;
      speedLineCoords[off + 1] = Math.sin(angle) * innerR;
      speedLineCoords[off + 2] = Math.cos(a1) * outerRadius;
      speedLineCoords[off + 3] = Math.sin(a1) * outerRadius;
      speedLineCoords[off + 4] = Math.cos(a2) * outerRadius;
      speedLineCoords[off + 5] = Math.sin(a2) * outerRadius;

      var colorRoll = Math.random();
      var colorIdx = !CUTIN_CONFIG.ENHANCED
        ? (colorRoll < 0.5 ? 0 : 1)
        : (colorRoll < 0.42 ? 0 : colorRoll < 0.80 ? 1 : 2);
      var alphaIdx = Math.random() < 0.48 ? 0 : 1;
      var bucket = colorIdx * 2 + alphaIdx;
      bucketIndices[bucket].push(i);
    }
  }

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.getElementById('cutin-canvas');
      if (canvas) ctx = canvas.getContext('2d', { alpha: true });
    }
    return Boolean(canvas && ctx);
  }

  function syncCanvasSize() {
    var cssW = window.innerWidth || BASE_WIDTH;
    var cssH = window.innerHeight || BASE_HEIGHT;
    var dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(BACKING_PIXEL_BUDGET / (cssW * cssH)));
    var scale = Math.min(cssW / BASE_WIDTH, cssH / BASE_HEIGHT);
    var targetW = Math.max(1, Math.round(cssW * dpr));
    var targetH = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    viewport = {
      width: cssW,
      height: cssH,
      dpr: dpr,
      scale: scale,
      speedLineRadius: Math.max(1050, Math.hypot(cssW, cssH) / Math.max(0.1, scale) * 0.72)
    };
  }

  function resize() {
    if (!active) return;
    syncCanvasSize();
    active.speedStep = -1;
    renderFrame(active);
  }

  function drawSpeedLines(g, state, globalAlpha, outerRadius) {
    if (globalAlpha <= 0.005) return;
    var step = Math.floor(state.t * CUTIN_CONFIG.SPEEDLINE_FPS);
    if (step !== state.speedStep) {
      state.speedStep = step;
      refreshSpeedLines(outerRadius);
    }

    for (var b = 0; b < 6; b++) {
      var list = bucketIndices[b];
      if (list.length === 0) continue;
      var colorIdx = (b / 2) | 0;
      var alphaIdx = b & 1;
      g.globalAlpha = globalAlpha * SPEED_LINE_ALPHAS[alphaIdx];
      g.fillStyle = SPEED_LINE_COLORS[colorIdx];
      g.beginPath();
      for (var k = 0; k < list.length; k++) {
        var off = list[k] * 6;
        g.moveTo(speedLineCoords[off], speedLineCoords[off + 1]);
        g.lineTo(speedLineCoords[off + 2], speedLineCoords[off + 3]);
        g.lineTo(speedLineCoords[off + 4], speedLineCoords[off + 5]);
        g.closePath();
      }
      g.fill();
    }
    g.globalAlpha = 1;
  }

  function renderFrame(state) {
    var view = viewport;
    var t = state.t;
    var tl = CUTIN_TIMELINE;
    state.drawFrame = Math.floor(t * DRAW_FPS);

    var enterU = clamp01((t - tl.ENTER_START) / (tl.ENTER_END - tl.ENTER_START));
    var exitU = clamp01((t - tl.EXIT_START) / (tl.EXIT_END - tl.EXIT_START));
    var enter = easeOutCubic(enterU);
    var exit = easeInCubic(exitU);
    var panelAlpha = enter * (1 - exit);
    var backdropAlpha = CUTIN_CONFIG.BACKDROP_ALPHA * panelAlpha;
    var slideX = 64 * (1 - enter) - 72 * exit;

    // 落定微震動 (0.32s 瞬間)
    var stampImpactShake = 0;
    if (t >= tl.NAME_STAMP_END && t < tl.NAME_BOUNCE_END) {
      var shakeU = (t - tl.NAME_STAMP_END) / (tl.NAME_BOUNCE_END - tl.NAME_STAMP_END);
      stampImpactShake = Math.sin(shakeU * Math.PI * 5) * (1 - shakeU) * 5;
    }

    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.clearRect(0, 0, view.width, view.height);

    // 1. 最底層：暗幕（全螢幕深藍黑半透明）
    if (backdropAlpha > 0.002) {
      ctx.fillStyle = 'rgba(6, 12, 28, ' + backdropAlpha.toFixed(4) + ')';
      ctx.fillRect(0, 0, view.width, view.height);
    }

    // 切換至基準尺寸 1280x800 的中心座標系
    ctx.save();
    ctx.translate(view.width * 0.5, view.height * 0.5);
    ctx.scale(view.scale, view.scale);

    // 2. 集中線（40 條放射三角形，每秒換 24 組）
    drawSpeedLines(ctx, state, panelAlpha, view.speedLineRadius);

    // 3. 角色特寫與招式名稱
    ctx.save();
    ctx.rotate((CUTIN_CONFIG.TILT_DEG * Math.PI) / 180);
    ctx.translate(slideX, stampImpactShake);
    ctx.globalAlpha = panelAlpha;

    if (t >= tl.DYNAMIC_DRAW_END) {
      ctx.drawImage(caches.settled, -BANNER_CACHE_W / 2, -BANNER_CACHE_H / 2);
    } else {
      ctx.drawImage(caches.banner, -BANNER_CACHE_W / 2, -BANNER_CACHE_H / 2);

      if (t >= tl.ICON_START) {
        var iconU = easeOutCubic((t - tl.ICON_START) / (tl.ICON_END - tl.ICON_START));
        var iconX = CUTIN_CONFIG.ICON_X + 28 * (1 - iconU);
        ctx.globalAlpha = panelAlpha * iconU;
        ctx.drawImage(caches.icon, iconX - ICON_DRAW_SIZE / 2, -ICON_DRAW_SIZE / 2,
          ICON_DRAW_SIZE, ICON_DRAW_SIZE);
      }

      if (t >= tl.NAME_STAMP_START) {
        var nameU = easeOutCubic((t - tl.NAME_STAMP_START) / (tl.NAME_BOUNCE_END - tl.NAME_STAMP_START));
        ctx.globalAlpha = panelAlpha * nameU;
        ctx.drawImage(caches.name, CUTIN_CONFIG.NAME_X - NAME_CACHE_W / 2, -NAME_CACHE_H / 2 + 12 * (1 - nameU));
      }

      ctx.globalAlpha = panelAlpha;
      // 保留落定時的短白光
      if (t >= tl.NAME_STAMP_END && t < tl.NAME_BOUNCE_END) {
        var flashU = clamp01((t - tl.NAME_STAMP_END) / (tl.NAME_BOUNCE_END - tl.NAME_STAMP_END));
        var flashAlpha = 0.86 * Math.pow(1 - flashU, 2.1);
        if (flashAlpha > 0.01) {
          ctx.fillStyle = 'rgba(255, 255, 255, ' + flashAlpha.toFixed(4) + ')';
          ctx.fillRect(-BANNER_CACHE_W / 2, -CUTIN_CONFIG.BANNER_HEIGHT / 2, BANNER_CACHE_W, CUTIN_CONFIG.BANNER_HEIGHT);
        }
      }
    }

    ctx.restore();
    ctx.restore();
  }

  function init() {
    portrait = document.querySelector('.main-portrait--frieren');
    window.addEventListener('resize', resize);
    if (typeof window.requestIdleCallback === 'function') {
      if (portrait && !portrait.complete) {
        portrait.addEventListener('load', prepareCaches, { once: true });
      } else {
        prepareCaches();
      }
    }
  }

  function prepareCaches() {
    window.requestIdleCallback(ensureCaches, { timeout: 1500 });
  }

  function play(options) {
    if (!ensureCanvas()) return false;
    ensureCaches();
    var opts = options || {};
    syncCanvasSize();
    active = {
      t: 0,
      speedStep: -1,
      onDone: typeof opts.onDone === 'function' ? opts.onDone : null
    };
    canvas.classList.remove('hidden');
    renderFrame(active);
    if (HW06.Audio && typeof HW06.Audio.playCutIn === 'function') {
      HW06.Audio.playCutIn();
    }
    return true;
  }

  function update(dt) {
    if (!active) return;
    var step = Math.min(Math.max(dt || 0.016, 0), 0.05);
    active.t += step;
    if (active.t >= CUTIN_TIMELINE.TOTAL_DURATION) {
      var done = active.onDone;
      cancel();
      if (done) done();
      return;
    }
    if (Math.floor(active.t * DRAW_FPS) !== active.drawFrame) renderFrame(active);
  }

  function cancel() {
    if (!active) return;
    active = null;
    if (canvas && ctx) {
      canvas.classList.add('hidden');
      canvas.width = 0;
      canvas.height = 0;
    }
    viewport = null;
    if (HW06.Audio && typeof HW06.Audio.stopCutIn === 'function') {
      HW06.Audio.stopCutIn();
    }
  }

  function isActive() {
    return Boolean(active);
  }

  HW06.CutIn = {
    TIMELINE: CUTIN_TIMELINE,
    CONFIG: CUTIN_CONFIG,
    init: init,
    play: play,
    update: update,
    cancel: cancel,
    isActive: isActive
  };
})();
