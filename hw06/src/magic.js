(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  var START_FIRE_AT = 0.63;
  var START_COVER_AT = 0.98;
  var START_FADE_AT = 1.04;
  var START_DURATION = 1.48;
  var START_SEAL_DEPTH = 6.5;
  var WIN_DEPLOY_START = 0.05;
  var WIN_DEPLOY_END = 0.42;
  var WIN_STRIKE_AT = 1.55;
  var WIN_DROP_AT = WIN_STRIKE_AT;
  var WIN_LAND_AT = 1.86;
  var WIN_IMPACT_AT = 1.88;
  var WIN_DURATION = 4.20;
  var WIN_STRIKE_HEIGHT = 8.65;
  var WIN_PIECE_ZENITH = 8.25;
  var WIN_ARRAY_LAYERS = [
    { radius: 5.45, height: -0.09, tex: 'outerGrand', spin: -0.34, tilt: 0.00, opacity: 0.72 },
    { radius: 5.85, height: 1.55, tex: 'outerGrand', spin: 0.52, tilt: 0.09, opacity: 0.86 },
    { radius: 4.75, height: 3.15, tex: 'midGeometric', spin: -0.78, tilt: -0.08, opacity: 0.90 },
    { radius: 3.95, height: 4.90, tex: 'innerFocusing', spin: 1.05, tilt: 0.06, opacity: 0.95 },
    { radius: 5.15, height: 6.75, tex: 'midGeometric', spin: -0.68, tilt: -0.05, opacity: 0.88 },
    { radius: 6.25, height: WIN_STRIKE_HEIGHT, tex: 'skyCatalyst', spin: 0.62, tilt: 0.02, opacity: 0.96 }
  ];
  var WIN_STRIKE_LAYERS = [
    { radius: 1.85, color: 0x359cff, opacity: 0.34 },
    { radius: 0.96, color: 0x8de8ff, opacity: 0.68 },
    { radius: 0.40, color: 0xf6ffff, opacity: 0.96 }
  ];
  var UP = new THREE.Vector3(0, 1, 0);

  var scene = null;
  var camera = null;
  var textureCache = {};
  var startSealTextures = null;
  var sealTextures = null;
  var winningEffects = null;
  var flashEl = null;
  var seq = null; // 目前播放中的過場

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function ramp(t, start, end) {
    var u = clamp01((t - start) / (end - start));
    return u * u * (3 - 2 * u);
  }

  function easeOutBack(u, overshoot) {
    var c = typeof overshoot === 'number' ? overshoot : 1.7;
    var k = u - 1;
    return 1 + (c + 1) * k * k * k + c * k * k;
  }

  function toTexture(canvas) {
    var tex = new THREE.CanvasTexture(canvas);
    if (typeof THREE.sRGBEncoding !== 'undefined') tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // 卡通描邊風魔法陣：先畫深色粗線，再疊亮色細線，在明亮天空下依然清楚
  function drawCircleTexture(color) {
    var size = 512;
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');
    g.translate(size / 2, size / 2);
    g.lineCap = 'round';
    g.lineJoin = 'round';

    var halo = g.createRadialGradient(0, 0, 40, 0, 0, 250);
    halo.addColorStop(0, 'rgba(255,255,255,0.20)');
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = halo;
    g.beginPath();
    g.arc(0, 0, 250, 0, Math.PI * 2);
    g.fill();

    function paths() {
      var i, a;
      var rings = [238, 222, 176, 92, 44];
      for (i = 0; i < rings.length; i++) {
        g.moveTo(rings[i], 0);
        g.arc(0, 0, rings[i], 0, Math.PI * 2);
      }
      // 雙三角六芒星
      for (var t = 0; t < 2; t++) {
        for (i = 0; i <= 3; i++) {
          a = (i / 3) * Math.PI * 2 + t * Math.PI - Math.PI / 2;
          if (i === 0) g.moveTo(Math.cos(a) * 176, Math.sin(a) * 176);
          else g.lineTo(Math.cos(a) * 176, Math.sin(a) * 176);
        }
      }
      for (i = 0; i < 6; i++) {
        a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        var x = Math.cos(a) * 176;
        var y = Math.sin(a) * 176;
        g.moveTo(x + 20, y);
        g.arc(x, y, 20, 0, Math.PI * 2);
      }
      // 外環符文（以固定公式產生的折線字形）
      for (i = 0; i < 24; i++) {
        a = (i / 24) * Math.PI * 2;
        var pts = [[-8, -9], [8, -9], [0, 0], [-8, 9], [8, 9], [0, -9], [0, 9]];
        var cos = Math.cos(a + Math.PI / 2);
        var sin = Math.sin(a + Math.PI / 2);
        for (var s = 0; s < 4; s++) {
          var p = pts[(i * 3 + s * 2) % pts.length];
          var px = Math.cos(a) * 200 + p[0] * cos - p[1] * sin;
          var py = Math.sin(a) * 200 + p[0] * sin + p[1] * cos;
          if (s === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
      }
    }

    g.beginPath();
    paths();
    g.strokeStyle = 'rgba(46,24,72,0.75)';
    g.lineWidth = 11;
    g.stroke();
    g.strokeStyle = color;
    g.lineWidth = 6;
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.6;
    g.stroke();

    return toTexture(c);
  }

  function createCircle(radius, color) {
    var key = color || '#c9a6ff';
    if (!textureCache[key]) textureCache[key] = drawCircleTexture(key);
    return createCircleMesh(radius, textureCache[key], 2);
  }

  function createCircleMesh(radius, texture, renderOrder) {
    var geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
    geo.rotateX(-Math.PI / 2);
    var mesh = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    mesh.renderOrder = renderOrder;
    return mesh;
  }

  function createSprite(texture) {
    var sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        fog: false,
        toneMapped: false
      })
    );
    sprite.renderOrder = 4;
    return sprite;
  }

  function setCinematic(active) {
    var isCinematic = Boolean(active);
    var shell = document.getElementById('game-shell');
    if (shell) shell.classList.toggle('cinematic', isCinematic);
    if (HW06.Player && typeof HW06.Player.setCinematic === 'function') {
      HW06.Player.setCinematic(isCinematic);
    } else if (camera) {
      var arms = camera.getObjectByName('PlayerArmRig');
      if (arms) arms.visible = !isCinematic;
    }
  }

  function setFlash(opacity) {
    if (flashEl) flashEl.style.opacity = String(opacity);
  }

  function startSequence(type, callbacks, group) {
    cancel();
    group = group || new THREE.Group();
    scene.add(group);
    seq = { type: type, t: 0, group: group, callbacks: callbacks || {}, fired: false };
    setCinematic(true);
    return seq;
  }

  function disposeEffects(group) {
    group.traverse(function (obj) {
      // Sprite 的幾何由 three.js 全域共用，不可釋放
      if (obj.isMesh || obj.isPoints) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
  }

  function disposeSequence(s, canceled) {
    if (s.type !== 'winning_move') disposeEffects(s.group);
    scene.remove(s.group);
    if (s.sky && scene.background && scene.fog) {
      scene.background.copy(s.sky.background);
      scene.fog.color.copy(s.sky.fog);
    }
    if (s.type === 'winning_move') {
      s.worldLights.forEach(function (entry) {
        entry.light.intensity = entry.intensity;
      });
      camera.position.copy(s.cameraStart.position);
      camera.quaternion.copy(s.cameraStart.rotation);
      if (canceled && !s.fired && s.piece) {
        s.piece.position.copy(s.pieceStart.position);
        s.piece.quaternion.copy(s.pieceStart.rotation);
        s.piece.scale.copy(s.pieceStart.scale);
        if (s.pieceStart.emissive) {
          s.piece.material.emissive.copy(s.pieceStart.emissive);
          s.piece.material.emissiveIntensity = s.pieceStart.emissiveIntensity;
        }
      }
      if (canceled && HW06.Audio && HW06.Audio.stopWinningSpell) HW06.Audio.stopWinningSpell();
    }
    setFlash(0);
    if (flashEl) {
      flashEl.style.background = s.type === 'start_transition' ? s.flashBackground : '';
    }
    if (s.type !== 'start_transition' || !s.fired) setCinematic(false);
    if (s.type === 'winning_move' && HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(false);
  }

  function cancel() {
    if (!seq) return;
    var s = seq;
    seq = null;
    disposeSequence(s, true);
  }

  function finish() {
    var s = seq;
    if (!s) return;
    seq = null;
    disposeSequence(s);
    if (typeof s.callbacks.onDone === 'function') s.callbacks.onDone();
  }

  // ---------- 進入棋局 ----------
  function strokeStartSeal(g, color, width) {
    g.strokeStyle = 'rgba(64, 161, 232, 0.22)';
    g.lineWidth = width + 7;
    g.stroke();
    g.strokeStyle = 'rgba(13, 46, 87, 0.77)';
    g.lineWidth = width + 3;
    g.stroke();
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }

  function drawStartOuterSeal() {
    return createSealCanvas(1024, function (g, radius) {
      var full = Math.PI * 2;
      var scale = radius / 384;
      g.scale(scale, scale);
      var wash = g.createRadialGradient(0, 0, 12, 0, 0, 382);
      wash.addColorStop(0, 'rgba(143, 226, 255, 0.19)');
      wash.addColorStop(0.65, 'rgba(36, 112, 179, 0.16)');
      wash.addColorStop(0.82, 'rgba(19, 57, 108, 0.49)');
      wash.addColorStop(0.95, 'rgba(39, 105, 184, 0.28)');
      wash.addColorStop(1, 'rgba(39, 105, 184, 0)');
      g.fillStyle = wash;
      g.beginPath();
      g.arc(0, 0, 382, 0, full);
      g.fill();

      g.beginPath();
      [372, 355, 303, 280].forEach(function (r) { sealArc(g, r, 0, full); });
      strokeStartSeal(g, '#d5f8ff', 2.8);

      g.beginPath();
      drawRuneRing(g, 56, 329);
      for (var i = 0; i < 72; i++) {
        var angle = full * i / 72;
        var outerTick = i % 3 === 0 ? 372 : 365;
        g.moveTo(Math.cos(angle) * 355, Math.sin(angle) * 355);
        g.lineTo(Math.cos(angle) * outerTick, Math.sin(angle) * outerTick);
      }
      for (var segment = 0; segment < 12; segment++) {
        var midpoint = full * segment / 12;
        sealArc(g, 293, midpoint - 0.15, midpoint + 0.15);
      }
      strokeStartSeal(g, '#a7e5ff', 1.9);

      // The small brass marks keep the edge readable against the bright sky.
      g.beginPath();
      for (var pin = 0; pin < 6; pin++) {
        var pinAngle = full * pin / 6;
        g.save();
        g.rotate(pinAngle);
        g.translate(293, 0);
        sealPolygon(g, 4, 7, 0);
        g.restore();
      }
      strokeStartSeal(g, '#ffe6aa', 2.2);
    });
  }

  function drawStartInnerSeal() {
    return createSealCanvas(512, function (g, radius) {
      var full = Math.PI * 2;
      var scale = radius / 384;
      var medallions = [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6];
      g.scale(scale, scale);

      g.beginPath();
      sealArc(g, 264, 0, full);
      sealArc(g, 158, 0, full);
      for (var i = 0; i < medallions.length; i++) {
        var angle = medallions[i];
        sealArc(g, 238, angle + 0.24, angle + full / 3 - 0.24);
        sealArc(g, 228, angle + 0.25, angle + full / 3 - 0.25);
      }
      sealPolygon(g, 3, 153, -Math.PI / 2);
      sealPolygon(g, 3, 153, Math.PI / 2);
      sealPolygon(g, 4, 105, Math.PI / 4);
      strokeStartSeal(g, '#b0eaff', 2.4);

      g.beginPath();
      drawRuneRing(g, 21, 176);
      sealArc(g, 91, 0, full);
      sealArc(g, 81, 0, full);
      sealStar(g, 8, 64, 25, -Math.PI / 2);
      sealPolygon(g, 4, 39, 0);
      strokeStartSeal(g, '#f0feff', 2);

      medallions.forEach(function (angle, index) {
        g.save();
        g.rotate(angle);
        g.translate(220, 0);
        g.rotate(-angle);
        g.beginPath();
        sealArc(g, 31, 0, full);
        g.fillStyle = 'rgba(20, 63, 116, 0.89)';
        g.fill();
        sealArc(g, 25, 0, full);
        strokeStartSeal(g, '#caefff', 2.3);

        g.beginPath();
        if (index === 0) {
          sealArc(g, 8, 0, full);
          for (var ray = 0; ray < 8; ray++) {
            var rayAngle = full * ray / 8;
            g.moveTo(Math.cos(rayAngle) * 11.5, Math.sin(rayAngle) * 11.5);
            g.lineTo(Math.cos(rayAngle) * 17, Math.sin(rayAngle) * 17);
          }
        } else if (index === 1) {
          g.moveTo(7, -15);
          g.bezierCurveTo(-15, -18, -20, 8, -5, 14);
          g.bezierCurveTo(2, 18, 9, 15, 13, 9);
          g.bezierCurveTo(-1, 12, -6, -6, 7, -15);
          g.closePath();
        } else {
          sealStar(g, 8, 19, 6.5, -Math.PI / 2);
        }
        strokeStartSeal(g, index === 1 ? '#e3f9ff' : '#ffe9b4', 2.2);
        g.restore();
      });
    });
  }

  function playStartTransition(callbacks) {
    var s = startSequence('start_transition', callbacks);
    s.group.name = 'HW06_StartTransition';
    s.cameraStart = { position: camera.position.clone(), rotation: camera.quaternion.clone() };
    // The scene group uses the camera pose only once, so the spell remains fixed in world space.
    s.group.position.copy(s.cameraStart.position);
    s.group.quaternion.copy(s.cameraStart.rotation);

    s.seal = new THREE.Group();
    s.seal.name = 'StartupMagicSeal';
    s.seal.position.z = -START_SEAL_DEPTH;
    s.glyph = createCircleMesh(1, startSealTextures.outer, 2);
    s.glyph.name = 'StartupSealOuterRunes';
    s.glyph.rotation.x = Math.PI / 2;
    s.glyph.material.depthTest = false;
    s.seal.add(s.glyph);
    s.innerSeal = new THREE.Group();
    s.innerSeal.name = 'StartupSealInnerGeometry';
    s.innerGlyph = createCircleMesh(1, startSealTextures.inner, 3);
    s.innerGlyph.rotation.x = Math.PI / 2;
    s.innerGlyph.material.depthTest = false;
    s.innerSeal.add(s.innerGlyph);
    s.seal.add(s.innerSeal);
    s.group.add(s.seal);

    s.beams = new THREE.Group();
    s.beams.name = 'StartupBeam';
    var halo = createWinningBeam(0.63, 0x359cff, 0.31);
    var sheath = createWinningBeam(0.37, 0xa4efff, 0.35);
    var core = createWinningBeam(0.16, 0xf4ffff, 0.41);
    s.beams.add(halo, sheath, core);
    s.beams.children.forEach(function (beam) {
      beam.rotation.x = Math.PI / 2;
      beam.material.depthTest = false;
    });
    s.group.add(s.beams);
    ensureWinningTextures();
    s.flare = createSprite(sealTextures.starFlare);
    s.flare.name = 'StartupBeamHead';
    s.flare.material.depthTest = false;
    s.flare.renderOrder = 5;
    s.group.add(s.flare);

    s.flashBackground = flashEl ? flashEl.style.background : '';
    if (flashEl) {
      flashEl.style.background = 'radial-gradient(ellipse at center, #fff 0%, #f2fcff 48%, #d5efff 78%, #adddff 100%)';
    }
    updateStartTransition(s);
  }

  function updateStartTransition(s) {
    var t = s.t;
    if (s.fired) {
      setFlash(1 - ramp(t, START_FADE_AT, START_DURATION));
      return;
    }
    if (t >= START_COVER_AT) {
      s.fired = true;
      setFlash(1);
      s.group.visible = false;
      setCinematic(false);
      if (typeof s.callbacks.onCover === 'function') s.callbacks.onCover();
      return;
    }

    camera.position.copy(s.cameraStart.position);
    camera.quaternion.copy(s.cameraStart.rotation);
    var open = clamp01(t / 0.33);
    var charge = ramp(t, 0.19, START_FIRE_AT);
    var progress = clamp01((t - START_FIRE_AT) / (START_COVER_AT - START_FIRE_AT));
    var shortHalf = START_SEAL_DEPTH * Math.tan(camera.fov * Math.PI / 360) / camera.zoom * Math.min(1, camera.aspect);
    var glyphRadius = shortHalf * (0.62 + 0.04 * charge) * easeOutBack(open, 0.8);
    s.seal.scale.setScalar(Math.max(0.001, glyphRadius));
    s.seal.rotation.z = 0.62 * t;
    s.glyph.material.opacity = ramp(t, 0.02, 0.21) * (1 - 0.68 * progress);
    s.innerSeal.rotation.z = -1.26 * t;
    s.innerSeal.scale.setScalar(0.91 + 0.09 * ramp(t, 0.08, 0.32));
    s.innerGlyph.material.opacity = ramp(t, 0.08, 0.29) * (1 - 0.61 * progress) * (0.82 + 0.18 * charge);

    var travel = progress * progress;
    var headZ = -START_SEAL_DEPTH + (START_SEAL_DEPTH - camera.near * 1.5) * travel + 0.035;
    s.beams.visible = progress > 0;
    s.beams.position.z = (headZ - START_SEAL_DEPTH) * 0.5;
    s.beams.children.forEach(function (beam, index) {
      var intensity = 0.28 + index * 0.25;
      var radius = (0.38 + 0.76 * progress) * Math.min(1, Math.sqrt(camera.aspect));
      beam.scale.set(radius, Math.max(0.001, headZ + START_SEAL_DEPTH), radius);
      beam.material.opacity = intensity * ramp(progress, 0, 0.19);
    });

    s.flare.position.z = headZ;
    s.flare.scale.setScalar(0.12 + charge * (0.67 + 0.09 * Math.sin(t * 23)) + progress * 0.77);
    s.flare.material.opacity = ramp(t, 0.15, 0.4);
    s.flare.material.rotation = t * -0.52;
    setFlash(ramp(t, START_FIRE_AT + 0.19, START_COVER_AT));
  }


  // ---------- 致勝落子：多層同時展開魔法陣 → 天空落下攻擊魔法 → 大範圍動漫煙霧 → 最後落子 ----------
  function createSealCanvas(size, drawFn) {
    var outSize = size === 768 ? 512 : size;
    var c = document.createElement('canvas');
    c.width = c.height = outSize;
    var g = c.getContext('2d');
    g.translate(outSize / 2, outSize / 2);
    if (outSize !== size) g.scale(outSize / size, outSize / size);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    drawFn(g, size / 2);
    return toTexture(c);
  }

  function strokeSealPaths(g, accentFn) {
    g.strokeStyle = 'rgba(10, 29, 66, 0.84)';
    g.lineWidth = 12;
    g.stroke();
    g.strokeStyle = 'rgba(86, 196, 255, 0.34)';
    g.lineWidth = 14;
    g.stroke();
    g.strokeStyle = '#6ad4ff';
    g.lineWidth = 6.2;
    g.stroke();
    g.strokeStyle = '#f2fdff';
    g.lineWidth = 2.8;
    g.stroke();

    if (accentFn) {
      g.beginPath();
      accentFn();
      g.strokeStyle = 'rgba(32, 22, 6, 0.65)';
      g.lineWidth = 6.5;
      g.stroke();
      g.strokeStyle = 'rgba(255, 217, 120, 0.36)';
      g.lineWidth = 8.5;
      g.stroke();
      g.strokeStyle = '#ffe596';
      g.lineWidth = 2.8;
      g.stroke();
    }
  }

  function sealArc(g, r, start, end) {
    g.moveTo(r * Math.cos(start), r * Math.sin(start));
    g.arc(0, 0, r, start, end);
  }

  function sealPolygon(g, sides, r, angle) {
    var full = Math.PI * 2;
    g.moveTo(r * Math.cos(angle), r * Math.sin(angle));
    for (var i = 1; i < sides; i++) {
      var a = angle + (full * i) / sides;
      g.lineTo(r * Math.cos(a), r * Math.sin(a));
    }
    g.closePath();
  }

  function sealStar(g, points, outerR, innerR, angle) {
    var total = points * 2;
    for (var i = 0; i <= total; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var a = angle + (Math.PI * 2 * i) / total;
      var x = Math.cos(a) * r;
      var y = Math.sin(a) * r;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.closePath();
  }

  function drawRuneRing(g, count, radius) {
    var glyphs = [
      [[-7, -12], [7, -12], [-4, 0], [8, 12], [-7, 12]],
      [[-8, 11], [0, -12], [8, 11], [0, 4], [-8, 11]],
      [[-6, -11], [-6, 11], [7, 5], [1, -6], [7, -11]],
      [[-8, -9], [7, 2], [-7, 11], [-7, -9], [7, -9]],
      [[-7, -11], [7, -11], [7, 4], [-3, 4], [7, 12]],
      [[-7, -11], [0, 11], [7, -11], [-7, -2], [7, -2]]
    ];
    for (var i = 0; i < count; i++) {
      g.save();
      g.rotate((Math.PI * 2 * i) / count);
      g.translate(radius, 0);
      g.rotate(Math.PI / 2);
      var glyph = glyphs[(i + Math.floor(i / 5)) % glyphs.length];
      g.moveTo(glyph[0][0], glyph[0][1]);
      for (var s = 1; s < glyph.length; s++) {
        g.lineTo(glyph[s][0], glyph[s][1]);
      }
      g.restore();
    }
  }

  function drawOuterGrandSealTexture() {
    return createSealCanvas(768, function (g) {
      var full = Math.PI * 2;
      var wash = g.createRadialGradient(0, 0, 50, 0, 0, 360);
      wash.addColorStop(0, 'rgba(110, 215, 255, 0.16)');
      wash.addColorStop(0.75, 'rgba(65, 165, 255, 0.08)');
      wash.addColorStop(1, 'rgba(65, 165, 255, 0)');
      g.fillStyle = wash;
      g.beginPath();
      g.arc(0, 0, 365, 0, full);
      g.fill();

      g.beginPath();
      [350, 336, 286, 274, 154, 140].forEach(function (r) { sealArc(g, r, 0, full); });
      sealPolygon(g, 6, 246, 0);
      sealPolygon(g, 6, 246, Math.PI / 6);
      sealPolygon(g, 3, 214, -Math.PI / 2);
      sealPolygon(g, 3, 214, Math.PI / 2);
      drawRuneRing(g, 36, 311);
      for (var i = 0; i < 72; i++) {
        var a = (full * i) / 72;
        var rIn = i % 6 === 0 ? 328 : 336;
        g.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
        g.lineTo(Math.cos(a) * 350, Math.sin(a) * 350);
      }
      for (var b = 0; b < 6; b++) {
        var sec = (full * b) / 6;
        sealArc(g, 368, sec - 0.36, sec + 0.36);
        g.save();
        g.rotate(sec);
        g.translate(246, 0);
        sealArc(g, 20, 0, full);
        g.restore();
      }
      strokeSealPaths(g, function () {
        for (var d = 0; d < 12; d++) {
          g.save();
          g.rotate((full * d) / 12);
          g.translate(260, 0);
          sealPolygon(g, 4, d % 2 ? 9 : 14, 0);
          g.restore();
        }
        sealArc(g, 192, 0, full);
      });
    });
  }

  function drawMidGeometricSealTexture() {
    return createSealCanvas(768, function (g) {
      var full = Math.PI * 2;
      g.beginPath();
      [330, 316, 232, 218, 122, 108].forEach(function (r) { sealArc(g, r, 0, full); });
      sealPolygon(g, 4, 294, 0);
      sealPolygon(g, 4, 294, Math.PI / 4);
      sealPolygon(g, 8, 218, Math.PI / 8);

      for (var ray = 0; ray < 8; ray++) {
        var a = (full * ray) / 8;
        sealArc(g, 356, a - 0.25, a + 0.25);
        g.save();
        g.rotate(a);
        g.moveTo(122, 0);
        g.lineTo(294, 0);
        g.translate(268, 0);
        sealArc(g, 24, 0, full);
        g.restore();
      }
      strokeSealPaths(g, function () {
        for (var c = 0; c < 4; c++) {
          g.save();
          g.rotate((full * c) / 4);
          sealArc(g, 168, -0.58, 0.58);
          g.translate(268, 0);
          sealPolygon(g, 4, 11, 0);
          g.restore();
        }
      });
    });
  }

  function drawInnerFocusingSealTexture() {
    return createSealCanvas(768, function (g) {
      var full = Math.PI * 2;
      var coreGlow = g.createRadialGradient(0, 0, 8, 0, 0, 180);
      coreGlow.addColorStop(0, 'rgba(215, 250, 255, 0.34)');
      coreGlow.addColorStop(1, 'rgba(90, 200, 255, 0)');
      g.fillStyle = coreGlow;
      g.beginPath();
      g.arc(0, 0, 180, 0, full);
      g.fill();

      g.beginPath();
      [340, 326, 272, 258, 180, 166, 94, 78].forEach(function (r) { sealArc(g, r, 0, full); });
      sealPolygon(g, 3, 166, -Math.PI / 2);
      sealPolygon(g, 3, 166, Math.PI / 2);
      for (var i = 0; i < 16; i++) {
        var a = (full * i) / 16;
        sealArc(g, 300, a - 0.11, a + 0.11);
        if (i % 2 === 0) {
          g.moveTo(Math.cos(a) * 258, Math.sin(a) * 258);
          g.lineTo(Math.cos(a) * 102, Math.sin(a) * 102);
        }
      }
      strokeSealPaths(g, function () {
        sealPolygon(g, 4, 54, 0);
        sealPolygon(g, 4, 54, Math.PI / 4);
        for (var k = 0; k < 12; k++) {
          var ka = (full * k) / 12;
          g.moveTo(Math.cos(ka) * 246, Math.sin(ka) * 246);
          g.lineTo(Math.cos(ka) * 202, Math.sin(ka) * 202);
        }
      });
    });
  }

  function drawSkyCatalystSealTexture() {
    return createSealCanvas(768, function (g) {
      var full = Math.PI * 2;
      var aura = g.createRadialGradient(0, 0, 20, 0, 0, 340);
      aura.addColorStop(0, 'rgba(235, 253, 255, 0.36)');
      aura.addColorStop(0.5, 'rgba(85, 200, 255, 0.16)');
      aura.addColorStop(1, 'rgba(50, 140, 255, 0)');
      g.fillStyle = aura;
      g.beginPath();
      g.arc(0, 0, 345, 0, full);
      g.fill();

      g.beginPath();
      [338, 318, 256, 152, 134, 68].forEach(function (r) { sealArc(g, r, 0, full); });
      sealStar(g, 8, 286, 152, 0);
      sealPolygon(g, 8, 212, Math.PI / 8);
      drawRuneRing(g, 24, 288);
      for (var p = 0; p < 12; p++) {
        var sa = (full * p) / 12;
        sealArc(g, 362, sa - 0.19, sa + 0.19);
        g.moveTo(Math.cos(sa) * 338, Math.sin(sa) * 338);
        g.lineTo(Math.cos(sa) * 366, Math.sin(sa) * 366);
      }
      strokeSealPaths(g, function () {
        for (var c = 0; c < 4; c++) {
          var ca = (full * c) / 4;
          g.moveTo(Math.cos(ca) * 76, Math.sin(ca) * 76);
          g.lineTo(Math.cos(ca) * 248, Math.sin(ca) * 248);
        }
        sealArc(g, 190, 0, full);
      });
    });
  }

  function drawVerticalRuneTexture() {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var g = c.getContext('2d');
    g.lineCap = 'round';
    g.lineJoin = 'round';

    for (var col = 0; col < 16; col++) {
      var x = (col + 0.5) * (512 / 16);
      var grad = g.createLinearGradient(x, 0, x, 256);
      grad.addColorStop(0, 'rgba(95, 205, 255, 0)');
      grad.addColorStop(0.22, col % 2 ? 'rgba(130, 225, 255, 0.55)' : 'rgba(255, 232, 145, 0.42)');
      grad.addColorStop(0.5, 'rgba(225, 250, 255, 0.78)');
      grad.addColorStop(0.78, col % 2 ? 'rgba(130, 225, 255, 0.55)' : 'rgba(255, 232, 145, 0.42)');
      grad.addColorStop(1, 'rgba(95, 205, 255, 0)');
      g.strokeStyle = grad;
      g.lineWidth = col % 2 ? 2.2 : 3.2;
      g.beginPath();
      g.moveTo(x, 12);
      g.lineTo(x, 244);
      g.stroke();

      // 垂直符文節點
      for (var row = 0; row < 4; row++) {
        var y = 44 + row * 54 + (col % 2) * 14;
        g.strokeStyle = 'rgba(235, 253, 255, 0.85)';
        g.lineWidth = 2.2;
        g.beginPath();
        if ((col + row) % 3 === 0) {
          g.moveTo(x, y - 9);
          g.lineTo(x + 7, y);
          g.lineTo(x, y + 9);
          g.lineTo(x - 7, y);
          g.closePath();
        } else {
          g.moveTo(x - 6, y - 7);
          g.lineTo(x + 6, y - 2);
          g.lineTo(x - 5, y + 7);
        }
        g.stroke();
      }
    }

    var tex = toTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }

  function drawWinningSparkTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var g = c.getContext('2d');
    var halo = g.createRadialGradient(32, 32, 1, 32, 32, 31);
    halo.addColorStop(0, '#ffffff');
    halo.addColorStop(0.28, 'rgba(156, 232, 255, 0.85)');
    halo.addColorStop(1, 'rgba(93, 185, 255, 0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, 64, 64);

    g.translate(32, 32);
    g.beginPath();
    for (var i = 0; i < 8; i++) {
      var angle = (i * Math.PI) / 4;
      var length = i % 2 ? 4 : 23;
      g.lineTo(length * Math.cos(angle), length * Math.sin(angle));
    }
    g.closePath();
    g.fillStyle = '#f2fdff';
    g.fill();
    return toTexture(c);
  }

  function drawStarFlareTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 192;
    var g = c.getContext('2d');
    var cx = 96;
    var halo = g.createRadialGradient(cx, cx, 4, cx, cx, 92);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    halo.addColorStop(0.22, 'rgba(148, 234, 255, 0.78)');
    halo.addColorStop(0.6, 'rgba(65, 165, 255, 0.22)');
    halo.addColorStop(1, 'rgba(65, 165, 255, 0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, 192, 192);

    g.translate(cx, cx);
    g.beginPath();
    for (var i = 0; i < 16; i++) {
      var a = (i * Math.PI) / 8;
      var r = i % 4 === 0 ? 88 : (i % 2 === 0 ? 44 : 10);
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fillStyle = '#ffffff';
    g.fill();
    return toTexture(c);
  }

  // 動漫風 Cel-Shading 煙霧貼圖：銳利墨線輪廓 + 雙階賽璐珞明暗 + 手繪雲褶
  function drawAnimeSmokeTexture(variant) {
    var size = 256;
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');

    var inner = document.createElement('canvas');
    inner.width = inner.height = size;
    var ig = inner.getContext('2d');

    var layouts = [
      [
        [128, 128, 62], [82, 134, 42], [174, 132, 42], [96, 86, 40],
        [158, 88, 38], [100, 168, 38], [158, 166, 36], [128, 72, 34]
      ],
      [
        [128, 132, 60], [74, 118, 40], [180, 120, 44], [104, 78, 42],
        [156, 82, 36], [84, 164, 34], [156, 170, 38], [128, 174, 34]
      ],
      [
        [126, 126, 60], [82, 146, 42], [176, 142, 40], [88, 92, 38],
        [154, 78, 42], [182, 102, 32], [122, 172, 38], [124, 72, 34]
      ]
    ];
    var palettes = [
      { outline: '#25344d', shadow: '#6f92b8', mid: '#cdeaff', light: '#f6fcff', crease: '#3a5578' },
      { outline: '#2d3748', shadow: '#8a97ab', mid: '#e2e9f2', light: '#ffffff', crease: '#495870' },
      { outline: '#353949', shadow: '#9c9fa9', mid: '#edeae4', light: '#fffdf8', crease: '#585c6b' }
    ];
    var lobes = layouts[variant % layouts.length];
    var pal = palettes[variant % palettes.length];

    function paintLobes(ctx, ox, oy, expand, scale, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (var i = 0; i < lobes.length; i++) {
        var x = lobes[i][0] + ox;
        var y = lobes[i][1] + oy;
        var r = lobes[i][2] * scale + expand;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // 1. 內部賽璐珞三階明暗（利用 source-atop 嚴格裁切在雲朵內緣）
    paintLobes(ig, 0, 0, 0, 1.0, pal.shadow);
    ig.globalCompositeOperation = 'source-atop';
    paintLobes(ig, -10, -14, 0, 0.98, pal.mid);
    paintLobes(ig, -20, -26, 0, 0.85, pal.light);

    // 動漫雲瓣內折線
    ig.strokeStyle = pal.crease;
    ig.lineWidth = 3.2;
    ig.lineCap = 'round';
    ig.beginPath();
    ig.arc(106, 126, 28, 0.45, 2.25);
    ig.moveTo(176, 146);
    ig.arc(154, 146, 22, 0.15, 1.95);
    ig.stroke();

    // 2. 先畫較粗的深色墨線外輪廓，再疊上賽璐珞雲朵本體
    paintLobes(g, 0, 0, 6.2, 1.0, pal.outline);
    g.drawImage(inner, 0, 0);

    return toTexture(c);
  }

  function drawBlastStreakTexture() {
    var c = document.createElement('canvas');
    c.width = 128;
    c.height = 32;
    var g = c.getContext('2d');
    g.beginPath();
    g.moveTo(124, 16);
    g.quadraticCurveTo(56, 3, 4, 16);
    g.quadraticCurveTo(56, 29, 124, 16);
    g.closePath();
    var grad = g.createLinearGradient(4, 0, 124, 0);
    grad.addColorStop(0, 'rgba(140, 226, 255, 0)');
    grad.addColorStop(0.45, 'rgba(170, 238, 255, 0.85)');
    grad.addColorStop(0.85, '#ffffff');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
    g.fillStyle = grad;
    g.fill();
    return toTexture(c);
  }

  function ensureWinningTextures() {
    if (sealTextures) return;
    sealTextures = {
      outerGrand: drawOuterGrandSealTexture(),
      midGeometric: drawMidGeometricSealTexture(),
      innerFocusing: drawInnerFocusingSealTexture(),
      skyCatalyst: drawSkyCatalystSealTexture(),
      verticalRune: drawVerticalRuneTexture(),
      sparks: drawWinningSparkTexture(),
      starFlare: drawStarFlareTexture(),
      smoke: [
        drawAnimeSmokeTexture(0),
        drawAnimeSmokeTexture(1),
        drawAnimeSmokeTexture(2)
      ],
      streak: drawBlastStreakTexture()
    };
  }

  function createWinningBeam(radius, color, topScale) {
    var bottomR = radius * (typeof topScale === 'number' ? topScale : 1);
    var beam = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, bottomR, 1, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    beam.renderOrder = 4;
    return beam;
  }

  function createFlatRing(innerR, outerR, color, renderOrder) {
    var geo = new THREE.RingGeometry(innerR, outerR, 72);
    geo.rotateX(-Math.PI / 2);
    var mesh = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    mesh.renderOrder = renderOrder || 2;
    return mesh;
  }

  function createWinningSparks(texture) {
    var positions = new THREE.BufferAttribute(new Float32Array(60 * 3), 3);
    positions.setUsage(THREE.DynamicDrawUsage);
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', positions);
    var sparks = new THREE.Points(geometry, new THREE.PointsMaterial({
      map: texture,
      size: 0.25,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
      toneMapped: false
    }));
    sparks.frustumCulled = false;
    sparks.renderOrder = 5;
    return sparks;
  }

  function createAnimeSmoke() {
    var group = new THREE.Group();
    group.name = 'WinningImpactSmoke';
    group.visible = false;

    // 42 團賽璐珞煙霧：優化繪製批次與 Overdraw，同時保持廣域包覆感
    // 外圈廣域地滾氣浪 (20) + 中層翻騰煙牆 (12) + 中央高聳煙柱 (10)
    for (var i = 0; i < 42; i++) {
      var tier = i < 20 ? 'outer' : (i < 32 ? 'mid' : 'plume');
      var texIdx = tier === 'plume' ? (i % 2) : (i % 3);
      var puff = createSprite(sealTextures.smoke[texIdx]);
      puff.renderOrder = 6;
      puff.material.opacity = 0;

      var angle = i * 2.39996 + (tier === 'mid' ? 0.55 : tier === 'plume' ? 1.15 : 0);
      var maxR, baseRise, size, delay, burstK;
      if (tier === 'outer') {
        maxR = 6.8 + (i % 5) * 0.96;
        baseRise = 0.36 + (i % 5) * 0.24;
        size = 2.65 + (i % 4) * 0.42;
        delay = (i % 5) * 0.022;
        burstK = 3.3;
      } else if (tier === 'mid') {
        maxR = 3.6 + (i % 4) * 0.78;
        baseRise = 0.78 + (i % 4) * 0.34;
        size = 2.55 + (i % 4) * 0.38;
        delay = 0.025 + (i % 4) * 0.024;
        burstK = 3.0;
      } else {
        maxR = 1.55 + (i % 4) * 0.72;
        baseRise = 3.9 + (i % 5) * 0.70;
        size = 2.35 + (i % 4) * 0.36;
        delay = 0.035 + (i % 5) * 0.026;
        burstK = 2.6;
      }

      puff.userData = {
        tier: tier,
        angle: angle,
        maxR: maxR,
        baseRise: baseRise,
        size: size,
        delay: delay,
        fadeDelay: (i % 6) * 0.11,
        burstK: burstK,
        spin: (i % 2 ? -1 : 1) * (0.28 + (i % 5) * 0.09)
      };
      group.add(puff);
    }
    return group;
  }

  function createBlastStreaks() {
    var group = new THREE.Group();
    group.name = 'WinningBlastStreaks';
    group.visible = false;

    for (var i = 0; i < 16; i++) {
      var len = 2.7 + (i % 4) * 0.55;
      var geo = new THREE.PlaneGeometry(len, 0.52 + (i % 3) * 0.16);
      geo.rotateX(-Math.PI / 2);
      var mat = new THREE.MeshBasicMaterial({
        map: sealTextures.streak,
        color: i % 3 === 0 ? 0xe6fbff : 0x8be4ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = 5;
      var angle = (Math.PI * 2 * i) / 16 + (i % 2) * 0.08;
      mesh.rotation.y = -angle;
      mesh.userData = {
        angle: angle,
        maxR: 8.8 + (i % 4) * 0.95,
        height: 0.12 + (i % 5) * 0.16,
        delay: (i % 3) * 0.018
      };
      group.add(mesh);
    }
    return group;
  }

  function playWinningMove(options) {
    var effects = getWinningEffects();
    var s = Object.assign(startSequence('winning_move', options, effects.group), effects);
    s.target = options.target.clone();
    s.caster = options.caster.clone();
    s.origin = options.origin.clone();
    s.forward = s.target.clone().sub(s.caster);
    s.forward.y = 0;
    if (s.forward.lengthSq() < 0.01) s.forward.set(0, 0, 1);
    s.forward.normalize();
    s.focus = s.caster.clone().lerp(s.target, 0.56);
    s.side = new THREE.Vector3(-s.forward.z, 0, s.forward.x);
    if (s.focus.dot(s.side) > 0) s.side.negate();
    s.sealTiltAxis = new THREE.Vector3().crossVectors(UP, s.side);
    s.cameraStart = { position: camera.position.clone(), rotation: camera.quaternion.clone() };

    s.piece = options.piece || null;
    s.pieceStart = s.piece ? {
      position: s.piece.position.clone(),
      rotation: s.piece.quaternion.clone(),
      scale: s.piece.scale.clone(),
      emissive: s.piece.material && s.piece.material.emissive ? s.piece.material.emissive.clone() : null,
      emissiveIntensity: s.piece.material ? s.piece.material.emissiveIntensity : 0
    } : null;
    s.motion = s.piece ? s.pieceStart.position.clone() : s.origin.clone();
    s.zenith = s.target.clone();
    s.zenith.y += WIN_PIECE_ZENITH;
    s.hoverRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.24, 0.18, -0.18));
    s.flat = new THREE.Quaternion();
    s.hoverScale = new THREE.Vector3(0.94, 0.94, 0.94);
    s.restScale = new THREE.Vector3(1, 1, 1);
    s.aim = new THREE.Vector3();
    s.beamDirection = new THREE.Vector3();
    s.staffFacing = new THREE.Quaternion().setFromUnitVectors(UP, s.forward);

    s.worldLights = [];
    scene.traverse(function (obj) {
      if (obj.isHemisphereLight || obj.isDirectionalLight || obj.isAmbientLight) {
        s.worldLights.push({ light: obj, intensity: obj.intensity });
      }
    });
    if (scene.background && scene.background.isColor && scene.fog) {
      s.sky = { background: scene.background.clone(), fog: scene.fog.color.clone() };
      s.coolSky = new THREE.Color(0x23446a);
      s.coolFog = new THREE.Color(0x4d7396);
    }
    if (flashEl) {
      flashEl.style.background = 'radial-gradient(circle at 50% 52%, #ffffff 0%, #cef5ff 52%, #59c0ff 100%)';
    }

    positionWinningEffects(s);
    if (HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(true);
    if (HW06.Audio && HW06.Audio.playWinningSpell) HW06.Audio.playWinningSpell('charge');
    updateWinningMove(s);
  }

  function positionWinningEffects(s) {
    s.arrayGroup.position.copy(s.target);
    s.deployShock.position.copy(s.target).y += 0.15;
    s.staffSeal.position.copy(s.origin).addScaledVector(s.forward, 0.24);
    s.staffSpark.position.copy(s.origin);
    s.skyCore.position.copy(s.target).y += WIN_STRIKE_HEIGHT;
    s.skyFlare.position.copy(s.skyCore.position);
    s.chargeRings.forEach(function (ring) {
      ring.position.copy(s.skyCore.position);
    });
    s.impactDome.position.copy(s.target).y -= 0.14;
    s.shockwaveA.position.copy(s.target).y -= 0.08;
    s.shockwaveB.position.copy(s.target).y -= 0.06;
    s.impactSmoke.position.copy(s.target).y -= 0.14;
    s.blastStreaks.position.copy(s.target).y -= 0.04;
    s.landRipple.position.copy(s.target).y -= 0.04;
    s.staffLight.position.copy(s.origin);
  }

  function getWinningEffects() {
    if (!winningEffects) winningEffects = createWinningEffects();
    return winningEffects;
  }

  function createWinningEffects() {
    ensureWinningTextures();
    var s = { group: new THREE.Group() };
    s.group.name = 'HW06_WinningMove';

    // 1. 多層魔法陣群組（同時一次展開）
    s.arrayGroup = new THREE.Group();
    s.arrayGroup.name = 'WinningMultiLayerArray';
    s.layers = [];
    WIN_ARRAY_LAYERS.forEach(function (cfg, idx) {
      var mesh = createCircleMesh(cfg.radius, sealTextures[cfg.tex], idx === 0 ? 2 : 3);
      mesh.position.y = cfg.height;
      s.arrayGroup.add(mesh);
      s.layers.push({ mesh: mesh, cfg: cfg, idx: idx });
    });

    // 第 3 層外圍的 6 個衛星小魔法陣
    s.orbitalGroup = new THREE.Group();
    s.orbitalGroup.position.y = 4.90;
    s.orbitals = [];
    for (var ob = 0; ob < 6; ob++) {
      var oa = (Math.PI * 2 * ob) / 6;
      var subSeal = createCircleMesh(0.84, sealTextures.innerFocusing, 3);
      subSeal.position.set(Math.cos(oa) * 4.7, 0, Math.sin(oa) * 4.7);
      subSeal.userData = {
        angle: oa,
        tiltAxis: new THREE.Vector3(-Math.sin(oa), 0, Math.cos(oa))
      };
      s.orbitalGroup.add(subSeal);
      s.orbitals.push(subSeal);
    }
    s.arrayGroup.add(s.orbitalGroup);

    // 連接上下層的垂直旋轉符文光幕
    function makeCurtain(radius, height, opacity) {
      var mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius * 1.08, height, 40, 1, true),
        new THREE.MeshBasicMaterial({
          map: sealTextures.verticalRune,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          fog: false,
          toneMapped: false
        })
      );
      mesh.position.y = height * 0.5;
      mesh.renderOrder = 3;
      mesh.userData = { baseOpacity: opacity };
      return mesh;
    }
    s.outerCurtain = makeCurtain(3.7, 8.5, 0.56);
    s.innerCurtain = makeCurtain(2.15, 8.6, 0.42);
    s.arrayGroup.add(s.outerCurtain, s.innerCurtain);

    // 展開瞬間衝擊光環
    s.deployShock = createFlatRing(0.84, 1.0, 0xb8f3ff, 2);

    // 2. 法杖前端共振陣與牽引光束
    s.staffSeal = createCircleMesh(1.05, sealTextures.innerFocusing, 3);
    s.staffSpark = createSprite(sealTextures.starFlare);
    s.staffSpark.renderOrder = 6;
    s.beam = createWinningBeam(0.03, 0xe8ffff);
    s.beamGlow = createWinningBeam(0.11, 0x62c4ff);

    // 3. 天空蓄力核心與攻擊魔法（矛尖 + 多層光柱 + 螺旋流光）
    s.skyCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 20, 14),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false
      })
    );
    s.skyCore.renderOrder = 5;

    s.skyFlare = createSprite(sealTextures.starFlare);
    s.skyFlare.renderOrder = 5;

    s.chargeRings = [
      createFlatRing(0.91, 1.0, 0x9ae8ff, 3),
      createFlatRing(0.93, 1.0, 0xffffff, 3)
    ];
    s.attackLance = new THREE.Group();
    s.attackLance.name = 'WinningAttackLance';
    var coreCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 2.5, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    coreCone.rotation.x = Math.PI; // 尖端朝下
    coreCone.position.y = 1.25;
    var sheathCone = new THREE.Mesh(
      new THREE.ConeGeometry(1.18, 3.3, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x6cd8ff,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    sheathCone.rotation.x = Math.PI;
    sheathCone.position.y = 1.65;
    s.attackLance.add(sheathCone, coreCone);
    s.attackLance.renderOrder = 5;

    s.strike = new THREE.Group();
    s.strike.name = 'WinningDownstrike';
    WIN_STRIKE_LAYERS.forEach(function (layer) {
      s.strike.add(createWinningBeam(layer.radius, layer.color));
    });
    s.strikeHelix = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.25, 1, 24, 1, true),
      new THREE.MeshBasicMaterial({
        map: sealTextures.verticalRune,
        color: 0xbff5ff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    s.strikeHelix.renderOrder = 4;
    s.strike.add(s.strikeHelix);

    // 4. 著彈能量穹頂、雙重廣域震波與動漫煙霧
    s.impactDome = new THREE.Mesh(
      new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshBasicMaterial({
        color: 0x9cecff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      })
    );
    s.impactDome.renderOrder = 6;

    s.shockwaveA = createFlatRing(0.84, 1.0, 0xe8fdff, 2);
    s.shockwaveB = createFlatRing(0.90, 1.0, 0x62cbff, 2);

    s.impactSmoke = createAnimeSmoke();
    s.blastStreaks = createBlastStreaks();

    // 5. 落子波紋
    s.landRipple = createFlatRing(0.91, 1.0, 0xffe894, 2);

    s.sparks = createWinningSparks(sealTextures.sparks);
    s.staffLight = new THREE.PointLight(0x81c8ff, 0, 4.2);
    s.targetLight = new THREE.PointLight(0x70cbff, 0, 11.5);

    s.group.add(
      s.arrayGroup, s.deployShock, s.staffSeal, s.staffSpark, s.beam, s.beamGlow,
      s.skyCore, s.skyFlare, s.chargeRings[0], s.chargeRings[1], s.attackLance, s.strike,
      s.impactDome, s.shockwaveA, s.shockwaveB, s.impactSmoke, s.blastStreaks,
      s.landRipple, s.sparks, s.staffLight, s.targetLight
    );

    return s;
  }

  function updateWinningPiece(s) {
    var t = s.t;
    var ascend = ramp(t, 0.06, 0.72);
    var dropU = clamp01((t - WIN_DROP_AT) / (WIN_LAND_AT - WIN_DROP_AT));
    var dropCurve = Math.pow(dropU, 1.65);

    if (t < WIN_DROP_AT) {
      var initial = s.pieceStart ? s.pieceStart.position : s.origin;
      s.motion.lerpVectors(initial, s.zenith, ascend);
      s.motion.y += Math.sin(t * 7.5) * 0.13 * ascend;
    } else if (t >= WIN_LAND_AT) {
      s.motion.copy(s.target);
    } else {
      // 產生攻擊魔法時同步俯衝落子，並在煙霧爆發前完成著地
      s.motion.lerpVectors(s.zenith, s.target, dropCurve);
    }

    if (!s.piece || s.fired) return;
    s.piece.position.copy(s.motion);
    if (t < WIN_DROP_AT) {
      s.piece.quaternion.copy(s.pieceStart.rotation).slerp(s.hoverRotation, ascend);
      s.piece.rotateY(t * 0.65 * ascend);
      s.piece.scale.lerpVectors(s.pieceStart.scale, s.hoverScale, ascend);
    } else if (t >= WIN_LAND_AT) {
      s.piece.quaternion.copy(s.flat);
      s.piece.scale.copy(s.restScale);
    } else {
      s.piece.quaternion.copy(s.hoverRotation).slerp(s.flat, smoothDropAlign(dropU));
      s.piece.scale.lerpVectors(s.hoverScale, s.restScale, dropCurve);
    }
    if (s.pieceStart.emissive) {
      var glow = ascend * (1 - ramp(t, WIN_LAND_AT - 0.10, WIN_LAND_AT));
      s.piece.material.emissive.setHex(t >= WIN_DROP_AT ? 0xffdf7d : 0x6ed4ff);
      s.piece.material.emissiveIntensity = 0.42 * glow;
    }
  }

  function smoothDropAlign(u) {
    var k = clamp01(u * 1.15);
    return k * k * (3 - 2 * k);
  }

  function updateMagicArray(s, sealSize, lanceY) {
    var t = s.t;
    var i;
    // 所有層同時一次展開（0.05s ~ 0.42s）
    var deployRaw = clamp01((t - WIN_DEPLOY_START) / (WIN_DEPLOY_END - WIN_DEPLOY_START));
    var deployScale = deployRaw <= 0 ? 0.001 : Math.max(0.001, easeOutBack(deployRaw, 1.32));
    var deployOpacity = ramp(t, WIN_DEPLOY_START, WIN_DEPLOY_START + 0.14);
    var chargeBoost = 1 + 1.25 * ramp(t, 0.55, WIN_STRIKE_AT);
    var aerialFade = 1 - ramp(t, WIN_IMPACT_AT + 0.45, WIN_IMPACT_AT + 1.25);
    var groundFade = 1 - ramp(t, WIN_IMPACT_AT + 0.70, WIN_IMPACT_AT + 1.55);
    var piercing = t >= WIN_STRIKE_AT && t <= WIN_IMPACT_AT + 0.32;

    for (i = 0; i < s.layers.length; i++) {
      var entry = s.layers[i];
      var cfg = entry.cfg;
      var mesh = entry.mesh;
      var fade = entry.idx === 0 ? groundFade : aerialFade;
      var pulse = piercing ? (1 - ramp(Math.abs(lanceY - cfg.height), 0.15, 1.45)) : 0;
      mesh.visible = deployRaw > 0 && fade > 0;
      if (!mesh.visible) continue;
      mesh.rotation.set(0, cfg.spin * t * chargeBoost, 0);
      if (cfg.tilt !== 0) mesh.rotateOnWorldAxis(s.sealTiltAxis, cfg.tilt);
      mesh.scale.setScalar(sealSize * deployScale * (1 + 0.11 * pulse));
      mesh.material.opacity = Math.min(1, cfg.opacity * deployOpacity * fade * (0.85 + 0.25 * pulse));
    }

    // 衛星小魔法陣同步展開並圍繞第 3 層公轉
    s.orbitalGroup.visible = deployRaw > 0 && aerialFade > 0;
    if (s.orbitalGroup.visible) {
      s.orbitalGroup.rotation.y = t * 0.85 * chargeBoost;
      s.orbitalGroup.scale.setScalar(sealSize * deployScale);
      for (i = 0; i < s.orbitals.length; i++) {
        var sub = s.orbitals[i];
        sub.rotation.set(0, -t * 2.4 * (i % 2 ? 1 : -1), 0);
        sub.rotateOnAxis(sub.userData.tiltAxis, 0.42);
        sub.material.opacity = 0.88 * deployOpacity * aerialFade;
      }
    }

    // 垂直符文光幕同步展開
    var curtainShow = deployRaw > 0 && aerialFade > 0;
    var curtainYScale = Math.max(0.01, ramp(deployRaw, 0, 0.85));
    var curtainOpacity = deployOpacity * aerialFade;
    s.outerCurtain.visible = curtainShow;
    s.innerCurtain.visible = curtainShow;
    if (curtainShow) {
      s.outerCurtain.rotation.y = t * 0.55 * chargeBoost;
      s.outerCurtain.scale.set(sealSize * deployScale, curtainYScale, sealSize * deployScale);
      s.outerCurtain.material.opacity = s.outerCurtain.userData.baseOpacity * curtainOpacity;
      s.innerCurtain.rotation.y = t * -0.9 * chargeBoost;
      s.innerCurtain.scale.set(sealSize * deployScale, curtainYScale, sealSize * deployScale);
      s.innerCurtain.material.opacity = s.innerCurtain.userData.baseOpacity * curtainOpacity;
    }

    // 展開瞬間擴散光環
    var shockU = clamp01((t - WIN_DEPLOY_START) / 0.52);
    s.deployShock.visible = shockU > 0 && shockU < 1;
    if (s.deployShock.visible) {
      s.deployShock.scale.setScalar(0.5 + 8.0 * ramp(shockU, 0, 1));
      s.deployShock.material.opacity = 0.82 * (1 - shockU);
    }
  }

  function updateSkyAttack(s) {
    var t = s.t;
    // 天空蓄力核心 (0.42s ~ 1.55s)
    var chargeIn = ramp(t, WIN_DEPLOY_END, WIN_STRIKE_AT);
    var chargeHold = 1 - ramp(t, WIN_IMPACT_AT + 0.18, WIN_IMPACT_AT + 0.58);
    var corePower = chargeIn * chargeHold;
    s.skyCore.visible = corePower > 0;
    s.skyFlare.visible = corePower > 0;
    if (corePower > 0) {
      var pulse = 1 + 0.14 * Math.sin(t * 28);
      s.skyCore.scale.setScalar((0.25 + 1.05 * chargeIn) * pulse);
      s.skyCore.material.opacity = 0.92 * corePower;
      s.skyFlare.scale.setScalar((0.8 + 4.4 * chargeIn) * pulse);
      s.skyFlare.material.opacity = corePower;
      s.skyFlare.material.rotation = t * 1.4;
    }

    for (var ri = 0; ri < s.chargeRings.length; ri++) {
      var ring = s.chargeRings[ri];
      var phase = clamp01((t - (0.65 + ri * 0.25)) / (WIN_STRIKE_AT - (0.65 + ri * 0.25)));
      ring.visible = phase > 0 && phase < 1;
      if (ring.visible) {
        ring.scale.setScalar(5.6 * (1 - phase * 0.92));
        ring.material.opacity = Math.sin(phase * Math.PI) * 0.92;
      }
    }

    // 從天空落下攻擊魔法：矛尖俯衝 + 多層光柱貫穿 (1.55s ~ 1.88s ~ 2.40s)
    var travelU = clamp01((t - WIN_STRIKE_AT) / (WIN_IMPACT_AT - WIN_STRIKE_AT));
    var travelCurve = Math.pow(travelU, 1.65);
    var topY = WIN_STRIKE_HEIGHT + 0.55;
    var bottomY = -0.14;
    var lanceY = topY + (bottomY - topY) * travelCurve;
    var beamDepth = Math.max(0.01, topY - lanceY);

    var lanceVis = t >= WIN_STRIKE_AT && t <= WIN_IMPACT_AT + 0.18;
    s.attackLance.visible = lanceVis;
    if (lanceVis) {
      s.attackLance.position.set(s.target.x, s.target.y + lanceY, s.target.z);
      var lanceFade = 1 - ramp(t, WIN_IMPACT_AT, WIN_IMPACT_AT + 0.18);
      s.attackLance.scale.set(1.1, 1.0, 1.1);
      var cones = s.attackLance.children;
      for (var ci = 0; ci < cones.length; ci++) {
        cones[ci].material.opacity = (ci === 0 ? 0.65 : 0.96) * lanceFade;
      }
    }

    var pillarPower = ramp(t, WIN_STRIKE_AT, WIN_STRIKE_AT + 0.10) *
      (1 - ramp(t, WIN_IMPACT_AT + 0.18, WIN_IMPACT_AT + 0.56));
    var impactFlare = ramp(t, WIN_IMPACT_AT - 0.04, WIN_IMPACT_AT + 0.08) *
      (1 - ramp(t, WIN_IMPACT_AT + 0.12, WIN_IMPACT_AT + 0.52));
    var width = 1 + 0.38 * impactFlare + 0.07 * Math.sin(t * 52);

    s.strike.visible = pillarPower > 0 && beamDepth > 0.05;
    if (s.strike.visible) {
      s.strike.position.copy(s.target);
      s.strike.position.y += topY - beamDepth * 0.5;
      s.strike.scale.set(width, beamDepth, width);
      for (var b = 0; b < WIN_STRIKE_LAYERS.length; b++) {
        s.strike.children[b].material.opacity = WIN_STRIKE_LAYERS[b].opacity * pillarPower;
      }
      s.strikeHelix.rotation.y = t * 14;
      s.strikeHelix.material.opacity = 0.65 * pillarPower;
    }

    // 著彈能量穹頂與雙重廣域震波 (1.88s+)
    var domeU = clamp01((t - WIN_IMPACT_AT) / 0.52);
    s.impactDome.visible = domeU > 0 && domeU < 1;
    if (s.impactDome.visible) {
      var dr = 0.6 + 5.6 * ramp(domeU, 0, 0.85);
      s.impactDome.scale.set(dr, dr * 0.72, dr);
      s.impactDome.material.opacity = 0.82 * (1 - domeU);
    }

    var swAU = clamp01((t - WIN_IMPACT_AT) / 0.85);
    s.shockwaveA.visible = swAU > 0 && swAU < 1;
    if (s.shockwaveA.visible) {
      s.shockwaveA.scale.setScalar(0.8 + 9.6 * ramp(swAU, 0, 1));
      s.shockwaveA.material.opacity = 0.94 * (1 - swAU);
    }

    var swBU = clamp01((t - (WIN_IMPACT_AT + 0.08)) / 0.95);
    s.shockwaveB.visible = swBU > 0 && swBU < 1;
    if (s.shockwaveB.visible) {
      s.shockwaveB.scale.setScalar(0.8 + 11.2 * ramp(swBU, 0, 1));
      s.shockwaveB.material.opacity = 0.76 * (1 - swBU);
    }

    // 動漫風徑向氣浪速度線
    var streakT = t - WIN_IMPACT_AT;
    s.blastStreaks.visible = streakT >= 0 && streakT <= 0.75;
    if (s.blastStreaks.visible) {
      var streakChildren = s.blastStreaks.children;
      for (var si = 0; si < streakChildren.length; si++) {
        var st = streakChildren[si];
        var d = st.userData;
        var u = clamp01((streakT - d.delay) / 0.56);
        st.visible = u > 0 && u < 1;
        if (!st.visible) continue;
        var dist = 0.9 + d.maxR * ramp(u, 0, 1);
        st.position.set(Math.cos(d.angle) * dist, d.height, Math.sin(d.angle) * dist);
        st.scale.set(1.25 - 0.5 * u, 1, 1);
        st.material.opacity = 0.92 * (1 - u);
      }
    }

    return lanceY;
  }

  function updateAnimeSmoke(s) {
    var smokeTime = s.t - WIN_IMPACT_AT;
    s.impactSmoke.visible = smokeTime >= 0;
    if (!s.impactSmoke.visible) return;

    var totalSmokeSpan = WIN_DURATION - WIN_IMPACT_AT - 0.08;
    var puffs = s.impactSmoke.children;
    for (var i = 0; i < puffs.length; i++) {
      var puff = puffs[i];
      var d = puff.userData;
      var age = smokeTime - d.delay;
      var fadeIn = ramp(age, 0, 0.13);
      // 動漫煙霧收尾：各團雲分批縮化消散，避免半透明墨線堆疊成鬼影
      var shrinkStart = (d.tier === 'mid' ? 0.88 : 1.15) + d.fadeDelay;
      var shrinkEnd = Math.min(totalSmokeSpan, shrinkStart + 0.78);
      var shrinkU = clamp01((smokeTime - shrinkStart) / Math.max(0.25, shrinkEnd - shrinkStart));
      var shrinkScale = 1 - shrinkU * shrinkU;
      var tailOpacity = 1 - ramp(shrinkU, 0.65, 1.0);
      var opacity = fadeIn * tailOpacity;
      puff.visible = opacity > 0.01 && shrinkScale > 0.02;
      if (!puff.visible) continue;

      // 爆衝減速曲線：瞬間橫掃大範圍後懸浮翻滾
      var burst = 1 - Math.exp(-d.burstK * age);
      var radius = 0.35 + d.maxR * burst + age * (d.tier === 'outer' ? 0.45 : 0.22);
      var rise = d.baseRise * (1 - Math.exp(-2.4 * age)) + age * (d.tier === 'plume' ? 0.42 : 0.06);

      puff.position.set(
        Math.cos(d.angle) * radius,
        0.26 + rise,
        Math.sin(d.angle) * radius
      );
      var swell = 0.42 + 0.76 * ramp(age, 0, 0.36) + 0.16 * age;
      puff.scale.setScalar(d.size * swell * shrinkScale);
      puff.material.rotation = (d.angle * 0.35) + d.spin * age;
      puff.material.opacity = (d.tier === 'outer' ? 0.94 : 0.96) * opacity;
    }
  }

  function updateWinningMove(s) {
    var t = s.t;
    var tail = 1 - ramp(t, WIN_IMPACT_AT + 0.80, WIN_DURATION);
    var illumination = ramp(t, 0, 0.45) * tail;

    if (s.sky) {
      scene.background.copy(s.sky.background).lerp(s.coolSky, illumination * 0.80);
      scene.fog.color.copy(s.sky.fog).lerp(s.coolFog, illumination * 0.80);
    }
    for (var li = 0; li < s.worldLights.length; li++) {
      var entry = s.worldLights[li];
      entry.light.intensity = entry.intensity * (1 - 0.56 * illumination);
    }

    updateWinningPiece(s);

    var sealSize = Math.min(1, 0.52 + 0.54 * camera.aspect);
    var lanceY = updateSkyAttack(s);
    updateMagicArray(s, sealSize, lanceY);

    // 法杖印記與光束（於發動攻擊前維持能量連結）
    var staffGlow = ramp(t, 0.02, 0.32) * (1 - ramp(t, WIN_STRIKE_AT + 0.05, WIN_STRIKE_AT + 0.48));
    s.staffSeal.visible = staffGlow > 0;
    s.staffSpark.visible = staffGlow > 0;
    s.staffSeal.quaternion.copy(s.staffFacing);
    s.staffSeal.rotateY(t * 1.45);
    s.staffSeal.scale.setScalar(0.35 + 0.75 * easeOutBack(clamp01(t / 0.32), 1.15));
    s.staffSeal.material.opacity = staffGlow;
    s.staffSpark.scale.setScalar(0.24 + staffGlow * (0.42 + 0.09 * Math.sin(t * 16)));
    s.staffSpark.material.opacity = staffGlow;
    s.staffLight.intensity = staffGlow * 1.6;

    var beamPower = ramp(t, 0.15, 0.55) * (1 - ramp(t, WIN_STRIKE_AT - 0.15, WIN_STRIKE_AT + 0.25));
    var beamLength = s.beamDirection.copy(s.motion).sub(s.origin).length();
    s.beam.visible = beamPower > 0 && beamLength > 0.05;
    s.beamGlow.visible = s.beam.visible;
    if (s.beam.visible) {
      s.beam.position.copy(s.origin).lerp(s.motion, 0.5);
      s.beam.quaternion.setFromUnitVectors(UP, s.beamDirection.multiplyScalar(1 / beamLength));
      s.beam.scale.y = beamLength;
      s.beam.material.opacity = 0.72 * beamPower;
      s.beamGlow.position.copy(s.beam.position);
      s.beamGlow.quaternion.copy(s.beam.quaternion);
      s.beamGlow.scale.y = beamLength;
      s.beamGlow.material.opacity = 0.26 * beamPower;
    }

    // 攻擊著彈閃光
    var flashIn = ramp(t, WIN_IMPACT_AT - 0.03, WIN_IMPACT_AT + 0.03) *
      (1 - ramp(t, WIN_IMPACT_AT + 0.05, WIN_IMPACT_AT + 0.34));
    setFlash(0.58 * flashIn);

    // 最後落子衝擊波紋
    var landU = clamp01((t - WIN_LAND_AT) / 0.75);
    s.landRipple.visible = landU > 0 && landU < 1;
    if (s.landRipple.visible) {
      s.landRipple.scale.setScalar(0.9 + 4.4 * ramp(landU, 0, 1));
      s.landRipple.material.opacity = 0.92 * (1 - landU);
    }

    s.targetLight.position.copy(s.target);
    s.targetLight.position.y += 1.4;
    s.targetLight.intensity = (0.8 * illumination) + 3.4 * (1 - ramp(Math.abs(t - WIN_IMPACT_AT), 0, 0.42));

    updateWinningSparks(s);
    updateAnimeSmoke(s);
    updateWinningCamera(s);

    if (!s.released && t >= WIN_STRIKE_AT) {
      s.released = true;
      if (HW06.Audio && HW06.Audio.playWinningSpell) HW06.Audio.playWinningSpell('release');
    }
    if (!s.impacted && t >= WIN_IMPACT_AT) {
      s.impacted = true;
      if (HW06.Audio && HW06.Audio.playWinningSpell) HW06.Audio.playWinningSpell('impact');
      if (typeof s.callbacks.onImpact === 'function') s.callbacks.onImpact(s.target);
    }
    if (!s.fired && t >= WIN_LAND_AT) {
      s.fired = true;
      if (s.piece && s.pieceStart && s.pieceStart.emissive) {
        s.piece.material.emissive.setHex(0x000000);
        s.piece.material.emissiveIntensity = 0;
      }
      if (HW06.Audio && HW06.Audio.playWinningSpell) HW06.Audio.playWinningSpell('land');
      if (typeof s.callbacks.onLand === 'function') s.callbacks.onLand();
    }
  }

  function updateWinningSparks(s) {
    var t = s.t;
    var positions = s.sparks.geometry.getAttribute('position');
    var deploy = ramp(t, WIN_DEPLOY_START, WIN_DEPLOY_END);
    var impacted = t >= WIN_IMPACT_AT;
    var landed = t >= WIN_LAND_AT;
    var impactAge = Math.max(0, t - WIN_IMPACT_AT);
    var landAge = Math.max(0, t - WIN_LAND_AT);

    for (var i = 0; i < positions.count; i++) {
      var a = i * 2.39996 + t * (0.65 + (i % 5) * 0.22);
      var v = (i % 7) / 6;
      var radius, height;
      if (landed) {
        radius = 0.8 + (4.8 * ramp(landAge, 0, 0.72)) * (0.5 + 0.5 * v);
        height = 0.18 + Math.sin(clamp01(landAge / 0.72) * Math.PI) * (0.8 + v * 1.1);
      } else if (impacted) {
        var blast = 1 - Math.exp(-3.0 * impactAge);
        radius = 0.9 + (9.2 * blast) * (0.45 + 0.55 * v);
        height = 0.35 + (1.2 + 3.2 * v) * Math.sin(clamp01(impactAge / 1.1) * Math.PI);
      } else {
        // 蓄力期由下往上螺旋匯聚至高空法陣
        var converge = ramp(t, WIN_DEPLOY_END, WIN_STRIKE_AT);
        radius = (1.2 + 4.4 * v) * (1 - 0.62 * converge) * deploy;
        height = ((i % 10) * 0.85 + t * 1.9) % WIN_STRIKE_HEIGHT;
      }
      positions.setXYZ(i, s.target.x + radius * Math.cos(a), s.target.y + height, s.target.z + radius * Math.sin(a));
    }
    positions.needsUpdate = true;

    var alpha = landed
      ? (1 - ramp(landAge, 0.1, 0.82))
      : impacted
        ? (1 - ramp(impactAge, 0.45, 1.0))
        : (0.94 * deploy);
    s.sparks.material.opacity = alpha;
  }

  function updateWinningCamera(s) {
    var t = s.t;
    var orbit = ramp(t, 0.02, WIN_DURATION);
    var strikePull = ramp(t, WIN_STRIKE_AT - 0.25, WIN_IMPACT_AT + 0.35);
    var settle = ramp(t, WIN_IMPACT_AT + 0.55, WIN_DURATION);
    var portrait = Math.max(1, Math.sqrt(1.24 / Math.max(0.42, camera.aspect)));

    var impactShake = 0.30 * ramp(t, WIN_IMPACT_AT - 0.02, WIN_IMPACT_AT + 0.05) *
      (1 - ramp(t, WIN_IMPACT_AT + 0.06, WIN_IMPACT_AT + 0.52));
    var shake = impactShake;

    camera.position.copy(s.focus)
      .addScaledVector(s.side, (9.8 + 1.1 * strikePull - 1.3 * settle) * portrait + shake * Math.sin(t * 78))
      .addScaledVector(s.forward, (5.4 + 2.1 * orbit + 0.9 * strikePull) * portrait);
    camera.position.y += (6.6 + 1.15 * orbit + 0.65 * strikePull - 0.7 * settle) * portrait + shake * Math.cos(t * 67);

    // 避免拉遠時穿入林邊樹叢
    var horizSq = camera.position.x * camera.position.x + camera.position.z * camera.position.z;
    if (horizSq > 13.8 * 13.8) {
      var scaleBack = 13.8 / Math.sqrt(horizSq);
      camera.position.x *= scaleBack;
      camera.position.z *= scaleBack;
    }

    s.aim.copy(s.focus).lerp(s.target, 0.32 + 0.45 * orbit);
    s.aim.y += 3.55 - 0.65 * strikePull - 1.95 * settle;
    camera.lookAt(s.aim);
  }


  function update(time, dt) {
    if (!seq) return;
    var s = seq;
    if (s.type === 'start_transition') {
      s.t = Math.min(START_DURATION, s.t + dt);
      updateStartTransition(s);
      if (seq === s && s.t >= START_DURATION) finish();
      return;
    }
    s.t = Math.min(WIN_DURATION, s.t + dt);
    updateWinningMove(s);
    if (seq === s && s.t >= WIN_DURATION) finish();
  }

  function preloadWinningMove(renderer, flowerField) {
    var spell = getWinningEffects().group;
    var viewport = renderer.getViewport(new THREE.Vector4());
    var scissor = renderer.getScissor(new THREE.Vector4());
    var scissorTest = renderer.getScissorTest();
    var shadowUpdates = renderer.shadowMap.autoUpdate;
    var hidden = [];
    var culled = [];

    [spell, flowerField].forEach(function (group) {
      if (!group) return;
      group.traverse(function (obj) {
        if (!obj.visible) {
          obj.visible = true;
          hidden.push(obj);
        }
        if ((obj.isMesh || obj.isSprite) && obj.frustumCulled) {
          obj.frustumCulled = false;
          culled.push(obj);
        }
      });
    });

    try {
      // Warm the actual canvas program variants with a one-pixel draw under the loading screen.
      renderer.shadowMap.autoUpdate = false;
      renderer.setViewport(0, 0, 1, 1);
      renderer.setScissor(0, 0, 1, 1);
      renderer.setScissorTest(true);
      renderer.compile(scene, camera);
      renderer.render(scene, camera);

      // The two spell lights change the compiled programs for the entire scene.
      scene.add(spell);
      renderer.compile(scene, camera);
      renderer.render(scene, camera);
    } finally {
      spell.removeFromParent();
      hidden.forEach(function (obj) { obj.visible = false; });
      culled.forEach(function (obj) { obj.frustumCulled = true; });
      renderer.setViewport(viewport);
      renderer.setScissor(scissor);
      renderer.setScissorTest(scissorTest);
      renderer.shadowMap.autoUpdate = shadowUpdates;
    }
  }

  function init(sceneRef, cameraRef, renderer) {
    cancel();
    if (winningEffects) {
      disposeEffects(winningEffects.group);
      winningEffects = null;
    }
    scene = sceneRef;
    camera = cameraRef;
    flashEl = document.getElementById('magic-flash');
    ensureWinningTextures();
    if (!startSealTextures) {
      startSealTextures = { outer: drawStartOuterSeal(), inner: drawStartInnerSeal() };
    }
    if (renderer) {
      renderer.initTexture(startSealTextures.outer);
      renderer.initTexture(startSealTextures.inner);
      renderer.initTexture(sealTextures.starFlare);
    }
  }

  HW06.Magic = {
    init: init,
    createCircle: createCircle,
    playStartTransition: playStartTransition,
    preloadWinningMove: preloadWinningMove,
    playWinningMove: playWinningMove,
    cancel: cancel,
    update: update,
    isActive: function () { return seq ? seq.type : null; }
  };
})();
