(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});
  var cache = {};

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeCanvas(width, height) {
    if (typeof document === 'undefined') {
      return null;
    }
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }

  function toTexture(canvas, options) {
    options = options || {};
    if (!canvas || typeof THREE === 'undefined') {
      return null;
    }
    var tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = options.wrapS || THREE.RepeatWrapping;
    tex.wrapT = options.wrapT || THREE.RepeatWrapping;
    if (options.repeatX || options.repeatY) {
      tex.repeat.set(options.repeatX || 1, options.repeatY || 1);
    }
    if (options.srgb !== false && THREE.sRGBEncoding) {
      tex.encoding = THREE.sRGBEncoding;
    }
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  function getWoodTexture(variant) {
    var key = 'wood_' + (variant || 'xWood');
    if (cache[key]) return cache[key];

    var size = 512;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');

    var palettes = {
      xWood: {
        base: '#cb6b46',
        mid: '#b25231',
        dark: '#82341b',
        light: '#e48d63',
        seam: '#5c2210',
        seed: 101
      },
      oWood: {
        base: '#e2a33d',
        mid: '#c88725',
        dark: '#965d14',
        light: '#f5c768',
        seam: '#6c4009',
        seed: 202
      },
      darkWood: {
        base: '#755237',
        mid: '#5e3f28',
        dark: '#3f2818',
        light: '#946b4b',
        seam: '#2c1b0f',
        seed: 303
      }
    };
    var pal = palettes[variant] || palettes.xWood;
    var rand = mulberry32(pal.seed);

    ctx.fillStyle = pal.base;
    ctx.fillRect(0, 0, size, size);

    // Subtle sunlit plank bands
    var planks = 4;
    var plankH = size / planks;
    for (var p = 0; p < planks; p++) {
      var y0 = p * plankH;
      var grad = ctx.createLinearGradient(0, y0, 0, y0 + plankH);
      grad.addColorStop(0, pal.light);
      grad.addColorStop(0.18, pal.base);
      grad.addColorStop(0.84, pal.mid);
      grad.addColorStop(1, pal.dark);
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = grad;
      ctx.fillRect(0, y0, size, plankH);

      // Hand-painted wood grain fibers
      ctx.globalAlpha = 0.34;
      for (var g = 0; g < 22; g++) {
        var gy = y0 + 5 + (g / 22) * (plankH - 10);
        ctx.strokeStyle = g % 3 === 0 ? pal.light : pal.dark;
        ctx.lineWidth = 1.4 + rand() * 2.2;
        ctx.beginPath();
        var waveAmp = 2.5 + rand() * 4.5;
        var waveFreq = 0.015 + rand() * 0.02;
        var phase = rand() * Math.PI * 2;
        for (var x = 0; x <= size; x += 16) {
          var yy = gy + Math.sin(x * waveFreq + phase) * waveAmp;
          if (x === 0) ctx.moveTo(x, yy);
          else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }

      // Plank knot
      var kx = 70 + rand() * (size - 140);
      var ky = y0 + plankH * (0.3 + rand() * 0.4);
      ctx.globalAlpha = 0.48;
      for (var r = 4; r >= 1; r--) {
        ctx.strokeStyle = r % 2 === 0 ? pal.dark : pal.seam;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(kx, ky, r * 10, r * 4.5, (rand() - 0.5) * 0.25, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Plank seam
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = pal.seam;
      ctx.fillRect(0, y0, size, 3);
      ctx.fillStyle = pal.light;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(0, y0 + 3, size, 2);
    }

    // Subtle cartoon speckle noise
    ctx.globalAlpha = 0.08;
    for (var i = 0; i < 650; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#241409';
      ctx.fillRect(rand() * size, rand() * size, 2 + rand() * 3, 1.5);
    }
    ctx.globalAlpha = 1;

    var tex = toTexture(canvas, { repeatX: 1, repeatY: 1 });
    cache[key] = tex;
    return tex;
  }

  function getStoneTexture(variant) {
    var key = 'stone_' + (variant || 'slab');
    if (cache[key]) return cache[key];

    var size = 512;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    var rand = mulberry32(variant === 'plinth' ? 404 : variant === 'boulder' ? 505 : 606);

    if (variant === 'plinth') {
      ctx.fillStyle = '#6d7570';
      ctx.fillRect(0, 0, size, size);

      // Cobble masonry grid
      var rows = 4;
      var rowH = size / rows;
      for (var r = 0; r < rows; r++) {
        var cols = 4;
        var colW = size / cols;
        var offset = (r % 2) * (colW * 0.5);
        for (var c = -1; c <= cols; c++) {
          var bx = c * colW + offset;
          var by = r * rowH;
          var tone = 96 + Math.floor(rand() * 28);
          ctx.fillStyle = 'rgb(' + tone + ',' + (tone + 6) + ',' + (tone + 2) + ')';
          ctx.fillRect(bx + 4, by + 4, colW - 8, rowH - 8);
          ctx.strokeStyle = '#475049';
          ctx.lineWidth = 4;
          ctx.strokeRect(bx + 2, by + 2, colW - 4, rowH - 4);
        }
      }
    } else {
      // Warm chiseled limestone slab or mossy forest boulder
      var base = variant === 'boulder' ? '#7b847d' : '#969e95';
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, size, size);

      // Broad stone patches
      for (var p = 0; p < 55; p++) {
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = p % 2 === 0 ? '#b7bfb5' : '#656e67';
        ctx.beginPath();
        ctx.arc(rand() * size, rand() * size, 18 + rand() * 52, 0, Math.PI * 2);
        ctx.fill();
      }

      if (variant !== 'boulder') {
        // Chiseled beveled square frame for each 3x3 slab
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = '#5c645d';
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, size - 44, size - 44);
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = '#cfd6cc';
        ctx.lineWidth = 5;
        ctx.strokeRect(32, 32, size - 64, size - 64);
      }

      // Chiseled stone hairline cracks
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = '#4c544e';
      for (var k = 0; k < 7; k++) {
        ctx.lineWidth = 2 + rand() * 1.5;
        ctx.beginPath();
        var sx = 40 + rand() * (size - 80);
        var sy = 40 + rand() * (size - 80);
        ctx.moveTo(sx, sy);
        for (var seg = 0; seg < 4; seg++) {
          sx += (rand() - 0.5) * 75;
          sy += (rand() - 0.5) * 75;
          ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }
    }

    // Lush stylized moss clusters around edges & cracks
    var mossCount = variant === 'boulder' ? 32 : 20;
    for (var m = 0; m < mossCount; m++) {
      var edgeBias = variant === 'boulder' ? false : rand() < 0.72;
      var mx, my;
      if (edgeBias) {
        var side = Math.floor(rand() * 4);
        mx = side === 0 ? rand() * 70 : side === 1 ? size - rand() * 70 : rand() * size;
        my = side === 2 ? rand() * 70 : side === 3 ? size - rand() * 70 : rand() * size;
      } else {
        mx = rand() * size;
        my = rand() * size;
      }
      ctx.globalAlpha = 0.55 + rand() * 0.25;
      ctx.fillStyle = m % 2 === 0 ? '#579d42' : '#74ba51';
      for (var blob = 0; blob < 5; blob++) {
        ctx.beginPath();
        ctx.arc(
          mx + (rand() - 0.5) * 26,
          my + (rand() - 0.5) * 26,
          7 + rand() * 13,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    // Mineral speckles
    ctx.globalAlpha = 0.16;
    for (var s = 0; s < 900; s++) {
      ctx.fillStyle = s % 3 === 0 ? '#eff4ec' : '#3a413b';
      ctx.fillRect(rand() * size, rand() * size, 2 + rand() * 2, 2 + rand() * 2);
    }
    ctx.globalAlpha = 1;

    var tex = toTexture(canvas, {
      repeatX: variant === 'plinth' ? 4 : 1,
      repeatY: variant === 'plinth' ? 4 : 1
    });
    cache[key] = tex;
    return tex;
  }

  function getGroundTexture() {
    if (cache.ground) return cache.ground;

    var size = 1024;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    var rand = mulberry32(707);

    // Rich sunlit forest clearing meadow grass
    ctx.fillStyle = '#5da444';
    ctx.fillRect(0, 0, size, size);

    // Warm painterly grass mottling
    for (var i = 0; i < 240; i++) {
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = i % 3 === 0 ? '#74bd53' : i % 3 === 1 ? '#4b8f38' : '#85c65c';
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 16 + rand() * 48, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft packed-dirt clearing halo around the central stone grid
    var cx = size * 0.5;
    var cy = size * 0.5;
    var clearingGrad = ctx.createRadialGradient(cx, cy, size * 0.08, cx, cy, size * 0.29);
    clearingGrad.addColorStop(0, 'rgba(181, 146, 94, 0.85)');
    clearingGrad.addColorStop(0.62, 'rgba(154, 138, 80, 0.58)');
    clearingGrad.addColorStop(1, 'rgba(93, 164, 68, 0)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = clearingGrad;
    ctx.fillRect(0, 0, size, size);

    // Stylized painted grass blades & clover tufts
    for (var b = 0; b < 1400; b++) {
      var bx = rand() * size;
      var by = rand() * size;
      var distFromCenter = Math.hypot(bx - cx, by - cy);
      if (distFromCenter < size * 0.14 && rand() < 0.75) {
        // Tiny warm pebbles in clearing center
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = b % 2 === 0 ? '#cdb892' : '#8f7553';
        ctx.beginPath();
        ctx.arc(bx, by, 1.5 + rand() * 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.globalAlpha = 0.42;
        ctx.strokeStyle = b % 2 === 0 ? '#87cf5c' : '#3d7b2f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + (rand() - 0.5) * 6, by - 5 - rand() * 7);
        ctx.stroke();
      }
    }

    // Scattered tiny meadow blossoms
    var flowerColors = ['#ffe761', '#fff8e2', '#ff8b7b', '#7fd4ff'];
    ctx.globalAlpha = 0.75;
    for (var f = 0; f < 130; f++) {
      var fx = rand() * size;
      var fy = rand() * size;
      if (Math.hypot(fx - cx, fy - cy) < size * 0.17) continue;
      ctx.fillStyle = flowerColors[f % flowerColors.length];
      ctx.beginPath();
      ctx.arc(fx, fy, 2.2 + rand() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    var tex = toTexture(canvas, {
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping
    });
    cache.ground = tex;
    return tex;
  }

  function getBarkTexture() {
    if (cache.bark) return cache.bark;

    var size = 256;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    var rand = mulberry32(808);

    ctx.fillStyle = '#65452e';
    ctx.fillRect(0, 0, size, size);

    for (var i = 0; i < 42; i++) {
      var x = (i / 42) * size;
      ctx.fillStyle = i % 2 === 0 ? '#4e3320' : '#7b563b';
      ctx.globalAlpha = 0.55;
      ctx.fillRect(x, 0, 4 + rand() * 5, size);
    }

    ctx.globalAlpha = 0.45;
    for (var k = 0; k < 28; k++) {
      ctx.strokeStyle = '#362112';
      ctx.lineWidth = 2;
      var kx = rand() * size;
      var ky = rand() * size;
      ctx.beginPath();
      ctx.moveTo(kx, ky);
      ctx.lineTo(kx + (rand() - 0.5) * 10, ky + 18 + rand() * 34);
      ctx.stroke();
    }

    // Touch of moss at bark bottom
    var moss = ctx.createLinearGradient(0, size * 0.72, 0, size);
    moss.addColorStop(0, 'rgba(84,152,63,0)');
    moss.addColorStop(1, 'rgba(84,152,63,0.72)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = moss;
    ctx.fillRect(0, size * 0.72, size, size * 0.28);

    var tex = toTexture(canvas, { repeatX: 1, repeatY: 1 });
    cache.bark = tex;
    return tex;
  }

  function getWaterTexture() {
    if (cache.water) return cache.water;

    var size = 256;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    var rand = mulberry32(909);

    var grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#32b6d6');
    grad.addColorStop(0.5, '#4acde6');
    grad.addColorStop(1, '#2ca3c4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Cartoon water caustic arcs & foam highlights
    ctx.strokeStyle = 'rgba(225, 252, 255, 0.45)';
    for (var r = 0; r < 24; r++) {
      ctx.lineWidth = 2 + rand() * 2;
      ctx.beginPath();
      ctx.arc(
        rand() * size,
        rand() * size,
        12 + rand() * 28,
        rand() * Math.PI,
        rand() * Math.PI + 1.4
      );
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    for (var s = 0; s < 35; s++) {
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 1.5 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    var tex = toTexture(canvas, { repeatX: 2, repeatY: 2 });
    cache.water = tex;
    return tex;
  }

  function getFabricTexture(baseHex, stripeHex) {
    var key = 'fabric_' + (baseHex || '#4e7c59') + '_' + (stripeHex || '#3a6244');
    if (cache[key]) return cache[key];

    var size = 128;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = baseHex || '#4e7c59';
    ctx.fillRect(0, 0, size, size);

    ctx.globalAlpha = 0.22;
    ctx.fillStyle = stripeHex || '#3a6244';
    for (var i = 0; i < size; i += 8) {
      ctx.fillRect(i, 0, 2, size);
      ctx.fillRect(0, i, size, 2);
    }
    ctx.globalAlpha = 1;

    var tex = toTexture(canvas, { repeatX: 2, repeatY: 2 });
    cache[key] = tex;
    return tex;
  }

  function getParticleTexture() {
    if (cache.particle) return cache.particle;

    var size = 64;
    var canvas = makeCanvas(size, size);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');

    var grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.78)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    var tex = toTexture(canvas, {
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping
    });
    cache.particle = tex;
    return tex;
  }

  function clearCache() {
    for (var k in cache) {
      if (Object.prototype.hasOwnProperty.call(cache, k) && cache[k] && cache[k].dispose) {
        cache[k].dispose();
      }
    }
    cache = {};
  }

  HW06.Textures = {
    getWoodTexture: getWoodTexture,
    getStoneTexture: getStoneTexture,
    getGroundTexture: getGroundTexture,
    getBarkTexture: getBarkTexture,
    getWaterTexture: getWaterTexture,
    getFabricTexture: getFabricTexture,
    getParticleTexture: getParticleTexture,
    clearCache: clearCache
  };
})();
