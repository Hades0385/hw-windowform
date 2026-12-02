(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  var START_FIRE_AT = 0.63;
  var START_COVER_AT = 0.98;
  var START_FADE_AT = 1.04;
  var START_DURATION = 1.48;
  var START_SEAL_DEPTH = 6.5;
  // Cue times follow the source video (.webm). victory-reference.mp3 starts at +0.643s.
  var WIN_SOURCE_OFFSET = 0.643;
  var WIN_ONSET_AT = 1.001;       // vref 0.358s: palm slit ignites
  var WIN_FLASH1_AT = 1.919;      // vref 1.276s: gravitational whiteout flash
  var WIN_P2_AT = 4.083;          // vref 3.44s: cyan kinetic slash + recoil
  var WIN_P2_CUT_AT = 5.253;      // vref 4.61s: Dutch-angle low shot
  var WIN_P3_AT = 6.543;          // vref 5.90s: supersonic wake launch
  var WIN_P3_TUNNEL_AT = 6.883;   // vref 6.24s: full wake tunnel + debris
  var WIN_P4_AT = 8.763;          // vref 8.12s: wide behind-Frieren fireball corridor
  var WIN_P5_AT = 12.013;         // vref 11.37s: floor shatter & limestone upheaval
  var WIN_P6_AT = 15.853;         // vref 15.21s: horizontal singularity grind
  var WIN_P6_SPARK_AT = 18.263;   // vref 17.62s: starburst sparks eruption
  var WIN_P7_AT = 19.523;         // vref 18.88s: 3-band molten plasma ribbon
  var WIN_P7_VORTEX_AT = 20.023;  // vref 19.38s: gravitational vortex collapse
  var WIN_P8_AT = 21.023;         // vref 20.38s: macro cracked obsidian geode
  var WIN_P8_WIDE_AT = 22.023;    // vref 21.38s: suspended geode over Frieren
  var WIN_P8_BURST_AT = 22.981;   // vref 22.338s: violet starburst detonation
  var WIN_P9_AT = 23.524;         // vref 22.881s: electric cyan spatial fracture
  var WIN_IMPACT_AT = 23.732;     // vref 23.089s: peak cyan-white flash & piece impact
  var WIN_END_AT = 25.025;        // vref 24.382s: aftermath end
  var UP = new THREE.Vector3(0, 1, 0);
  var UNIT_SCALE = new THREE.Vector3(1, 1, 1);

  var scene = null;
  var camera = null;
  var textureCache = {};
  var startSealTextures = null;
  var startFlareTexture = null;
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
      if (obj.isInstancedMesh && typeof obj.dispose === 'function') obj.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          for (var m = 0; m < obj.material.length; m++) obj.material[m].dispose();
        } else {
          obj.material.dispose();
        }
      }
    });
  }

  function disposeSequence(s, canceled) {
    if (s.type !== 'winning_move') disposeEffects(s.group);
    scene.remove(s.group);
    if (s.sky && scene.background && scene.fog) {
      scene.background.copy(s.sky.background);
      scene.fog.color.copy(s.sky.fog);
      if (typeof s.sky.near === 'number') scene.fog.near = s.sky.near;
      if (typeof s.sky.far === 'number') scene.fog.far = s.sky.far;
    }
    if (s.type === 'winning_move') {
      s.worldLights.forEach(function (entry) {
        entry.light.intensity = entry.intensity;
        if (entry.color) entry.light.color.copy(entry.color);
        if (entry.groundColor && entry.light.groundColor) {
          entry.light.groundColor.copy(entry.groundColor);
        }
      });
      camera.position.copy(s.cameraStart.position);
      camera.quaternion.copy(s.cameraStart.rotation);
      if (typeof s.cameraStart.fov === 'number' && camera.fov !== s.cameraStart.fov) {
        camera.fov = s.cameraStart.fov;
        camera.updateProjectionMatrix();
      }
      if (canceled && !s.fired && s.piece) {
        s.piece.position.copy(s.pieceStart.position);
        s.piece.quaternion.copy(s.pieceStart.rotation);
        s.piece.scale.copy(s.pieceStart.scale);
        if (s.pieceStart.emissive) {
          s.piece.material.emissive.copy(s.pieceStart.emissive);
          s.piece.material.emissiveIntensity = s.pieceStart.emissiveIntensity;
        }
      }
      if (HW06.Audio && HW06.Audio.stopVictoryReference) HW06.Audio.stopVictoryReference();
    }
    setFlash(0);
    if (flashEl) {
      flashEl.style.background = typeof s.flashBackground === 'string' ? s.flashBackground : '';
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
    s.flare = createSprite(startFlareTexture);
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

  // ---------- 致勝落子 (Height of Magic / 魔法の高み) ----------
  var GLSL_NOISE = [
    'float hash21(vec2 p) {',
    '  vec3 p3 = fract(vec3(p.xyx) * 0.1031 + vec3(0.317, 0.193, 0.471));',
    '  p3 += dot(p3, p3.yzx + 33.33);',
    '  return fract((p3.x + p3.y) * p3.z);',
    '}',
    'float vnoise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  vec2 u = f * f * (3.0 - 2.0 * f);',
    '  float a = hash21(i);',
    '  float b = hash21(i + vec2(1.0, 0.0));',
    '  float c = hash21(i + vec2(0.0, 1.0));',
    '  float d = hash21(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);',
    '}',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.5;',
    '  for (int i = 0; i < 4; i++) {',
    '    v += a * vnoise(p);',
    '    p = p * 2.07 + vec2(13.1, 7.7);',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    'vec2 voronoiEdge(vec2 x) {',
    '  vec2 n = floor(x);',
    '  vec2 f = fract(x);',
    '  float md1 = 8.0;',
    '  float md2 = 8.0;',
    '  for (int j = -1; j <= 1; j++) {',
    '    for (int i = -1; i <= 1; i++) {',
    '      vec2 g = vec2(float(i), float(j));',
    '      vec2 o = vec2(hash21(n + g), hash21(n + g + vec2(37.2, 17.9)));',
    '      vec2 r = g + o - f;',
    '      float d = dot(r, r);',
    '      if (d < md1) { md2 = md1; md1 = d; }',
    '      else if (d < md2) { md2 = d; }',
    '    }',
    '  }',
    '  float d1 = sqrt(md1);',
    '  return vec2(d1, sqrt(md2) - d1);',
    '}'
  ].join('\n');

  function seededRand(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function initInstancedMesh(mesh, count) {
    var dummy = new THREE.Object3D();
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    for (var i = 0; i < count; i++) {
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
  }

  function createVoidSphere() {
    var geo = new THREE.SphereGeometry(0.42, 32, 24);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCrescentAngle: { value: -1.1 },
        uCrescentStrength: { value: 1.0 }
      },
      vertexShader: [
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vViewNormal = normalize(normalMatrix * normal);',
        '  vViewDir = normalize(-mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uCrescentAngle;',
        'uniform float uCrescentStrength;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  float ndotv = clamp(dot(normalize(vViewNormal), normalize(vViewDir)), 0.0, 1.0);',
        '  float rim = pow(1.0 - ndotv, 3.0);',
        '  vec3 voidCol = vec3(0.063, 0.016, 0.031);',
        '  vec3 oxblood = vec3(0.415, 0.031, 0.008);',
        '  vec3 base = mix(voidCol, oxblood, rim * 0.72);',
        '  vec2 vn = normalize(vViewNormal.xy + vec2(1e-4));',
        '  float dirMatch = dot(vn, vec2(cos(uCrescentAngle), sin(uCrescentAngle)));',
        '  float ring = exp(-pow((ndotv - 0.34) * 11.5, 2.0));',
        '  float thinOuter = exp(-pow((ndotv - 0.14) * 18.0, 2.0));',
        '  float arc = smoothstep(-0.22, 0.72, dirMatch) * ring * uCrescentStrength;',
        '  vec3 crescentCol = mix(vec3(0.933, 0.639, 0.094), vec3(1.0, 0.973, 0.847), smoothstep(0.15, 0.85, dirMatch));',
        '  vec3 col = base + crescentCol * arc * 1.45 + vec3(0.95, 0.56, 0.18) * thinOuter * 0.38 * uCrescentStrength;',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n'),
      transparent: false,
      depthWrite: true,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryVoidSphere';
    mesh.renderOrder = 7;
    return mesh;
  }

  function createAlmondEye() {
    var geo = new THREE.PlaneGeometry(1, 1);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSlitOpen: { value: 0 },
        uOpacity: { value: 0 },
        uHoleRadius: { value: 0.05 },
        uWarmth: { value: 1.0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uSlitOpen;',
        'uniform float uOpacity;',
        'uniform float uHoleRadius;',
        'uniform float uWarmth;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 p = (vUv - 0.5) * 2.0;',
        '  float eyeSpan = mix(0.16, 0.30, uSlitOpen);',
        '  float arch = max(0.0, 1.0 - abs(p.x) / eyeSpan);',
        '  float almondH = mix(0.008, 0.27 * pow(arch, 1.55) + 0.014, uSlitOpen);',
        '  float needleH = mix(0.008, 0.015, uSlitOpen) * (1.0 - 0.45 * abs(p.x)) + 0.003;',
        '  float envH = max(almondH, needleH);',
        '  float dy = abs(p.y) / max(0.001, envH);',
        '  float grain = hash21(floor(gl_FragCoord.xy * 0.62) + floor(uTime * 24.0) * 1.7);',
        '  float fineUv = hash21(floor(vUv * vec2(1400.0, 700.0)) + floor(uTime * 24.0) * 0.31);',
        '  float spray = mix(grain, fineUv, 0.42);',
        '  float coarse = vnoise(vUv * vec2(52.0, 28.0) + vec2(uTime * 1.9, -uTime * 0.7));',
        '  float stippleDist = dy + (spray - 0.5) * 0.54 + (coarse - 0.5) * 0.30;',
        '  float body = 1.0 - smoothstep(0.56, 1.24, stippleDist);',
        '  float specks = step(0.958, spray) * smoothstep(2.0, 0.55, dy) * smoothstep(0.52, 0.05, abs(p.x)) * uSlitOpen;',
        '  float coreMask = smoothstep(eyeSpan * 0.92, eyeSpan * 0.14, abs(p.x)) * (1.0 - smoothstep(0.18, 0.74, dy));',
        '  float midMask = smoothstep(0.95, 0.22, dy) * smoothstep(0.68, 0.12, abs(p.x));',
        '  vec3 yellowCol = vec3(0.945, 0.827, 0.063);',
        '  vec3 orangeCol = vec3(0.914, 0.565, 0.192);',
        '  vec3 crimsonCol = vec3(0.886, 0.212, 0.078);',
        '  vec3 col = mix(crimsonCol, orangeCol, clamp(midMask * uSlitOpen, 0.0, 1.0));',
        '  col = mix(col, yellowCol, clamp(coreMask * uSlitOpen * uWarmth, 0.0, 1.0));',
        '  col += vec3(0.12, 0.08, 0.02) * coreMask * uSlitOpen;',
        '  float r = length(vec2(p.x * 2.2, p.y));',
        '  float hole = smoothstep(uHoleRadius * 0.75, uHoleRadius * 1.15, r);',
        '  float xFade = smoothstep(1.0, 0.80, abs(p.x));',
        '  float alpha = clamp((body + specks * 0.9) * hole * xFade * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryAlmondEye';
    mesh.renderOrder = 5;
    return mesh;
  }

  function createAccretionRing() {
    var geo = new THREE.RingGeometry(0.45, 0.96, 64, 2);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uDopplerAngle: { value: -0.7 }
      },
      vertexShader: [
        'varying vec3 vLocal;',
        'void main() {',
        '  vLocal = position;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'uniform float uDopplerAngle;',
        'varying vec3 vLocal;',
        GLSL_NOISE,
        'void main() {',
        '  float r = length(vLocal.xy);',
        '  float ang = atan(vLocal.y, vLocal.x);',
        '  float radial = exp(-pow((r - 0.62) / 0.14, 2.0));',
        '  float innerSharp = exp(-pow((r - 0.50) / 0.035, 2.0));',
        '  float swirl = vnoise(vec2(ang * 3.0 - uTime * 8.0, r * 12.0));',
        '  float grain = hash21(floor(vLocal.xy * 180.0) + floor(uTime * 24.0) * 0.13);',
        '  float doppler = 0.52 + 0.48 * cos(ang - uDopplerAngle);',
        '  float mask = radial * (0.65 + 0.45 * swirl) + innerSharp * 0.9;',
        '  mask *= 1.0 - smoothstep(0.70, 0.96, r + (grain - 0.5) * 0.18);',
        '  vec3 hot = vec3(1.0, 0.914, 0.741);',
        '  vec3 gold = vec3(0.922, 0.769, 0.376);',
        '  vec3 amber = vec3(0.914, 0.569, 0.157);',
        '  vec3 col = mix(amber, gold, clamp(doppler, 0.0, 1.0));',
        '  col = mix(col, hot, clamp(innerSharp * doppler * 1.15, 0.0, 1.0));',
        '  float alpha = clamp(mask * (0.48 + 0.65 * doppler) * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryAccretionRing';
    mesh.renderOrder = 7;
    return mesh;
  }

  function createWarpRipples() {
    var geo = new THREE.PlaneGeometry(1, 1);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 p = (vUv - 0.5) * 2.0;',
        '  float r = length(vec2(p.x * 0.78, p.y * 1.25));',
        '  float ang = atan(p.y, p.x);',
        '  float wobble = 0.035 * sin(ang * 6.0 + uTime * 7.0) + 0.02 * sin(p.y * 28.0 + uTime * 16.0);',
        '  float wave = sin((r + wobble) * 26.0 - uTime * 9.5);',
        '  float rings = smoothstep(0.45, 0.96, wave) * smoothstep(1.0, 0.18, r) * smoothstep(0.06, 0.22, r);',
        '  float haze = smoothstep(0.55, 0.95, sin(vUv.y * 85.0 + uTime * 22.0)) * 0.25 * smoothstep(0.95, 0.15, r);',
        '  vec3 crimson = vec3(0.765, 0.322, 0.361);',
        '  vec3 rose = vec3(0.91, 0.52, 0.52);',
        '  vec3 col = mix(crimson, rose, rings * 0.5);',
        '  float alpha = clamp((rings * 0.42 + haze) * uOpacity, 0.0, 0.65);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryWarpRipples';
    mesh.renderOrder = 4;
    return mesh;
  }

  function createWarpCurtain() {
    var geo = new THREE.PlaneGeometry(2, 2);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWarpStrength: { value: 0 },
        uVignette: { value: 0 },
        uCyanWhiteout: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = vec4(position.xy, 0.0, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uWarpStrength;',
        'uniform float uVignette;',
        'uniform float uCyanWhiteout;',
        'varying vec2 vUv;',
        'void main() {',
        '  vec2 p = vUv - 0.5;',
        '  float r = length(p);',
        '  float edge = smoothstep(0.24, 0.72, r);',
        '  float ripple = 0.5 + 0.5 * sin(r * 34.0 - uTime * 11.0 + sin(vUv.y * 28.0 + uTime * 14.0) * 1.4);',
        '  float hLines = 0.5 + 0.5 * sin(vUv.y * 120.0 + uTime * 26.0);',
        '  vec3 warpCol = mix(vec3(0.18, 0.22, 0.46), vec3(0.765, 0.322, 0.361), ripple);',
        '  float warpA = uWarpStrength * (0.14 * ripple * edge + 0.06 * hLines * smoothstep(0.4, 0.02, abs(p.y)));',
        '  float vigA = uVignette * smoothstep(0.32, 0.78, r) * 0.62;',
        '  vec3 whiteCol = vec3(0.914, 0.961, 0.976);',
        '  vec3 outCol = mix(warpCol, vec3(0.035, 0.032, 0.06), clamp(vigA / max(0.001, warpA + vigA), 0.0, 1.0));',
        '  float outA = clamp(warpA + vigA, 0.0, 0.85);',
        '  outCol = mix(outCol, whiteCol, uCyanWhiteout);',
        '  outA = max(outA, uCyanWhiteout * 0.92);',
        '  if (outA < 0.003) discard;',
        '  gl_FragColor = vec4(outCol, outA);',
        '}'
      ].join('\n'),
      transparent: true,
      depthTest: false,
      depthWrite: false,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryWarpCurtain';
    mesh.renderOrder = 20;
    mesh.frustumCulled = false;
    return mesh;
  }

  function createWindSlashes() {
    var baseGeo = new THREE.PlaneGeometry(1, 1, 20, 1);
    var pos = baseGeo.attributes.position;
    for (var v = 0; v < pos.count; v++) {
      var x = pos.getX(v);
      var y = pos.getY(v);
      // Graceful curved slash arc
      pos.setXYZ(v, x, y + (0.25 - x * x) * 0.28, (0.25 - x * x) * 0.18);
    }
    baseGeo.computeVertexNormals();

    var count = 10;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = i / count;
    baseGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  vec4 worldPos = vec4(position, 1.0);',
        '  #ifdef USE_INSTANCING',
        '    worldPos = instanceMatrix * worldPos;',
        '  #endif',
        '  gl_Position = projectionMatrix * modelViewMatrix * worldPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  float sweep = fract(uTime * 1.45 + vSeed * 1.73);',
        '  float along = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.72, vUv.x);',
        '  float pulse = smoothstep(0.0, 0.25, sin(sweep * 3.14159));',
        '  float dy = abs(vUv.y - 0.5) * 2.0;',
        '  float taper = max(0.08, along);',
        '  float d = dy / taper;',
        '  float core = exp(-d * d * 38.0);',
        '  float glow = exp(-d * d * 8.5);',
        '  vec3 cyan = vec3(0.361, 0.784, 0.949);',
        '  vec3 ice = vec3(0.604, 0.816, 0.847);',
        '  vec3 col = mix(cyan, ice, smoothstep(0.15, 0.7, glow));',
        '  col = mix(col, vec3(1.0), core);',
        '  float alpha = clamp((glow * 0.34 + core * 0.68) * along * (0.45 + 0.55 * pulse) * uOpacity, 0.0, 0.85);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(baseGeo, mat, count);
    mesh.name = 'VictoryWindSlashes';
    mesh.renderOrder = 8;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createWakeTunnel() {
    var group = new THREE.Group();
    group.name = 'VictoryWakeTunnel';

    var sharedUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0 }
    };

    var tubeGeo = new THREE.CylinderGeometry(1.0, 0.62, 1.0, 32, 8, true);
    var tubeMat = new THREE.ShaderMaterial({
      uniforms: sharedUniforms,
      vertexShader: [
        'varying vec2 vUv;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  vUv = uv;',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vViewNormal = normalize(normalMatrix * normal);',
        '  vViewDir = normalize(-mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        GLSL_NOISE,
        'void main() {',
        '  float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));',
        '  float fresnel = pow(1.0 - ndotv, 1.5);',
        '  float undulate = vnoise(vec2(vUv.x * 10.0, vUv.y * 5.0 + uTime * 11.0));',
        '  float vaporBorder = smoothstep(0.28, 0.78, fresnel + (undulate - 0.5) * 0.25);',
        '  float ribNoise = hash21(vec2(floor(vUv.x * 54.0), 3.0));',
        '  float rib = smoothstep(0.55, 0.96, sin(vUv.x * 96.0 + ribNoise * 6.28)) * smoothstep(0.15, 0.85, vnoise(vec2(vUv.x * 26.0, vUv.y * 2.5 + uTime * 14.0)));',
        '  float endFade = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.78, vUv.y);',
        '  vec3 frost = mix(vec3(0.839, 0.776, 0.761), vec3(0.902, 0.914, 0.933), fresnel);',
        '  vec3 maroon = vec3(0.612, 0.157, 0.212);',
        '  vec3 blush = vec3(0.949, 0.745, 0.725);',
        '  vec3 streakCol = mix(maroon, blush, step(0.62, ribNoise));',
        '  vec3 col = mix(streakCol, frost, clamp(vaporBorder * 1.1, 0.0, 1.0));',
        '  float alpha = clamp((vaporBorder * 0.48 + rib * 0.56) * endFade * uOpacity, 0.0, 0.85);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var tube = new THREE.Mesh(tubeGeo, tubeMat);
    tube.renderOrder = 4;
    group.add(tube);

    // Crossed inner axial speed-striation fins
    var finMat = new THREE.ShaderMaterial({
      uniforms: sharedUniforms,
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  float lane = floor(vUv.x * 36.0);',
        '  float r1 = hash21(vec2(lane, 11.0));',
        '  float r2 = hash21(vec2(lane, 29.0));',
        '  float lineWidth = smoothstep(0.32, 0.02, abs(fract(vUv.x * 36.0) - 0.5));',
        '  float seg = smoothstep(0.30, 0.75, vnoise(vec2(lane * 1.3, vUv.y * 3.5 + uTime * (12.0 + r1 * 8.0))));',
        '  float radialFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);',
        '  float endFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.80, vUv.y);',
        '  vec3 maroon = vec3(0.612, 0.157, 0.212);',
        '  vec3 blush = vec3(0.949, 0.745, 0.725);',
        '  vec3 col = mix(maroon, blush, step(0.45, r2));',
        '  float alpha = lineWidth * seg * radialFade * endFade * (0.45 + 0.55 * r1) * uOpacity;',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.9));',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    for (var k = 0; k < 3; k++) {
      var fin = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.0, 1, 1), finMat);
      fin.rotation.y = (k * Math.PI) / 3;
      fin.renderOrder = 4;
      group.add(fin);
    }

    group.userData = { uniforms: sharedUniforms };
    return group;
  }

  function createCauliflowerGeometry() {
    var lobes = [
      [0, 0, 0, 0.84],
      [0.44, 0.22, 0.14, 0.56],
      [-0.42, 0.18, -0.18, 0.55],
      [0.14, -0.32, 0.38, 0.52],
      [-0.18, 0.42, 0.20, 0.50]
    ];
    var parts = [];
    var totalVerts = 0;
    var nTmp = new THREE.Vector3();
    for (var i = 0; i < lobes.length; i++) {
      var l = lobes[i];
      var g = new THREE.IcosahedronGeometry(l[3], 2);
      var p = g.attributes.position;
      for (var v = 0; v < p.count; v++) {
        var x = p.getX(v);
        var y = p.getY(v);
        var z = p.getZ(v);
        var bump = 0.92 + 0.12 * Math.sin(x * 4.5 + i) * Math.cos(y * 4.8 - z * 3.6);
        p.setXYZ(v, x * bump + l[0], y * bump + l[1], z * bump + l[2]);
      }
      g.computeVertexNormals();
      // Blend local lobe normal toward cluster-outward normal to eliminate harsh crease flecks
      var norm = g.attributes.normal;
      for (var n = 0; n < norm.count; n++) {
        nTmp.set(p.getX(n), p.getY(n), p.getZ(n)).normalize();
        norm.setXYZ(
          n,
          norm.getX(n) * 0.55 + nTmp.x * 0.45,
          norm.getY(n) * 0.55 + nTmp.y * 0.45,
          norm.getZ(n) * 0.55 + nTmp.z * 0.45
        );
      }
      parts.push(g);
      totalVerts += p.count;
    }
    var positions = new Float32Array(totalVerts * 3);
    var normals = new Float32Array(totalVerts * 3);
    var offset = 0;
    for (var j = 0; j < parts.length; j++) {
      var src = parts[j];
      var vc = src.attributes.position.count;
      positions.set(src.attributes.position.array, offset * 3);
      normals.set(src.attributes.normal.array, offset * 3);
      offset += vc;
      src.dispose();
    }
    var merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    merged.computeBoundingSphere();
    return merged;
  }

  function createCelClouds() {
    var geo = createCauliflowerGeometry();
    var count = 28;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = (i * 0.371) % 1;
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uLightOrigin: { value: new THREE.Vector3(0, 2, 0) },
        uOpacity: { value: 0 },
        uDissolve: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'uniform float uTime;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'varying vec3 vLocalPos;',
        'varying float vSeed;',
        'void main() {',
        '  vSeed = aSeed;',
        '  float boil = 1.0 + 0.06 * sin(uTime * 7.5 + position.x * 5.0 + aSeed * 18.0);',
        '  vec3 local = position * boil;',
        '  vLocalPos = local;',
        '  vec4 instPos = vec4(local, 1.0);',
        '  vec3 n = normal;',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '    n = mat3(instanceMatrix) * n;',
        '  #endif',
        '  vWorldPos = (modelMatrix * instPos).xyz;',
        '  vWorldNormal = normalize(mat3(modelMatrix) * n);',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uLightOrigin;',
        'uniform float uOpacity;',
        'uniform float uDissolve;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'varying vec3 vLocalPos;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  vec3 N = normalize(vWorldNormal);',
        '  vec3 L = normalize(uLightOrigin - vWorldPos);',
        '  float ndotl = dot(N, L);',
        '  float edgeNoise = (fbm(vLocalPos.xy * 3.4 + vLocalPos.yz * 2.8 + vec2(vSeed * 9.0, uTime * 0.45)) - 0.5) * 0.42;',
        '  float lit = smoothstep(-0.04, 0.04, ndotl + edgeNoise);',
        '  vec3 cream = vec3(0.898, 0.859, 0.745);',
        '  vec3 warmCream = vec3(0.953, 0.859, 0.765);',
        '  vec3 soot = vec3(0.110, 0.090, 0.102);',
        '  vec3 sootRim = vec3(0.165, 0.118, 0.106);',
        '  vec3 litCol = mix(cream, warmCream, smoothstep(0.45, 0.92, ndotl));',
        '  vec3 darkCol = mix(soot, sootRim, smoothstep(-0.6, -0.05, ndotl));',
        '  vec3 col = mix(darkCol, litCol, lit);',
        '  float cutNoise = fbm(vLocalPos.xz * 2.6 + vSeed * 14.0);',
        '  float alpha = uOpacity * smoothstep(uDissolve - 0.08, uDissolve + 0.08, cutNoise + 0.18);',
        '  if (alpha < 0.02) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: true,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictoryCelClouds';
    mesh.renderOrder = 4;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createFloorFracture() {
    var geo = new THREE.PlaneGeometry(24, 24);
    geo.rotateX(-Math.PI / 2);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uFracture: { value: 0 },
        uMode: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'uniform float uFracture;',
        'uniform float uMode;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 p = (vUv - 0.5) * 2.0;',
        '  float r = length(p);',
        '  float edgeFade = smoothstep(0.98, 0.56, r);',
        '  if (uMode < 0.5) {',
        '    vec2 tileUv = p * 7.5;',
        '    float checker = mod(floor(tileUv.x) + floor(tileUv.y), 2.0);',
        '    vec3 tileA = vec3(0.690, 0.549, 0.580);',
        '    vec3 tileB = vec3(0.243, 0.251, 0.420);',
        '    vec3 baseFloor = mix(tileB, tileA, checker);',
        '    vec2 warp = vec2(fbm(p * 6.0), fbm(p * 6.0 + 9.4)) - 0.5;',
        '    vec2 v = voronoiEdge(p * 4.4 + warp * 0.55);',
        '    float radialFault = abs(sin(atan(p.y, p.x) * 5.0 + fbm(p * 4.0) * 2.4)) * r;',
        '    float crackWidth = 0.03 + 0.14 * uFracture * smoothstep(0.95, 0.05, r);',
        '    float crack = 1.0 - smoothstep(crackWidth * 0.65, crackWidth * 1.15, min(v.y, radialFault * 0.48));',
        '    vec3 col = mix(baseFloor, vec3(0.035, 0.031, 0.059), crack);',
        '    float alpha = clamp((0.68 + crack * 0.30) * edgeFade * uOpacity, 0.0, 0.96);',
        '    if (alpha < 0.005) discard;',
        '    gl_FragColor = vec4(col, alpha);',
        '  } else {',
        '    float ang = atan(p.y, p.x);',
        '    float rays = pow(abs(cos(ang * 6.0 + sin(r * 4.0) * 0.25)), 3.2);',
        '    float starReach = 0.26 + 0.56 * rays;',
        '    float star = (1.0 - smoothstep(starReach * 0.72, starReach, r)) * (0.75 + 0.25 * sin(uTime * 16.0));',
        '    vec3 shadowCol = vec3(0.114, 0.102, 0.196);',
        '    float alpha = clamp(star * 0.86 * edgeFade * uOpacity, 0.0, 0.9);',
        '    if (alpha < 0.005) discard;',
        '    gl_FragColor = vec4(shadowCol, alpha);',
        '  }',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryFloorFracture';
    mesh.renderOrder = 3;
    return mesh;
  }

  function createIndigoPlumes() {
    var geo = new THREE.PlaneGeometry(1, 1);
    var count = 18;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = (i * 0.293) % 1;
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  vec4 instPos = vec4(position, 1.0);',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '  #endif',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 p = (vUv - 0.5) * 2.0;',
        '  float n = fbm(p * 2.4 + vec2(vSeed * 11.0, -uTime * 0.65));',
        '  float d = length(p) + (n - 0.5) * 0.52;',
        '  float mask = 1.0 - smoothstep(0.32, 0.92, d);',
        '  vec3 deepIndigo = vec3(0.204, 0.224, 0.388);',
        '  vec3 slateShadow = vec3(0.118, 0.133, 0.255);',
        '  vec3 col = mix(slateShadow, deepIndigo, n);',
        '  float alpha = clamp(mask * 0.62 * uOpacity, 0.0, 0.8);',
        '  if (alpha < 0.005) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictoryIndigoPlumes';
    mesh.renderOrder = 5;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createStoneSlabs() {
    var raw = new THREE.CylinderGeometry(0.92, 1.08, 0.24, 6, 1);
    var geo = raw.toNonIndexed();
    raw.dispose();
    var pos = geo.attributes.position;
    for (var v = 0; v < pos.count; v++) {
      var x = pos.getX(v);
      var y = pos.getY(v);
      var z = pos.getZ(v);
      var ang = Math.atan2(z, x);
      var warp = 0.84 + 0.28 * Math.sin(ang * 2.0 + 0.7) + 0.14 * Math.cos(ang * 3.0);
      pos.setXYZ(v, x * warp + y * 0.25, y * (0.95 + 0.22 * Math.sin(x * 3.0)), z * warp);
    }
    geo.computeVertexNormals();

    var count = 38;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = (i * 0.417) % 1;
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uLightOrigin: { value: new THREE.Vector3(0, 2, 0) },
        uStyle: { value: 0 },
        uOpacity: { value: 1 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'varying vec3 vLocalPos;',
        'varying float vSeed;',
        'void main() {',
        '  vSeed = aSeed;',
        '  vLocalPos = position;',
        '  vec4 instPos = vec4(position, 1.0);',
        '  vec3 n = normal;',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '    n = mat3(instanceMatrix) * n;',
        '  #endif',
        '  vWorldPos = (modelMatrix * instPos).xyz;',
        '  vWorldNormal = normalize(mat3(modelMatrix) * n);',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uLightOrigin;',
        'uniform float uStyle;',
        'uniform float uOpacity;',
        'varying vec3 vWorldPos;',
        'varying vec3 vWorldNormal;',
        'varying vec3 vLocalPos;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  vec3 N = normalize(vWorldNormal);',
        '  vec3 L = normalize(uLightOrigin - vWorldPos);',
        '  vec3 V = normalize(cameraPosition - vWorldPos);',
        '  float ndotl = dot(N, L);',
        '  float cel = smoothstep(-0.08, 0.08, ndotl);',
        '  vec2 crackUv = vLocalPos.xz * 3.2 + vec2(vLocalPos.y * 2.1, vSeed * 11.0);',
        '  vec2 vor = voronoiEdge(crackUv);',
        '  float hairline = 1.0 - smoothstep(0.015, 0.055, vor.y);',
        '  float rim = 1.0 - smoothstep(0.18, 0.42, abs(dot(N, V)));',
        '  vec3 charcoalLit = vec3(0.333, 0.259, 0.318);',
        '  vec3 charcoalDark = vec3(0.157, 0.118, 0.176);',
        '  vec3 charcoalCol = mix(charcoalDark, charcoalLit, cel);',
        '  charcoalCol = mix(charcoalCol, vec3(0.102, 0.082, 0.125), rim * 0.85);',
        '  vec3 limeLit = mix(vec3(0.886, 0.824, 0.706), vec3(0.937, 0.902, 0.808), smoothstep(0.2, 0.9, ndotl));',
        '  vec3 limeDark = vec3(0.141, 0.145, 0.220);',
        '  vec3 limeCol = mix(limeDark, limeLit, cel);',
        '  limeCol = mix(limeCol, vec3(0.141, 0.125, 0.141), hairline * 0.92);',
        '  vec3 vortexLit = vec3(0.941, 0.871, 0.753);',
        '  vec3 vortexDark = vec3(0.094, 0.075, 0.125);',
        '  vec3 vortexCol = mix(vortexDark, vortexLit, smoothstep(0.15, 0.30, ndotl));',
        '  vec3 col = mix(charcoalCol, limeCol, clamp(uStyle, 0.0, 1.0));',
        '  col = mix(col, vortexCol, clamp(uStyle - 1.0, 0.0, 1.0));',
        '  if (uOpacity < 0.02) discard;',
        '  gl_FragColor = vec4(col, uOpacity);',
        '}'
      ].join('\n'),
      transparent: false,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictoryStoneSlabs';
    mesh.renderOrder = 5;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createSpeedLines() {
    var geo = new THREE.PlaneGeometry(1, 1);
    var count = 4;
    var seeds = new Float32Array([0.1, 0.37, 0.64, 0.89]);
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  vec4 instPos = vec4(position, 1.0);',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '  #endif',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  float row = floor(vUv.y * 42.0 + vSeed * 19.0);',
        '  float r1 = hash21(vec2(row, 5.0));',
        '  float r2 = hash21(vec2(row, 13.0));',
        '  float lineMask = smoothstep(0.28, 0.02, abs(fract(vUv.y * 42.0) - 0.5));',
        '  float seg = smoothstep(0.32, 0.78, vnoise(vec2(vUv.x * 4.5 - uTime * (16.0 + r1 * 12.0), row * 0.9)));',
        '  float xFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);',
        '  float yFade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.80, vUv.y);',
        '  vec3 iceBlue = vec3(0.722, 0.839, 1.0);',
        '  vec3 lilac = vec3(0.620, 0.514, 0.655);',
        '  vec3 violet = vec3(0.282, 0.169, 0.420);',
        '  vec3 col = mix(violet, lilac, r1);',
        '  col = mix(col, iceBlue, step(0.55, r2));',
        '  col = mix(col, vec3(1.0), step(0.84, r2));',
        '  float alpha = lineMask * seg * xFade * yFade * uOpacity * (0.45 + 0.55 * r1);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictorySpeedLines';
    mesh.renderOrder = 6;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createSparkRays() {
    var geo = new THREE.PlaneGeometry(1, 1);
    var count = 36;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = (i * 0.6180339) % 1;
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  vec4 instPos = vec4(position, 1.0);',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '  #endif',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  float x = vUv.x;',
        '  float curve = sin(x * 3.14159) * (vSeed - 0.5) * 0.22;',
        '  float halfW = max(0.015, sin(pow(x, 0.72) * 3.14159) * 0.45);',
        '  float dy = abs((vUv.y - 0.5) - curve) / halfW;',
        '  float shape = 1.0 - smoothstep(0.75, 1.0, dy);',
        '  if (shape < 0.02) discard;',
        '  float isFlameTongue = step(0.62, vSeed);',
        '  float tearNoise = vnoise(vec2(x * 7.5 + vSeed * 15.0, vUv.y * 4.5));',
        '  float darkCut = isFlameTongue * step(0.68, tearNoise) * (1.0 - smoothstep(0.45, 0.72, dy));',
        '  vec3 creamCore = vec3(0.980, 0.980, 0.737);',
        '  vec3 tangerineRim = vec3(0.949, 0.553, 0.227);',
        '  vec3 col = mix(creamCore, tangerineRim, smoothstep(0.32, 0.88, dy));',
        '  col = mix(col, vec3(0.03, 0.02, 0.04), darkCut);',
        '  float alpha = shape * smoothstep(0.0, 0.10, x) * smoothstep(1.0, 0.86, x) * uOpacity;',
        '  if (alpha < 0.01) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictorySparkRays';
    mesh.renderOrder = 8;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createMoltenRibbon() {
    var geo = new THREE.PlaneGeometry(1, 1, 36, 4);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  float wave1 = 0.06 * sin(vUv.x * 11.0 - uTime * 15.0);',
        '  float wave2 = 0.04 * cos(vUv.x * 19.0 - uTime * 22.0);',
        '  float dy = abs(vUv.y - 0.5 + wave1 * 0.5);',
        '  float coreWidth = 0.09 + 0.055 * sin(vUv.x * 13.0 - uTime * 19.0);',
        '  float midWidth = 0.20 + wave2 * 0.5;',
        '  float outerWidth = 0.31 + 0.03 * sin(vUv.x * 23.0 + uTime * 12.0);',
        '  float grain = hash21(floor(gl_FragCoord.xy * 0.62) + floor(uTime * 24.0) * 1.7);',
        '  float spray = step(0.76, grain) * (1.0 - smoothstep(outerWidth * 0.92, outerWidth * 1.15, dy));',
        '  float bandMask = 1.0 - smoothstep(outerWidth - 0.014, outerWidth + 0.014, dy);',
        '  vec3 solarYellow = vec3(0.953, 0.945, 0.333);',
        '  vec3 tangerine = vec3(0.945, 0.580, 0.204);',
        '  vec3 vermilion = vec3(0.894, 0.220, 0.106);',
        '  vec3 col = mix(solarYellow, tangerine, smoothstep(midWidth + 0.012, midWidth - 0.012, dy));',
        '  col = mix(col, vermilion, smoothstep(coreWidth + 0.012, coreWidth - 0.012, dy));',
        '  float alpha = clamp(max(bandMask, spray * 0.92) * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.005) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryMoltenRibbon';
    mesh.renderOrder = 7;
    return mesh;
  }

  function createVortexFunnel() {
    var geo = new THREE.CylinderGeometry(6.8, 0.65, 6.2, 40, 12, true);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  float swirlAngle = vUv.x * 6.283185 + vUv.y * 7.5 - uTime * 6.2;',
        '  float spiral = fbm(vec2(sin(swirlAngle) * 2.5 + vUv.y * 4.0, cos(swirlAngle) * 2.5 - uTime * 3.2));',
        '  float sootBand = smoothstep(0.52, 0.84, fbm(vec2(vUv.x * 8.0 + vUv.y * 10.0 - uTime * 7.0, vUv.y * 5.0)));',
        '  float apexFocus = smoothstep(0.05, 0.92, 1.0 - vUv.y);',
        '  vec3 indigo = vec3(0.259, 0.184, 0.345);',
        '  vec3 lavender = vec3(0.588, 0.494, 0.635);',
        '  vec3 cyanWhite = vec3(0.765, 0.843, 0.882);',
        '  vec3 col = mix(indigo, lavender, smoothstep(0.15, 0.68, spiral + apexFocus * 0.22));',
        '  col = mix(col, cyanWhite, smoothstep(0.68, 0.98, apexFocus + spiral * 0.18));',
        '  col = mix(col, vec3(0.06, 0.04, 0.09), sootBand * 0.62 * (1.0 - apexFocus * 0.65));',
        '  float vFade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.78, vUv.y);',
        '  float alpha = clamp((0.36 + 0.44 * spiral + 0.25 * apexFocus) * vFade * uOpacity, 0.0, 0.86);',
        '  if (alpha < 0.005) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryVortexFunnel';
    mesh.renderOrder = 5;
    return mesh;
  }

  function createGeodePlateGeometry() {
    var ico = new THREE.IcosahedronGeometry(1.0, 1);
    var icoPos = ico.attributes.position;
    var triCount = icoPos.count / 3;
    var sites = [];
    var siteMap = {};
    var siteTris = [];

    function keyOf(v) {
      return v.x.toFixed(4) + ',' + v.y.toFixed(4) + ',' + v.z.toFixed(4);
    }

    for (var t = 0; t < triCount; t++) {
      var a = new THREE.Vector3().fromBufferAttribute(icoPos, t * 3);
      var b = new THREE.Vector3().fromBufferAttribute(icoPos, t * 3 + 1);
      var c = new THREE.Vector3().fromBufferAttribute(icoPos, t * 3 + 2);
      var centroid = new THREE.Vector3().add(a).add(b).add(c).divideScalar(3).normalize();
      var verts = [a, b, c];
      for (var k = 0; k < 3; k++) {
        var kv = keyOf(verts[k]);
        if (typeof siteMap[kv] !== 'number') {
          siteMap[kv] = sites.length;
          sites.push(verts[k].clone().normalize());
          siteTris.push([]);
        }
        siteTris[siteMap[kv]].push(centroid.clone());
      }
    }
    ico.dispose();

    var rand = seededRand(2026);
    var outPos = [];
    var outNorm = [];
    var outPlateNormal = [];
    var outBevel = [];
    var outSeed = [];

    function pushTri(v0, v1, v2, plateNormal, bev0, bev1, bev2, seed) {
      var e1 = new THREE.Vector3().subVectors(v1, v0);
      var e2 = new THREE.Vector3().subVectors(v2, v0);
      var fn = new THREE.Vector3().crossVectors(e1, e2).normalize();
      var verts = [v0, v1, v2];
      var bevs = [bev0, bev1, bev2];
      for (var m = 0; m < 3; m++) {
        outPos.push(verts[m].x, verts[m].y, verts[m].z);
        outNorm.push(fn.x, fn.y, fn.z);
        outPlateNormal.push(plateNormal.x, plateNormal.y, plateNormal.z);
        outBevel.push(bevs[m]);
        outSeed.push(seed);
      }
    }

    for (var s = 0; s < sites.length; s++) {
      var S = sites[s];
      var corners = siteTris[s];
      var seed = rand();
      var ref = Math.abs(S.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      var T = new THREE.Vector3().crossVectors(ref, S).normalize();
      var B = new THREE.Vector3().crossVectors(S, T).normalize();

      corners.sort(function (u, v) {
        var du = u.clone().sub(S);
        var dv = v.clone().sub(S);
        return Math.atan2(du.dot(B), du.dot(T)) - Math.atan2(dv.dot(B), dv.dot(T));
      });

      var outerPts = [];
      var innerPts = [];
      var rJitter = 0.97 + 0.07 * seed;
      var capCenter = S.clone().multiplyScalar(rJitter + 0.03);

      for (var p = 0; p < corners.length; p++) {
        var cDir = corners[p].clone().lerp(S, 0.08 + 0.05 * rand()).normalize();
        outerPts.push(cDir.clone().multiplyScalar(rJitter));
        var innerDir = cDir.clone().lerp(S, 0.22).normalize();
        innerPts.push(innerDir.multiplyScalar(rJitter - 0.16));
      }

      for (var e = 0; e < outerPts.length; e++) {
        var ne = (e + 1) % outerPts.length;
        // Outer obsidian cap
        pushTri(capCenter, outerPts[e], outerPts[ne], S, 0.0, 0.0, 0.0, seed);
        // Beveled edge skirt catching internal magenta/crimson subsurface glow
        pushTri(outerPts[e], innerPts[e], outerPts[ne], S, 0.35, 1.0, 0.35, seed);
        pushTri(outerPts[ne], innerPts[e], innerPts[ne], S, 0.35, 1.0, 1.0, seed);
      }
    }

    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(outNorm, 3));
    geo.setAttribute('aPlateNormal', new THREE.Float32BufferAttribute(outPlateNormal, 3));
    geo.setAttribute('aBevel', new THREE.Float32BufferAttribute(outBevel, 1));
    geo.setAttribute('aSeed', new THREE.Float32BufferAttribute(outSeed, 1));
    geo.computeBoundingSphere();
    return geo;
  }

  function createGeodeSphere() {
    var group = new THREE.Group();
    group.name = 'VictoryObsidianGeode';

    var coreGeo = new THREE.IcosahedronGeometry(0.92, 3);
    var coreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCrack: { value: 0 }
      },
      vertexShader: [
        'varying vec3 vLocal;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  vLocal = position;',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vViewNormal = normalize(normalMatrix * normal);',
        '  vViewDir = normalize(-mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uCrack;',
        'varying vec3 vLocal;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 uv = vec2(atan(vLocal.z, vLocal.x) * 1.4, vLocal.y * 3.2);',
        '  vec2 vor = voronoiEdge(uv * 2.5 + vec2(uTime * 0.4, 0.0));',
        '  float vein = 1.0 - smoothstep(0.02, 0.24 + uCrack * 0.45, vor.y);',
        '  float centerGlow = clamp(dot(normalize(vViewNormal), normalize(vViewDir)), 0.0, 1.0);',
        '  float heat = clamp(vein * 0.75 + uCrack * 0.78 + centerGlow * 0.35, 0.0, 1.4);',
        '  vec3 cherry = vec3(0.553, 0.075, 0.275);',
        '  vec3 roseNeon = vec3(0.894, 0.388, 0.502);',
        '  vec3 whitePink = vec3(0.984, 0.980, 0.980);',
        '  vec3 col = mix(cherry, roseNeon, smoothstep(0.25, 0.85, heat));',
        '  col = mix(col, whitePink, smoothstep(0.75, 1.25, heat));',
        '  gl_FragColor = vec4(col * (0.85 + uCrack * 0.7), 1.0);',
        '}'
      ].join('\n'),
      transparent: false,
      depthWrite: true,
      fog: false
    });
    var coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.renderOrder = 6;

    var shellGeo = createGeodePlateGeometry();
    var shellMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCrack: { value: 0 }
      },
      vertexShader: [
        'attribute vec3 aPlateNormal;',
        'attribute float aBevel;',
        'attribute float aSeed;',
        'uniform float uTime;',
        'uniform float uCrack;',
        'varying float vBevel;',
        'varying float vSeed;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  vBevel = aBevel;',
        '  vSeed = aSeed;',
        '  float spread = uCrack * (0.04 + 0.40 * aSeed);',
        '  float jitter = sin(uTime * 18.0 + aSeed * 25.0) * 0.012 * uCrack;',
        '  vec3 displaced = position + aPlateNormal * (spread + jitter);',
        '  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);',
        '  vViewNormal = normalize(normalMatrix * normal);',
        '  vViewDir = normalize(-mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uCrack;',
        'varying float vBevel;',
        'varying float vSeed;',
        'varying vec3 vViewNormal;',
        'varying vec3 vViewDir;',
        'void main() {',
        '  float ndotv = abs(dot(normalize(vViewNormal), normalize(vViewDir)));',
        '  float rim = pow(1.0 - ndotv, 2.2);',
        '  vec3 obsidian = vec3(0.075, 0.039, 0.067);',
        '  vec3 deepCrimson = vec3(0.388, 0.067, 0.176);',
        '  vec3 dustyRose = vec3(0.612, 0.325, 0.380);',
        '  vec3 magentaHot = vec3(0.984, 0.980, 0.980);',
        '  vec3 bevelCol = mix(deepCrimson, dustyRose, smoothstep(0.25, 0.85, vBevel));',
        '  bevelCol = mix(bevelCol, magentaHot, smoothstep(0.65, 1.0, vBevel) * smoothstep(0.15, 0.95, uCrack));',
        '  vec3 capCol = mix(obsidian, deepCrimson, rim * (0.45 + 0.55 * uCrack));',
        '  vec3 col = mix(capCol, bevelCol, smoothstep(0.15, 0.45, vBevel));',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n'),
      transparent: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.renderOrder = 7;

    var shardGeo = new THREE.IcosahedronGeometry(0.085, 0);
    var shardMat = new THREE.MeshBasicMaterial({ color: 0x130a11, fog: false, toneMapped: false });
    var shardCount = 20;
    var shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    shardMesh.renderOrder = 7;
    initInstancedMesh(shardMesh, shardCount);

    group.add(coreMesh, shellMesh, shardMesh);
    group.userData = { core: coreMesh, shell: shellMesh, shards: shardMesh };
    return group;
  }

  function createVioletStarburst() {
    var group = new THREE.Group();
    group.name = 'VictoryVioletStarburst';

    var rayCount = 26;
    var pos = [];
    var uvs = [];
    var seeds = [];
    var rand = seededRand(8831);

    for (var i = 0; i < rayCount; i++) {
      var primary = i < 9;
      var angle = primary
        ? (i / 9) * Math.PI * 2 + (rand() - 0.5) * 0.14
        : i * 2.39996 + (rand() - 0.5) * 0.18;
      var len = primary ? 6.4 + rand() * 3.8 : 3.2 + rand() * 3.6;
      var baseW = primary ? 0.48 + rand() * 0.42 : 0.14 + rand() * 0.22;
      var seed = rand();

      var dx = Math.cos(angle);
      var dy = Math.sin(angle);
      var px = -dy;
      var py = dx;
      var zOff = (rand() - 0.5) * 0.35;

      var v0 = [px * baseW * 0.32, py * baseW * 0.32, zOff];
      var v1 = [-px * baseW * 0.32, -py * baseW * 0.32, zOff];
      var v2 = [dx * len * 0.42 + px * baseW, dy * len * 0.42 + py * baseW, zOff];
      var v3 = [dx * len * 0.42 - px * baseW, dy * len * 0.42 - py * baseW, zOff];
      var tip = [dx * len, dy * len, zOff];

      var tris = [
        [v0, v1, v2, [0, 1], [0, 0], [0.42, 1]],
        [v1, v3, v2, [0, 0], [0.42, 0], [0.42, 1]],
        [v2, v3, tip, [0.42, 1], [0.42, 0], [1, 0.5]]
      ];
      for (var t = 0; t < tris.length; t++) {
        for (var k = 0; k < 3; k++) {
          pos.push(tris[t][k][0], tris[t][k][1], tris[t][k][2]);
          uvs.push(tris[t][k + 3][0], tris[t][k + 3][1]);
          seeds.push(seed);
        }
      }
    }

    var rayGeo = new THREE.BufferGeometry();
    rayGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    rayGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    rayGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));

    var rayMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  float wobble = (vnoise(vec2(vUv.x * 7.5 + vSeed * 12.0, uTime * 8.0)) - 0.5) * 0.24;',
        '  float dy = abs(vUv.y - 0.5 + wobble * vUv.x) * 2.0;',
        '  float taper = mix(0.85, 0.10, vUv.x);',
        '  float d = dy / max(0.05, taper);',
        '  float core = exp(-d * d * 5.2);',
        '  float aura = exp(-d * d * 1.45);',
        '  float lenFade = smoothstep(1.0, 0.12, vUv.x);',
        '  vec3 deepViolet = vec3(0.282, 0.071, 0.624);',
        '  vec3 orchid = vec3(0.643, 0.294, 0.890);',
        '  vec3 lavenderWhite = vec3(0.961, 0.937, 0.976);',
        '  vec3 col = mix(deepViolet, orchid, clamp(aura * 1.25, 0.0, 1.0));',
        '  col = mix(col, lavenderWhite, clamp(core * 1.15 * (1.0 - vUv.x * 0.45), 0.0, 1.0));',
        '  float alpha = clamp((aura * 0.72 + core * 0.85) * lenFade * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.004) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var rayMesh = new THREE.Mesh(rayGeo, rayMat);
    rayMesh.renderOrder = 8;

    var corePlane = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.ShaderMaterial({
      uniforms: { uOpacity: rayMat.uniforms.uOpacity },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: [
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'void main() {',
        '  float r = length((vUv - 0.5) * 2.0);',
        '  float g = exp(-r * r * 5.5);',
        '  vec3 col = mix(vec3(0.643, 0.294, 0.890), vec3(0.961, 0.937, 0.976), g);',
        '  float a = clamp(g * uOpacity, 0.0, 1.0);',
        '  if (a < 0.004) discard;',
        '  gl_FragColor = vec4(col * a, a);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    }));
    corePlane.renderOrder = 8;

    group.add(rayMesh, corePlane);
    group.userData = { rayMat: rayMat };
    return group;
  }

  function createCyanFracture() {
    var geo = new THREE.CylinderGeometry(6.6, 6.6, 9.6, 32, 1, true);
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        GLSL_NOISE,
        'void main() {',
        '  vec2 uv = vec2(vUv.x * 5.2, vUv.y * 2.9);',
        '  vec2 warp = vec2(fbm(uv * 2.1 + uTime * 2.8), fbm(uv * 2.1 - uTime * 2.2)) - 0.5;',
        '  vec2 v1 = voronoiEdge(uv + warp * 0.78);',
        '  vec2 v2 = voronoiEdge(uv * 2.0 - warp * 0.45);',
        '  float bolt1 = 1.0 - smoothstep(0.014, 0.082, v1.y);',
        '  float bolt2 = 1.0 - smoothstep(0.008, 0.052, v2.y);',
        '  float glow1 = exp(-v1.y * 7.8);',
        '  float vFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.85, vUv.y);',
        '  vec3 ocean = vec3(0.192, 0.349, 0.506);',
        '  vec3 iceCyan = vec3(0.655, 0.902, 0.906);',
        '  vec3 pureWhite = vec3(0.957, 0.976, 0.980);',
        '  vec3 col = mix(ocean, iceCyan, clamp(glow1 * 1.25 + bolt2 * 0.45, 0.0, 1.0));',
        '  col = mix(col, pureWhite, clamp(bolt1 * 1.15 + bolt2 * 0.65, 0.0, 1.0));',
        '  float alpha = clamp((glow1 * 0.58 + bolt1 * 0.98 + bolt2 * 0.55 + 0.10) * vFade * uOpacity, 0.0, 1.0);',
        '  if (alpha < 0.005) discard;',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VictoryCyanFracture';
    mesh.renderOrder = 8;
    return mesh;
  }

  function createMistColumns() {
    var geo = new THREE.PlaneGeometry(2.6, 7.6, 1, 8);
    var count = 12;
    var seeds = new Float32Array(count);
    for (var i = 0; i < count; i++) seeds[i] = (i * 0.317) % 1;
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSeed;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        'void main() {',
        '  vUv = uv;',
        '  vSeed = aSeed;',
        '  vec4 instPos = vec4(position, 1.0);',
        '  #ifdef USE_INSTANCING',
        '    instPos = instanceMatrix * instPos;',
        '  #endif',
        '  gl_Position = projectionMatrix * modelViewMatrix * instPos;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'varying float vSeed;',
        GLSL_NOISE,
        'void main() {',
        '  float taper = mix(0.76, 0.38, vUv.y);',
        '  float dx = abs(vUv.x - 0.5) * 2.0 / taper;',
        '  vec2 aspectUv = vec2(vUv.x * 2.4, vUv.y * 6.8);',
        '  float edgeTurb = fbm(aspectUv * 1.15 + vec2(vSeed * 12.0, -uTime * 0.38));',
        '  float body = 1.0 - smoothstep(0.38, 0.90, dx + (edgeTurb - 0.5) * 0.48);',
        '  float boxClip = smoothstep(1.0, 0.78, abs(vUv.x - 0.5) * 2.0);',
        '  float sootNoise = fbm(aspectUv * 1.75 + vec2(vSeed * 21.0, -uTime * 0.32));',
        '  float sootPocket = smoothstep(0.55, 0.72, sootNoise);',
        '  float vFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.72, vUv.y);',
        '  vec3 mistBright = vec3(0.878, 0.906, 0.922);',
        '  vec3 mistMid = vec3(0.541, 0.533, 0.545);',
        '  vec3 sootDark = vec3(0.306, 0.290, 0.322);',
        '  vec3 col = mix(mistBright, mistMid, smoothstep(0.22, 0.85, dx));',
        '  col = mix(col, sootDark, sootPocket * 0.82);',
        '  float alpha = clamp(body * boxClip * vFade * (0.76 - sootPocket * 0.20) * uOpacity, 0.0, 0.86);',
        '  if (alpha < 0.005) discard;',
        '  gl_FragColor = vec4(col, alpha);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    var mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.name = 'VictoryMistColumns';
    mesh.renderOrder = 7;
    initInstancedMesh(mesh, count);
    return mesh;
  }

  function createBokehMotes() {
    var count = 84;
    var geo = new THREE.BufferGeometry();
    var pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    pos.setUsage(THREE.DynamicDrawUsage);
    var sizes = new Float32Array(count);
    var phases = new Float32Array(count);
    var rand = seededRand(4419);
    for (var i = 0; i < count; i++) {
      sizes[i] = 12 + rand() * 22;
      phases[i] = rand() * Math.PI * 2;
    }
    geo.setAttribute('position', pos);
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      vertexShader: [
        'attribute float aSize;',
        'attribute float aPhase;',
        'uniform float uTime;',
        'varying float vTwinkle;',
        'void main() {',
        '  vTwinkle = 0.55 + 0.45 * sin(uTime * 3.8 + aPhase);',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_PointSize = aSize * (10.0 / max(1.5, -mv.z));',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uOpacity;',
        'varying float vTwinkle;',
        'void main() {',
        '  float r = length(gl_PointCoord - 0.5) * 2.0;',
        '  if (r > 1.0) discard;',
        '  float disc = smoothstep(1.0, 0.10, r);',
        '  disc = disc * disc * 0.72 + exp(-r * r * 3.8) * 0.35;',
        '  vec3 ice = vec3(0.761, 0.835, 0.871);',
        '  vec3 pale = vec3(0.863, 0.937, 0.973);',
        '  vec3 col = mix(pale, ice, smoothstep(0.0, 0.8, r));',
        '  float a = clamp(disc * vTwinkle * uOpacity * 0.75, 0.0, 1.0);',
        '  gl_FragColor = vec4(col * a, a);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    });
    var pts = new THREE.Points(geo, mat);
    pts.name = 'VictoryBokehMotes';
    pts.frustumCulled = false;
    pts.renderOrder = 9;
    return pts;
  }

  function createVictoryEffects() {
    var s = { group: new THREE.Group() };
    s.group.name = 'HW06_WinningMove';

    s.singularityGroup = new THREE.Group();
    s.voidSphere = createVoidSphere();
    s.eyeHalo = createAlmondEye();
    s.accretionRing = createAccretionRing();
    s.warpRipples = createWarpRipples();
    s.singularityGroup.add(s.warpRipples, s.eyeHalo, s.voidSphere, s.accretionRing);

    s.warpCurtain = createWarpCurtain();
    s.windSlashes = createWindSlashes();
    s.wakeTunnel = createWakeTunnel();
    s.celClouds = createCelClouds();
    s.floorFracture = createFloorFracture();
    s.indigoPlumes = createIndigoPlumes();
    s.slabs = createStoneSlabs();
    s.speedLines = createSpeedLines();
    s.sparkRays = createSparkRays();
    s.moltenRibbon = createMoltenRibbon();
    s.vortexFunnel = createVortexFunnel();
    s.geodeGroup = createGeodeSphere();
    s.violetStarburst = createVioletStarburst();
    s.cyanFracture = createCyanFracture();
    s.mistColumns = createMistColumns();
    s.bokehMotes = createBokehMotes();

    s.castLight = new THREE.PointLight(0xff8c42, 0, 11);
    s.blastLight = new THREE.PointLight(0x9a6bff, 0, 18);

    s.group.add(
      s.singularityGroup,
      s.warpCurtain,
      s.windSlashes,
      s.wakeTunnel,
      s.celClouds,
      s.floorFracture,
      s.indigoPlumes,
      s.slabs,
      s.speedLines,
      s.sparkRays,
      s.moltenRibbon,
      s.vortexFunnel,
      s.geodeGroup,
      s.violetStarburst,
      s.cyanFracture,
      s.mistColumns,
      s.bokehMotes,
      s.castLight,
      s.blastLight
    );
    return s;
  }

  function getWinningEffects() {
    if (!winningEffects) winningEffects = createVictoryEffects();
    return winningEffects;
  }

  function computeWinningPhase(shot) {
    if (shot < WIN_P2_AT) return 1;
    if (shot < WIN_P3_AT) return 2;
    if (shot < WIN_P4_AT) return 3;
    if (shot < WIN_P5_AT) return 4;
    if (shot < WIN_P6_AT) return 5;
    if (shot < WIN_P7_AT) return 6;
    if (shot < WIN_P8_AT) return 7;
    if (shot < WIN_P9_AT) return 8;
    return 9;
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

    // Exact character-left vector in Three.js right-handed coords (+Z forward -> -X left)
    s.charLeft = new THREE.Vector3(-s.forward.z, 0, s.forward.x).normalize();
    s.side = s.charLeft.clone();
    s.focus = s.caster.clone().lerp(s.target, 0.55);
    if (s.focus.dot(s.side) > 0) s.side.negate();

    // Anchor in front of Frieren's raised left palm
    s.palmAt = s.caster.clone()
      .addScaledVector(s.forward, 0.64)
      .addScaledVector(s.charLeft, 0.28);
    s.palmAt.y += 1.32;

    // Launch path across clearing (clamped inside clearing radius to never clip forest trees)
    s.launchEnd = s.caster.clone().addScaledVector(s.forward, 11.2);
    var endHoriz = Math.hypot(s.launchEnd.x, s.launchEnd.z);
    if (endHoriz > 11.4) {
      s.launchEnd.x *= 11.4 / endHoriz;
      s.launchEnd.z *= 11.4 / endHoriz;
    }
    s.launchEnd.y = s.caster.y + 4.9;

    s.corridorEnd = s.target.clone().addScaledVector(s.forward, 7.6);
    var corrHoriz = Math.hypot(s.corridorEnd.x, s.corridorEnd.z);
    if (corrHoriz > 11.5) {
      s.corridorEnd.x *= 11.5 / corrHoriz;
      s.corridorEnd.z *= 11.5 / corrHoriz;
    }
    s.corridorEnd.y = s.target.y + 2.85;

    s.grindAt = s.target.clone();
    s.grindAt.y += 1.55;
    s.vortexApex = s.target.clone();
    s.vortexApex.y += 4.35;
    s.crystalAt = s.target.clone();
    s.crystalAt.y += 2.65;

    s.head = new THREE.Vector3();
    s.direction = new THREE.Vector3();
    s.aim = new THREE.Vector3();
    s.camPos = new THREE.Vector3();
    s.tmpA = new THREE.Vector3();
    s.tmpB = new THREE.Vector3();
    s.tmpC = new THREE.Vector3();
    s.basis = new THREE.Matrix4();
    s.pivot = new THREE.Object3D();
    s.colA = new THREE.Color();
    s.colB = new THREE.Color();

    s.cameraStart = {
      position: camera.position.clone(),
      rotation: camera.quaternion.clone(),
      fov: camera.fov
    };
    s.piece = options.piece || null;
    s.pieceStart = s.piece ? {
      position: s.piece.position.clone(),
      rotation: s.piece.quaternion.clone(),
      scale: s.piece.scale.clone(),
      emissive: s.piece.material && s.piece.material.emissive ? s.piece.material.emissive.clone() : null,
      emissiveIntensity: s.piece.material ? s.piece.material.emissiveIntensity : 0
    } : null;
    s.pieceMotion = new THREE.Vector3();
    s.hoverRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.38, 0.42, -0.22));
    s.flat = new THREE.Quaternion();
    s.flashBackground = flashEl ? flashEl.style.background : '';

    s.worldLights = [];
    scene.traverse(function (obj) {
      if (obj.isHemisphereLight || obj.isDirectionalLight || obj.isAmbientLight) {
        s.worldLights.push({
          light: obj,
          intensity: obj.intensity,
          color: obj.color.clone(),
          groundColor: obj.groundColor ? obj.groundColor.clone() : null
        });
      }
    });
    if (scene.background && scene.background.isColor && scene.fog) {
      s.sky = {
        background: scene.background.clone(),
        fog: scene.fog.color.clone(),
        near: scene.fog.near,
        far: scene.fog.far
      };
    }

    s.phase = 1;
    s.shot = WIN_SOURCE_OFFSET;
    s.wind = 0.1;
    s.flash = 0;
    s.startedAt = performance.now();
    if (HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(true);
    if (HW06.Audio && HW06.Audio.playVictoryReference) HW06.Audio.playVictoryReference();
    updateWinningMove(s);
  }

  function clampCameraInsideClearing(pos) {
    var horiz = Math.hypot(pos.x, pos.z);
    if (horiz > 13.4) {
      var scale = 13.4 / horiz;
      pos.x *= scale;
      pos.z *= scale;
    }
    if (pos.y < 0.56) pos.y = 0.56;
  }

  function updateVictoryLighting(s, shot) {
    var skyTarget = s.colA;
    var fogTarget = s.colB;
    var lightTint = 0x9ab4e8;
    var lightMult = 0.36;
    var night = ramp(shot, 0.65, 1.05) * (1 - ramp(shot, 24.55, WIN_END_AT));

    if (shot < WIN_P2_AT) {
      skyTarget.setHex(0x161b34);
      fogTarget.setHex(0x252d4f);
      lightTint = 0x9dc2f0;
      lightMult = 0.34;
    } else if (shot < WIN_P3_AT) {
      skyTarget.setHex(0x14172b);
      fogTarget.setHex(0x232744);
      lightTint = 0x9fc2ea;
      lightMult = 0.24;
    } else if (shot < WIN_P4_AT) {
      skyTarget.setHex(0x231b32);
      fogTarget.setHex(0x46324d);
      lightTint = 0xffcfa0;
      lightMult = 0.45;
    } else if (shot < WIN_P5_AT) {
      skyTarget.setHex(0x121327);
      fogTarget.setHex(0x242646);
      lightTint = 0xffe0b2;
      lightMult = 0.30;
    } else if (shot < WIN_P6_AT) {
      skyTarget.setHex(0x191d38);
      fogTarget.setHex(0x343963);
      lightTint = 0xc3cee8;
      lightMult = 0.42;
    } else if (shot < WIN_P7_AT) {
      skyTarget.setHex(0x05060c);
      fogTarget.setHex(0x0b0c16);
      lightTint = 0xffe0b0;
      lightMult = 0.07;
    } else if (shot < WIN_P8_AT) {
      skyTarget.setHex(shot < WIN_P7_VORTEX_AT ? 0x110d1c : 0x1a1430);
      fogTarget.setHex(shot < WIN_P7_VORTEX_AT ? 0x24192e : 0x3b2852);
      lightTint = shot < WIN_P7_VORTEX_AT ? 0xffb35c : 0xc3d7e1;
      lightMult = 0.24;
    } else if (shot < WIN_P9_AT) {
      var burst = shot >= WIN_P8_BURST_AT;
      skyTarget.setHex(burst ? 0x0b0419 : 0x07060f);
      fogTarget.setHex(burst ? 0x220c42 : 0x140d1d);
      lightTint = burst ? 0x9b70dd : 0xdf587c;
      lightMult = burst ? 0.07 : 0.14;
    } else {
      var calm = ramp(shot, WIN_IMPACT_AT + 0.15, WIN_END_AT);
      skyTarget.setHex(0x070d16).lerp(new THREE.Color(0x1a2632), calm);
      fogTarget.setHex(0x132c3d).lerp(new THREE.Color(0x3a4a58), calm);
      lightTint = shot < WIN_IMPACT_AT ? 0x76b8d8 : 0xaad8ec;
      lightMult = (shot < WIN_IMPACT_AT ? 0.07 : 0.12) + 0.18 * calm;
    }

    if (s.sky && scene.background && scene.fog) {
      scene.background.copy(s.sky.background).lerp(skyTarget, night * 0.96);
      scene.fog.color.copy(s.sky.fog).lerp(fogTarget, night * 0.92);
      scene.fog.near = s.sky.near * (1 - 0.45 * night);
      scene.fog.far = s.sky.far * (1 - 0.34 * night);
    }

    var tintColor = new THREE.Color(lightTint);
    for (var i = 0; i < s.worldLights.length; i++) {
      var entry = s.worldLights[i];
      entry.light.intensity = entry.intensity * (1 - (1 - lightMult) * night);
      entry.light.color.copy(entry.color).lerp(tintColor, night * 0.72);
      if (entry.groundColor && entry.light.groundColor) {
        entry.light.groundColor.copy(entry.groundColor).lerp(new THREE.Color(0x181a30), night * 0.85);
      }
    }
  }

  function updateVictoryPathAndCamera(s, shot) {
    var portrait = Math.max(1, Math.sqrt(1.18 / Math.max(0.45, camera.aspect)));
    var fov = 62;
    var roll = 0;
    var shake = 0;

    if (shot < WIN_P2_AT) {
      // Phase 1: Tight palm singularity conjuration + push-in after whiteout
      var postFlash = ramp(shot, WIN_FLASH1_AT + 0.15, WIN_FLASH1_AT + 0.45);
      s.head.copy(s.palmAt);
      s.head.y += 0.03 * Math.sin(shot * 4.5);
      s.direction.copy(s.forward);

      s.aim.copy(s.head).lerp(s.caster.clone().addScaledVector(UP, 1.44), 0.32);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, (2.35 - 0.35 * postFlash) * portrait)
        .addScaledVector(s.charLeft, (0.95 - 0.20 * postFlash) * portrait);
      s.camPos.y = s.caster.y + 1.38 + 0.06 * Math.sin(shot * 3.1);
      fov = 42 - 4 * postFlash;
      roll = 0.04 * Math.sin(shot * 1.9);
      shake = 0.014 * ramp(shot, 1.0, 3.8);
    } else if (shot < WIN_P2_CUT_AT) {
      // Phase 2a: Singularity rises past brow + diagonal cyan slashes
      var rise = ramp(shot, WIN_P2_AT, WIN_P2_CUT_AT);
      s.head.copy(s.palmAt);
      s.head.y += 0.42 * rise;
      s.direction.copy(s.forward);

      s.aim.copy(s.caster).addScaledVector(UP, 1.48);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, (1.85 - 0.2 * rise) * portrait)
        .addScaledVector(s.charLeft, (0.38 - 0.65 * rise) * portrait);
      s.camPos.y = s.caster.y + 1.46;
      fov = 40;
      roll = -0.09 * rise;
      shake = 0.02;
    } else if (shot < WIN_P3_AT) {
      // Phase 2b: Hard cut Dutch-angle (~25°) low shot
      var slide = ramp(shot, WIN_P2_CUT_AT, WIN_P3_AT);
      s.head.copy(s.palmAt).addScaledVector(UP, 0.45);
      s.direction.copy(s.forward);

      s.aim.copy(s.caster).addScaledVector(UP, 1.18);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, (1.6 + 1.4 * slide) * portrait)
        .addScaledVector(s.side, (2.8 + 0.6 * slide) * portrait);
      s.camPos.y = s.caster.y + 0.72;
      fov = 52;
      roll = 0.43; // ~25 degrees
      shake = 0.045;
    } else if (shot < WIN_P4_AT) {
      // Phase 3: Whip-pan then supersonic wake tunnel tracking diagonally
      var launchU = clamp01((shot - WIN_P3_TUNNEL_AT) / (WIN_P4_AT - WIN_P3_TUNNEL_AT));
      var whip = clamp01((shot - WIN_P3_AT) / (WIN_P3_TUNNEL_AT - WIN_P3_AT));
      s.head.lerpVectors(s.palmAt, s.launchEnd, Math.pow(launchU, 0.85));
      s.direction.copy(s.launchEnd).sub(s.palmAt).normalize();

      s.aim.copy(s.head).addScaledVector(s.direction, 0.45);
      s.camPos.copy(s.head)
        .addScaledVector(s.side, (3.7 - 0.4 * whip) * portrait)
        .addScaledVector(s.direction, -1.1);
      s.camPos.y += 0.25;
      fov = 56;
      roll = -0.22;
      shake = 0.035;
    } else if (shot < WIN_P5_AT) {
      // Phase 4: Wide behind-Frieren explosive hallway corridor
      var push = ramp(shot, WIN_P4_AT, WIN_P5_AT);
      s.head.copy(s.caster).addScaledVector(UP, 1.45).lerp(s.corridorEnd, 0.48 + 0.06 * Math.sin(shot * 1.4));
      s.direction.copy(s.corridorEnd).sub(s.caster.clone().addScaledVector(UP, 1.45)).normalize();

      s.aim.copy(s.target).addScaledVector(s.forward, 2.2).addScaledVector(UP, 1.85);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, -2.25 * portrait)
        .addScaledVector(s.side, (0.55 - 0.15 * push) * portrait);
      s.camPos.y = Math.max(0.92, s.caster.y + 1.05);
      fov = 62 - 4 * push;
      roll = 0.21;
      shake = 0.03 * (1 - 0.4 * push);
    } else if (shot < WIN_P6_AT) {
      // Phase 5: Extreme Dutch-angle low wide shot looking back across fracturing floor (strictly inside perimeter stands r <= 7.4m)
      var peel = ramp(shot, WIN_P5_AT, WIN_P6_AT);
      s.head.copy(s.target).addScaledVector(UP, 0.55);
      s.direction.copy(s.forward);

      s.aim.copy(s.caster).addScaledVector(UP, 0.92 + 0.22 * peel);
      s.camPos.copy(s.target)
        .addScaledVector(s.forward, (3.2 + 0.5 * peel) * portrait)
        .addScaledVector(s.side, (-1.9 + 0.8 * peel) * portrait);
      var p5Horiz = Math.hypot(s.camPos.x, s.camPos.z);
      if (p5Horiz > 7.4) {
        var p5Scale = 7.4 / p5Horiz;
        s.camPos.x *= p5Scale;
        s.camPos.z *= p5Scale;
      }
      s.camPos.y = 0.68 + 0.58 * peel;
      fov = 64 - 5 * peel;
      roll = -0.46 + 0.10 * peel;
      shake = 0.055 * ramp(shot, WIN_P5_AT + 0.5, WIN_P5_AT + 1.4) * (1 - 0.5 * peel);
    } else if (shot < WIN_P7_AT) {
      // Phase 6: Dead-horizontal grind + starburst sparks
      var grindPush = ramp(shot, WIN_P6_AT, WIN_P6_SPARK_AT);
      s.head.copy(s.grindAt);
      s.direction.copy(s.forward);

      s.aim.copy(s.head);
      s.camPos.copy(s.head)
        .addScaledVector(s.side, (4.7 - 0.7 * grindPush) * portrait)
        .addScaledVector(s.forward, 0.35);
      fov = 58 - 7 * grindPush;
      roll = -0.14 * (1 - ramp(shot, WIN_P6_AT, WIN_P6_AT + 0.25));
      var sparkKick = shot >= WIN_P6_SPARK_AT ? (1 - ramp(shot, WIN_P6_SPARK_AT, WIN_P7_AT)) : 0;
      shake = 0.025 + 0.095 * sparkKick;
      fov += 5.0 * sparkKick * Math.sin((shot - WIN_P6_SPARK_AT) * 28.0);
    } else if (shot < WIN_P7_VORTEX_AT) {
      // Phase 7a: Tight diagonal 3-band molten plasma ribbon (clear of staff & stands)
      var slip = ramp(shot, WIN_P7_AT, WIN_P7_VORTEX_AT);
      s.head.copy(s.grindAt).addScaledVector(s.forward, 0.95).addScaledVector(UP, 0.45);
      s.direction.copy(s.forward).addScaledVector(UP, 0.55).normalize();

      s.aim.copy(s.head);
      s.camPos.copy(s.head)
        .addScaledVector(s.side, 2.35 * portrait)
        .addScaledVector(s.forward, (-0.3 + 0.9 * slip) * portrait);
      fov = 44;
      roll = -0.24;
      shake = 0.04;
    } else if (shot < WIN_P8_AT) {
      // Phase 7b: Upward-tilted gravitational vortex collapse
      var pullUp = ramp(shot, WIN_P7_VORTEX_AT, WIN_P8_AT);
      s.head.copy(s.vortexApex);
      s.direction.set(0, 1, 0);

      s.aim.copy(s.target).addScaledVector(UP, 3.35 + 0.65 * pullUp);
      s.camPos.copy(s.target)
        .addScaledVector(s.side, 2.8 * portrait)
        .addScaledVector(s.forward, -2.2 * portrait);
      s.camPos.y = 0.68;
      fov = 62 - 6 * pullUp;
      roll = -0.18 + 0.18 * pullUp;
      shake = 0.06;
    } else if (shot < WIN_P8_WIDE_AT) {
      // Phase 8a: Macro close-up on cracked obsidian-crimson geode
      var macroZoom = ramp(shot, WIN_P8_AT, WIN_P8_WIDE_AT);
      s.head.copy(s.crystalAt);
      s.direction.copy(s.forward);

      s.aim.copy(s.crystalAt);
      s.camPos.copy(s.crystalAt)
        .addScaledVector(s.side, (1.45 - 0.25 * macroZoom) * portrait)
        .addScaledVector(s.forward, -1.65 * portrait);
      s.camPos.y -= 0.18;
      fov = 34 - 3 * macroZoom;
      roll = 0.07;
      shake = 0.012;
    } else if (shot < WIN_P9_AT) {
      // Phase 8b/8c: Wide low-angle symmetry shot behind Frieren -> Violet starburst detonation
      var burstU = shot >= WIN_P8_BURST_AT ? ramp(shot, WIN_P8_BURST_AT, WIN_P9_AT) : 0;
      s.head.copy(s.crystalAt);
      s.direction.copy(s.forward);

      s.aim.copy(s.target).addScaledVector(UP, 2.15 - 0.22 * burstU);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, (-2.85 - 0.45 * burstU) * portrait);
      s.camPos.y = Math.max(0.84, s.caster.y + 0.86);
      fov = 56 + 6 * burstU;
      roll = 0;
      shake = shot >= WIN_P8_BURST_AT ? 0.11 * (1 - 0.6 * burstU) : 0.01;
    } else {
      // Phase 9: Cyan spatial rupture -> peak whiteout -> calm mist & bokeh aftermath
      var clearU = ramp(shot, WIN_IMPACT_AT, WIN_END_AT);
      s.head.copy(s.crystalAt).lerp(s.target, clearU);
      s.direction.copy(s.forward);

      s.aim.copy(s.target).addScaledVector(UP, 1.75 - 0.65 * clearU);
      s.camPos.copy(s.caster)
        .addScaledVector(s.forward, (-2.85 - 1.15 * clearU) * portrait)
        .addScaledVector(s.side, 0.38 * clearU * portrait);
      s.camPos.y = Math.max(0.84, s.caster.y + 0.90 + 0.55 * clearU);
      fov = 60 - 4 * clearU;
      roll = 0;
      shake = shot < WIN_IMPACT_AT + 0.25 ? 0.08 * (1 - ramp(shot, WIN_IMPACT_AT, WIN_IMPACT_AT + 0.25)) : 0;
    }

    if (shake > 0.001) {
      s.camPos.x += Math.sin(shot * 67.0) * shake;
      s.camPos.y += Math.cos(shot * 59.0) * shake * 0.7;
      s.camPos.z += Math.sin(shot * 53.0 + 1.2) * shake;
    }
    clampCameraInsideClearing(s.camPos);

    camera.position.copy(s.camPos);
    camera.lookAt(s.aim);
    if (Math.abs(roll) > 0.0005) camera.rotateZ(roll);
    if (Math.abs(camera.fov - fov) > 0.05) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  function updateVictoryPiece(s, shot) {
    if (!s.piece || s.fired) return;

    var approach = ramp(shot, 0.72, 2.20);
    var descent = ramp(shot, WIN_P8_BURST_AT + 0.05, WIN_IMPACT_AT);
    s.pieceMotion.copy(s.head);

    if (shot < WIN_P3_AT) {
      // Orbit compactly behind Frieren's staff crystal during palm cast & slash so the singularity eye stays unobstructed
      s.pieceMotion.copy(s.origin).addScaledVector(s.forward, -0.32).addScaledVector(UP, 0.22);
      s.pieceMotion.lerp(s.pieceStart.position, 1 - approach);
    } else if (shot < WIN_P4_AT) {
      // Trail cleanly behind the black void sphere inside the wake tunnel
      s.pieceMotion.addScaledVector(s.direction, -1.15);
    } else if (shot < WIN_P6_AT) {
      s.pieceMotion.y -= 0.16;
    } else if (shot < WIN_P8_AT) {
      // Tuck behind/below target during tight Phase 6 grind & Phase 7a molten ribbon macro
      s.pieceMotion.copy(s.target).addScaledVector(UP, 0.25);
    } else {
      // Inside geode core, then dropping onto target cell
      s.pieceMotion.copy(s.crystalAt);
    }

    s.piece.position.copy(s.pieceMotion).lerp(s.target, descent);
    s.piece.quaternion.copy(s.pieceStart.rotation).slerp(s.hoverRotation, approach);
    s.piece.rotateY(shot * 1.4 * approach);
    s.piece.quaternion.slerp(s.flat, descent);

    var scaleFactor = shot >= WIN_P6_AT && shot < WIN_P8_AT
      ? 0.26
      : (shot >= WIN_P8_AT && shot < WIN_P8_BURST_AT ? 0.36 : 0.38);
    scaleFactor = 1.0 - (1.0 - scaleFactor) * approach;
    s.piece.scale.copy(s.pieceStart.scale).multiplyScalar(scaleFactor);
    s.piece.scale.lerp(UNIT_SCALE, descent);

    if (s.pieceStart.emissive) {
      var emissiveCol = shot < WIN_P7_VORTEX_AT ? 0xff7b28
        : shot < WIN_P8_BURST_AT ? 0xe46380
        : 0xa7e6e7;
      s.piece.material.emissive.setHex(emissiveCol);
      s.piece.material.emissiveIntensity = (0.48 + 0.3 * Math.sin(shot * 10)) * approach * (1 - descent);
    }
  }

  function updateSingularityAndWarp(s, shot) {
    // Singularity active across Phases 1, 2a, 3, 4, 6, 7b apex
    var p1Vis = ramp(shot, WIN_ONSET_AT - 0.04, WIN_ONSET_AT + 0.06) * (1 - ramp(shot, WIN_P2_CUT_AT - 0.08, WIN_P2_CUT_AT));
    var p3Vis = ramp(shot, WIN_P3_TUNNEL_AT - 0.05, WIN_P3_TUNNEL_AT + 0.15) * (1 - ramp(shot, WIN_P4_AT - 0.08, WIN_P4_AT));
    var p4Vis = ramp(shot, WIN_P4_AT, WIN_P4_AT + 0.12) * (1 - ramp(shot, WIN_P5_AT - 0.08, WIN_P5_AT));
    var p6Vis = ramp(shot, WIN_P6_AT, WIN_P6_AT + 0.12) * (1 - ramp(shot, WIN_P7_AT - 0.06, WIN_P7_AT));
    var p7ApexVis = ramp(shot, WIN_P7_VORTEX_AT + 0.12, WIN_P7_VORTEX_AT + 0.35) * (1 - ramp(shot, WIN_P8_AT - 0.06, WIN_P8_AT));

    var eyeAlpha = Math.max(p1Vis, p3Vis, p4Vis, p6Vis, p7ApexVis);
    s.singularityGroup.visible = eyeAlpha > 0.005;
    if (!s.singularityGroup.visible) return;

    s.singularityGroup.position.copy(s.head);

    var slitOpen = 1.0;
    var eyeScale = 1.0;
    var voidScale = 0.52;
    var crescentAng = -1.1;
    var holeR = 0.095;

    if (p1Vis > 0.01) {
      slitOpen = ramp(shot, WIN_ONSET_AT + 0.12, WIN_ONSET_AT + 0.92);
      var postFlashBoost = 1.0 + 0.14 * ramp(shot, WIN_FLASH1_AT, WIN_FLASH1_AT + 0.35);
      eyeScale = (1.12 + 0.52 * slitOpen) * postFlashBoost;
      voidScale = (0.04 + 0.21 * slitOpen) * postFlashBoost;
      crescentAng = -1.55 + 0.35 * Math.sin(shot * 1.4);
      holeR = 0.088 * slitOpen;
    } else if (p3Vis > 0.01) {
      slitOpen = 0.95;
      eyeScale = 2.6;
      voidScale = 0.68;
      crescentAng = -0.6;
      holeR = 0.085;
    } else if (p4Vis > 0.01) {
      slitOpen = 0.72 + 0.16 * Math.sin(shot * 6.0);
      eyeScale = 4.8;
      voidScale = 0.56;
      crescentAng = -1.2;
      holeR = 0.048;
    } else if (p6Vis > 0.01) {
      slitOpen = 0.92 + 0.08 * Math.sin(shot * 11.0);
      eyeScale = 3.2;
      voidScale = 0.74;
      crescentAng = -0.75 + 0.4 * ramp(shot, WIN_P6_AT, WIN_P6_SPARK_AT);
      holeR = 0.086;
    } else {
      slitOpen = 0.95;
      eyeScale = 2.2;
      voidScale = 0.62;
      crescentAng = -1.4;
      holeR = 0.092;
    }

    s.voidSphere.visible = voidScale > 0.03;
    s.voidSphere.scale.setScalar(voidScale);
    s.voidSphere.material.uniforms.uTime.value = shot;
    s.voidSphere.material.uniforms.uCrescentAngle.value = crescentAng;
    s.voidSphere.material.uniforms.uCrescentStrength.value = slitOpen;

    s.eyeHalo.quaternion.copy(camera.quaternion);
    if (p3Vis > 0.01) {
      s.eyeHalo.rotateZ(0.38);
    } else if (p4Vis > 0.01) {
      s.eyeHalo.rotateZ(-0.26);
    }
    s.eyeHalo.scale.set(eyeScale * 2.5, eyeScale * 0.78, 1);
    s.eyeHalo.material.uniforms.uTime.value = shot;
    s.eyeHalo.material.uniforms.uSlitOpen.value = slitOpen;
    var p2Dim = shot >= WIN_P2_AT && shot < WIN_P3_AT ? 0.65 : 1.0;
    s.eyeHalo.material.uniforms.uOpacity.value = eyeAlpha * (p1Vis > 0.01 ? 0.80 * p2Dim : 1.0);
    s.eyeHalo.material.uniforms.uHoleRadius.value = holeR;

    // Tilted 3D accretion ring during Phase 3 launch & Phase 6/7 apex
    var ringVis = Math.max(p3Vis, p6Vis * 0.65, p7ApexVis * 0.9);
    s.accretionRing.visible = ringVis > 0.01;
    if (s.accretionRing.visible) {
      s.accretionRing.quaternion.copy(camera.quaternion);
      s.accretionRing.rotateX(1.16);
      s.accretionRing.rotateY(0.36);
      s.accretionRing.rotateZ(shot * 1.2);
      s.accretionRing.scale.setScalar(voidScale * 2.35);
      s.accretionRing.material.uniforms.uTime.value = shot;
      s.accretionRing.material.uniforms.uOpacity.value = ringVis;
      s.accretionRing.material.uniforms.uDopplerAngle.value = -0.65 + 0.35 * Math.sin(shot * 2.4);
    }

    // Space-warp crimson ripples in Phase 1
    var rippleVis = p1Vis * ramp(shot, WIN_ONSET_AT + 0.35, WIN_ONSET_AT + 0.85);
    s.warpRipples.visible = rippleVis > 0.01;
    if (s.warpRipples.visible) {
      s.warpRipples.quaternion.copy(camera.quaternion);
      s.warpRipples.scale.set(eyeScale * 1.9, eyeScale * 1.2, 1);
      s.warpRipples.material.uniforms.uTime.value = shot;
      s.warpRipples.material.uniforms.uOpacity.value = rippleVis;
    }

    s.castLight.position.copy(s.head);
    s.castLight.color.setHex(p4Vis > 0.01 ? 0xffe0a8 : 0xff8c42);
    var p2LightDim = shot >= WIN_P2_AT && shot < WIN_P3_AT ? 0.22 : (p1Vis > 0.01 ? 0.42 : 1.0);
    s.castLight.intensity = eyeAlpha * (p4Vis > 0.01 ? 7.5 : 4.2 * p2LightDim);
  }

  function updatePhase2And3(s, shot) {
    // Phase 2 kinetic cyan/white wind-slashes (razor-thin separated arcs, zero whiteout pileup)
    var slashVis = ramp(shot, WIN_P2_AT, WIN_P2_AT + 0.14) * (1 - ramp(shot, WIN_P3_AT + 0.18, WIN_P3_TUNNEL_AT));
    s.windSlashes.visible = slashVis > 0.005;
    if (s.windSlashes.visible) {
      s.windSlashes.position.set(0, 0, 0);
      s.windSlashes.material.uniforms.uTime.value = shot;
      s.windSlashes.material.uniforms.uOpacity.value = slashVis * 0.82;
      var p = s.pivot;
      var isCut2b = shot >= WIN_P2_CUT_AT;
      var activeSlashes = isCut2b ? 7 : 5;
      for (var i = 0; i < s.windSlashes.count; i++) {
        if (i >= activeSlashes) {
          p.scale.setScalar(0.001);
          p.updateMatrix();
          s.windSlashes.setMatrixAt(i, p.matrix);
          continue;
        }
        var anchor = s.caster;
        var lane = (i / Math.max(1, activeSlashes - 1)) - 0.5;
        p.position.copy(anchor)
          .addScaledVector(s.forward, isCut2b ? (0.48 + (i % 3) * 0.28) : (0.52 + (i % 2) * 0.14))
          .addScaledVector(s.side, lane * (isCut2b ? 2.2 : 0.72));
        p.position.y = anchor.y + (isCut2b ? 0.55 + lane * 0.95 : 1.05 + lane * 0.44);
        p.quaternion.copy(camera.quaternion);
        p.rotateZ((isCut2b ? -0.74 : -0.64) + (i % 3 - 1) * 0.08);
        p.rotateY((i % 2 ? 0.14 : -0.14));
        p.scale.set(isCut2b ? (2.3 + (i % 3) * 0.65) : (1.55 + (i % 3) * 0.25), isCut2b ? (0.052 + (i % 3) * 0.018) : (0.068 + (i % 2) * 0.022), 1);
        p.updateMatrix();
        s.windSlashes.setMatrixAt(i, p.matrix);
      }
      s.windSlashes.instanceMatrix.needsUpdate = true;
    }

    // Phase 3 supersonic wake tunnel
    var tunnelVis = ramp(shot, WIN_P3_AT + 0.04, WIN_P3_TUNNEL_AT + 0.14) * (1 - ramp(shot, WIN_P4_AT - 0.12, WIN_P4_AT));
    s.wakeTunnel.visible = tunnelVis > 0.005;
    if (s.wakeTunnel.visible) {
      var tunnelLen = 10.5;
      s.wakeTunnel.position.copy(s.head).addScaledVector(s.direction, -tunnelLen * 0.32);
      s.wakeTunnel.quaternion.setFromUnitVectors(UP, s.direction);
      s.wakeTunnel.scale.set(1.95, tunnelLen, 1.95);
      s.wakeTunnel.userData.uniforms.uTime.value = shot;
      s.wakeTunnel.userData.uniforms.uOpacity.value = tunnelVis;
    }
  }

  function updateCelClouds(s, shot) {
    // Active in Phase 4 hallway fireball corridor
    var cloudVis = ramp(shot, WIN_P4_AT, WIN_P4_AT + 0.14) * (1 - ramp(shot, WIN_P5_AT - 0.10, WIN_P5_AT));
    s.celClouds.visible = cloudVis > 0.005;
    if (!s.celClouds.visible) return;

    var age = shot - WIN_P4_AT;
    var p = s.pivot;
    var mat = s.celClouds.material;
    mat.uniforms.uTime.value = shot;
    mat.uniforms.uLightOrigin.value.copy(s.head);
    mat.uniforms.uOpacity.value = cloudVis;
    mat.uniforms.uDissolve.value = ramp(shot, WIN_P5_AT - 0.45, WIN_P5_AT) * 0.55;

    var beamStart = s.caster.clone().addScaledVector(UP, 1.45);
    var beamDir = s.tmpA.copy(s.corridorEnd).sub(beamStart);
    var beamLen = beamDir.length();
    beamDir.normalize();

    for (var i = 0; i < s.celClouds.count; i++) {
      var sideSign = i % 2 === 0 ? 1 : -1;
      var tAlong = 0.22 + (Math.floor(i / 2) / 13) * 0.76;
      var spread = (1.95 + (i * 5 % 7) * 0.30) * (0.72 + 0.48 * ramp(age, 0, 1.6));
      var vertical = ((i * 7 % 9) - 4) * 0.44;
      p.position.copy(beamStart)
        .addScaledVector(beamDir, tAlong * beamLen)
        .addScaledVector(s.side, sideSign * spread);
      p.position.y += vertical;
      p.rotation.set(i * 0.7 + age * 0.35, i * 1.1 - age * 0.25, i * 0.4);
      var sc = (0.72 + (i * 3 % 5) * 0.18) * (0.75 + 0.38 * ramp(age, 0, 2.2));
      p.scale.set(sc * 1.15, sc * 0.92, sc);
      p.updateMatrix();
      s.celClouds.setMatrixAt(i, p.matrix);
    }
    s.celClouds.instanceMatrix.needsUpdate = true;
  }

  function updateFloorAndSlabs(s, shot) {
    // Floor fracture in Phase 5, 12-point starburst shadow in Phase 6
    var p5Vis = ramp(shot, WIN_P5_AT, WIN_P5_AT + 0.15) * (1 - ramp(shot, WIN_P6_AT - 0.08, WIN_P6_AT));
    var p6ShadowVis = ramp(shot, WIN_P6_AT, WIN_P6_AT + 0.15) * (1 - ramp(shot, WIN_P7_AT - 0.08, WIN_P7_AT));
    s.floorFracture.visible = p5Vis > 0.005 || p6ShadowVis > 0.005;
    if (s.floorFracture.visible) {
      s.floorFracture.position.set(s.target.x, 0.345, s.target.z);
      s.floorFracture.material.uniforms.uTime.value = shot;
      if (p5Vis > p6ShadowVis) {
        s.floorFracture.material.uniforms.uMode.value = 0;
        s.floorFracture.material.uniforms.uOpacity.value = p5Vis;
        s.floorFracture.material.uniforms.uFracture.value = ramp(shot, WIN_P5_AT, WIN_P5_AT + 2.4);
      } else {
        s.floorFracture.material.uniforms.uMode.value = 1;
        s.floorFracture.material.uniforms.uOpacity.value = p6ShadowVis;
      }
    }

    // Indigo dust plumes in Phase 5
    s.indigoPlumes.visible = p5Vis > 0.005;
    if (s.indigoPlumes.visible) {
      var age5 = shot - WIN_P5_AT;
      s.indigoPlumes.material.uniforms.uTime.value = shot;
      s.indigoPlumes.material.uniforms.uOpacity.value = p5Vis;
      var p = s.pivot;
      for (var d = 0; d < s.indigoPlumes.count; d++) {
        var ang = d * 2.39996;
        var rad = 1.4 + (d % 5) * 1.05 + age5 * 0.35;
        p.position.set(
          s.target.x + Math.cos(ang) * rad,
          0.65 + (d % 4) * 0.35 + age5 * 0.48,
          s.target.z + Math.sin(ang) * rad
        );
        p.quaternion.copy(camera.quaternion);
        var puffScale = 1.4 + (d % 4) * 0.55 + age5 * 0.3;
        p.scale.set(puffScale * 1.35, puffScale, 1);
        p.updateMatrix();
        s.indigoPlumes.setMatrixAt(d, p.matrix);
      }
      s.indigoPlumes.instanceMatrix.needsUpdate = true;
    }

    // Fractured rock slabs across Phases 2b, 3, 4, 5, 6, 7b (ZERO negative-age pop bugs!)
    var slabsActive = (shot >= WIN_P2_CUT_AT && shot < WIN_P7_AT) || (shot >= WIN_P7_VORTEX_AT && shot < WIN_P8_AT);
    s.slabs.visible = slabsActive;
    if (!slabsActive) return;

    var mat = s.slabs.material;
    mat.uniforms.uLightOrigin.value.copy(s.head);
    mat.uniforms.uOpacity.value = 1.0;
    mat.uniforms.uStyle.value = shot < WIN_P5_AT ? 0.0 : (shot < WIN_P7_VORTEX_AT ? 1.0 : 2.0);

    var piv = s.pivot;
    var count = s.slabs.count;
    for (var i = 0; i < count; i++) {
      var seedAng = i * 2.39996;
      var rSeed = (i * 11 % 19) / 18;
      var sc = 0;

      if (shot < WIN_P3_AT) {
        // Phase 2b: Small dark floor rock chips lifting off floor
        if (i < 14) {
          var t2 = ramp(shot, WIN_P2_CUT_AT, WIN_P3_AT);
          piv.position.copy(s.caster)
            .addScaledVector(s.forward, 0.5 + (i % 5) * 0.7)
            .addScaledVector(s.side, ((i % 7) - 3) * 0.55);
          piv.position.y = 0.38 + t2 * (0.4 + rSeed * 1.2);
          piv.rotation.set(shot * 4 + i, shot * 3, i);
          sc = (0.12 + rSeed * 0.14) * ramp(t2, 0, 0.25);
        }
      } else if (shot < WIN_P4_AT) {
        // Phase 3: Dark charcoal polygonal chunks foreground + background parallax around tunnel
        var t3 = Math.max(0, shot - WIN_P3_TUNNEL_AT);
        var fg = i % 3 === 0;
        var laneOff = fg ? (1.8 + rSeed * 0.9) : ((i % 2 ? 1 : -1) * (1.2 + rSeed * 2.2));
        var progress = ((t3 * (1.1 + rSeed * 0.6) + i / count) % 1.0);
        piv.position.copy(s.head)
          .addScaledVector(s.direction, 5.0 - progress * 11.0)
          .addScaledVector(s.side, laneOff);
        piv.position.y += ((i % 5) - 2) * 0.72;
        piv.rotation.set(i + shot * 3.1, i * 1.7 + shot * 2.4, shot * 2.1);
        sc = (fg ? 0.24 + rSeed * 0.20 : 0.16 + rSeed * 0.22) * ramp(shot, WIN_P3_TUNNEL_AT, WIN_P3_TUNNEL_AT + 0.18);
      } else if (shot < WIN_P5_AT) {
        // Phase 4: Rim-lit rock debris tumbling along corridor edges
        if (i < 22) {
          var t4 = shot - WIN_P4_AT;
          var s4 = i % 2 === 0 ? 1 : -1;
          piv.position.copy(s.head)
            .addScaledVector(s.direction, ((i % 7) - 3) * 1.15)
            .addScaledVector(s.side, s4 * (1.6 + rSeed * 2.4));
          piv.position.y += ((i % 5) - 2) * 0.65 + Math.sin(t4 * 2.5 + i) * 0.25;
          piv.rotation.set(i + t4 * 2.5, t4 * 1.8, i * 0.6);
          sc = 0.16 + rSeed * 0.18;
        }
      } else if (shot < WIN_P6_AT) {
        // Phase 5: Massive peeling limestone slabs flipping past camera
        var t5 = ramp(shot, WIN_P5_AT + (i % 8) * 0.14, WIN_P6_AT);
        var rad5 = 1.6 + rSeed * 4.4;
        var flip = t5 * (1.2 + rSeed * 1.5);
        piv.position.set(
          s.target.x + Math.cos(seedAng) * rad5,
          0.36 + Math.pow(t5, 1.35) * (1.8 + rSeed * 3.6),
          s.target.z + Math.sin(seedAng) * rad5
        );
        piv.rotation.set(flip * (i % 2 ? 1 : -1), seedAng, flip * 0.6);
        sc = (0.48 + rSeed * 0.92) * ramp(t5, 0, 0.18);
      } else if (shot < WIN_P7_AT) {
        // Phase 6: Backlit cream fractured slabs orbiting horizontal grind beam (clear of camera center)
        var t6 = shot - WIN_P6_AT;
        var orbitR = 2.0 + rSeed * 2.4;
        var orbAng = seedAng + t6 * (0.45 + rSeed * 0.4);
        var sideShift = Math.sin(orbAng) * 0.9;
        if (sideShift > 0.2) sideShift = -sideShift;
        piv.position.copy(s.head)
          .addScaledVector(s.forward, Math.cos(orbAng) * orbitR)
          .addScaledVector(s.side, sideShift);
        piv.position.y += (i % 2 ? 1 : -1) * (0.75 + rSeed * 1.25);
        piv.rotation.set(seedAng + t6 * 1.8, orbAng, t6 * 1.2);
        sc = 0.28 + rSeed * 0.34;
      } else {
        // Phase 7b: Boulders sucked spirally upward inside vortex without hitting camera lens
        var t7 = clamp01((shot - WIN_P7_VORTEX_AT) / (WIN_P8_AT - WIN_P7_VORTEX_AT));
        var spiralProg = (t7 * 1.15 + (i % 7) * 0.08) % 1.0;
        var funnelR = (1.0 - spiralProg * 0.78) * (1.8 + rSeed * 1.4);
        var swirlAng = seedAng + spiralProg * 7.5;
        piv.position.set(
          s.target.x + Math.cos(swirlAng) * funnelR,
          1.25 + spiralProg * 3.1,
          s.target.z + Math.sin(swirlAng) * funnelR
        );
        piv.rotation.set(shot * 3.5 + i, swirlAng, shot * 2.8);
        sc = (0.28 + rSeed * 0.38) * (1.0 - ramp(spiralProg, 0.75, 1.0));
      }

      if (sc <= 0.002) {
        piv.scale.setScalar(0.001);
      } else {
        piv.scale.set(sc * 1.25, sc * (0.85 + (i % 3) * 0.25), sc);
      }
      piv.updateMatrix();
      s.slabs.setMatrixAt(i, piv.matrix);
    }
    s.slabs.instanceMatrix.needsUpdate = true;
  }

  function updatePhase6And7VFX(s, shot) {
    // Horizontal blue/violet/white speed lines across Phase 6
    var p6Vis = ramp(shot, WIN_P6_AT, WIN_P6_AT + 0.12) * (1 - ramp(shot, WIN_P7_AT - 0.08, WIN_P7_AT));
    s.speedLines.visible = p6Vis > 0.005;
    if (s.speedLines.visible) {
      s.speedLines.material.uniforms.uTime.value = shot;
      s.speedLines.material.uniforms.uOpacity.value = p6Vis;
      var p = s.pivot;
      for (var i = 0; i < s.speedLines.count; i++) {
        p.position.copy(s.head)
          .addScaledVector(s.side, 0.75 + i * 0.42);
        p.position.y -= 0.78 + (i % 2) * 0.16;
        p.quaternion.copy(camera.quaternion);
        p.scale.set(11.5, 2.2 + i * 0.35, 1);
        p.updateMatrix();
        s.speedLines.setMatrixAt(i, p.matrix);
      }
      s.speedLines.instanceMatrix.needsUpdate = true;
    }

    // Violent radial starburst sparks at shot 18.26..19.48s
    var sparkVis = ramp(shot, WIN_P6_SPARK_AT, WIN_P6_SPARK_AT + 0.08) * (1 - ramp(shot, WIN_P7_AT - 0.12, WIN_P7_AT));
    s.sparkVis = sparkVis;
    s.sparkRays.visible = sparkVis > 0.005;
    if (s.sparkRays.visible) {
      var age = shot - WIN_P6_SPARK_AT;
      s.sparkRays.material.uniforms.uTime.value = shot;
      s.sparkRays.material.uniforms.uOpacity.value = sparkVis;
      var pv = s.pivot;
      for (var k = 0; k < s.sparkRays.count; k++) {
        var ang = k * 2.39996 + (k % 3) * 0.12;
        var cycle = (age * (1.8 + (k % 4) * 0.35) + k * 0.19) % 1.0;
        var len = 1.4 + 2.8 * (k % 3 === 0 ? 1.25 : 0.85) * (0.4 + 0.6 * cycle);
        var reach = len * 0.55 + cycle * 1.1;
        var radDir = s.tmpA.copy(s.forward).multiplyScalar(Math.cos(ang)).addScaledVector(UP, Math.sin(ang));
        pv.position.copy(s.head).addScaledVector(radDir, reach);
        pv.quaternion.copy(camera.quaternion);
        pv.rotateZ(ang);
        pv.scale.set(len, k % 3 === 0 ? 0.38 : 0.14, 1);
        pv.updateMatrix();
        s.sparkRays.setMatrixAt(k, pv.matrix);
      }
      s.sparkRays.instanceMatrix.needsUpdate = true;
    }

    // Phase 7a: Tight diagonal (~32°) 3-band molten plasma ribbon (instant dense onset on hard cut)
    var ribbonVis = (shot >= WIN_P7_AT - 0.02 && shot < WIN_P7_VORTEX_AT)
      ? 1.0 - ramp(shot, WIN_P7_VORTEX_AT - 0.04, WIN_P7_VORTEX_AT)
      : 0;
    s.moltenRibbon.visible = ribbonVis > 0.005;
    if (s.moltenRibbon.visible) {
      s.moltenRibbon.position.copy(s.head);
      s.moltenRibbon.quaternion.copy(camera.quaternion);
      s.moltenRibbon.rotateZ(0.56); // ~32° diagonal across screen (bottom-left -> top-right)
      s.moltenRibbon.scale.set(9.6, 1.38, 1);
      s.moltenRibbon.material.uniforms.uTime.value = shot;
      s.moltenRibbon.material.uniforms.uOpacity.value = ribbonVis;
    }

    // Phase 7b: Gravitational lavender/cyan vortex funnel (wide base around viewer, apex up at vortexApex)
    var vortexVis = ramp(shot, WIN_P7_VORTEX_AT, WIN_P7_VORTEX_AT + 0.14) * (1 - ramp(shot, WIN_P8_AT - 0.08, WIN_P8_AT));
    s.vortexVis = vortexVis;
    s.vortexFunnel.visible = vortexVis > 0.005;
    if (s.vortexFunnel.visible) {
      s.vortexFunnel.position.set(s.target.x, 1.55, s.target.z);
      s.vortexFunnel.rotation.set(Math.PI, shot * 0.6, 0);
      s.vortexFunnel.material.uniforms.uTime.value = shot;
      s.vortexFunnel.material.uniforms.uOpacity.value = vortexVis;
    }
  }

  function updateClimaxAndAftermath(s, shot) {
    // Phase 8a/8b: Cracked Obsidian-Crimson Geode Sphere
    var geodeVis = ramp(shot, WIN_P8_AT, WIN_P8_AT + 0.08) * (shot < WIN_P8_BURST_AT ? 1 : 0);
    s.geodeGroup.visible = geodeVis > 0.005;
    if (s.geodeGroup.visible) {
      var crack = ramp(shot, WIN_P8_AT, WIN_P8_BURST_AT - 0.04);
      var wideScale = shot >= WIN_P8_WIDE_AT ? 1.08 + 0.16 * crack : 1.02 + 0.14 * crack;
      s.geodeGroup.position.copy(s.crystalAt);
      s.geodeGroup.rotation.set(shot * 0.32, shot * 0.55, -shot * 0.18);
      s.geodeGroup.scale.setScalar(wideScale);

      var gd = s.geodeGroup.userData;
      gd.core.material.uniforms.uTime.value = shot;
      gd.core.material.uniforms.uCrack.value = crack;
      gd.shell.material.uniforms.uTime.value = shot;
      gd.shell.material.uniforms.uCrack.value = crack;

      var pv = s.pivot;
      for (var i = 0; i < gd.shards.count; i++) {
        var ang = i * 2.39996 + shot * 1.4;
        var rr = 1.08 + crack * 0.65 + (i % 4) * 0.12;
        pv.position.set(
          Math.cos(ang) * rr,
          Math.sin(i * 1.7 + shot * 2.0) * 0.65,
          Math.sin(ang) * rr
        );
        pv.rotation.set(shot * 4 + i, shot * 3, i);
        pv.scale.setScalar(0.55 + (i % 3) * 0.35);
        pv.updateMatrix();
        gd.shards.setMatrixAt(i, pv.matrix);
      }
      gd.shards.instanceMatrix.needsUpdate = true;
    }

    // Phase 8c: 8-to-26-ray Violet Starburst silhouetting Frieren
    var burstVis = ramp(shot, WIN_P8_BURST_AT, WIN_P8_BURST_AT + 0.05) * (1 - ramp(shot, WIN_P9_AT - 0.04, WIN_P9_AT));
    s.violetStarburst.visible = burstVis > 0.005;
    if (s.violetStarburst.visible) {
      var bAge = shot - WIN_P8_BURST_AT;
      var pulseScale = 0.82 + 0.45 * ramp(bAge, 0, 0.18) - 0.28 * ramp(bAge, 0.25, 0.54);
      s.violetStarburst.position.copy(s.target).addScaledVector(UP, 1.85);
      s.violetStarburst.quaternion.copy(camera.quaternion);
      s.violetStarburst.rotateZ(bAge * 0.25);
      s.violetStarburst.scale.setScalar(Math.max(0.2, pulseScale));
      s.violetStarburst.userData.rayMat.uniforms.uTime.value = shot;
      s.violetStarburst.userData.rayMat.uniforms.uOpacity.value = burstVis;
    }

    // Phase 9a: Electric Cyan Voronoi Spatial Fracture Web
    var cyanVis = ramp(shot, WIN_P9_AT, WIN_P9_AT + 0.04) * (1 - ramp(shot, WIN_IMPACT_AT + 0.08, WIN_IMPACT_AT + 0.42));
    s.cyanFracture.visible = cyanVis > 0.005;
    if (s.cyanFracture.visible) {
      s.cyanFracture.position.copy(s.target).addScaledVector(UP, 2.2);
      // Put cylinder UV seam behind the camera (-forward) so the forward web is seamless
      s.cyanFracture.rotation.y = Math.atan2(s.forward.x, s.forward.z) + Math.PI;
      s.cyanFracture.material.uniforms.uTime.value = shot;
      s.cyanFracture.material.uniforms.uOpacity.value = cyanVis;
    }

    // Phase 9b: Tall ragged pale-mist/soot vapor columns
    var mistVis = ramp(shot, WIN_IMPACT_AT - 0.06, WIN_IMPACT_AT + 0.28) * (1 - ramp(shot, WIN_END_AT - 0.45, WIN_END_AT));
    s.mistColumns.visible = mistVis > 0.005;
    if (s.mistColumns.visible) {
      var mAge = shot - WIN_IMPACT_AT;
      s.mistColumns.material.uniforms.uTime.value = shot;
      s.mistColumns.material.uniforms.uOpacity.value = mistVis;
      var pv2 = s.pivot;
      for (var m = 0; m < s.mistColumns.count; m++) {
        var sideAng = ((m / s.mistColumns.count) - 0.5) * Math.PI * 1.45;
        var dist = 3.2 + (m % 3) * 1.75;
        var colDir = s.tmpA.copy(s.forward).multiplyScalar(Math.cos(sideAng)).addScaledVector(s.side, Math.sin(sideAng));
        pv2.position.copy(s.target).addScaledVector(colDir, dist);
        pv2.position.y = 2.6 + (m % 4) * 0.45 + mAge * 0.28;
        pv2.quaternion.copy(camera.quaternion);
        pv2.rotateZ(((m % 3) - 1) * 0.14);
        var w = 0.85 + (m % 3) * 0.35;
        pv2.scale.set(w, 0.9 + 0.25 * (m % 3), 1);
        pv2.updateMatrix();
        s.mistColumns.setMatrixAt(m, pv2.matrix);
      }
      s.mistColumns.instanceMatrix.needsUpdate = true;
    }

    // Drifting ice-blue bokeh motes (briefly at Phase 1 whiteout flash & richly in Phase 9 aftermath)
    var flash1Bokeh = ramp(shot, WIN_FLASH1_AT - 0.10, WIN_FLASH1_AT) * (1 - ramp(shot, WIN_FLASH1_AT + 0.12, WIN_FLASH1_AT + 0.45));
    var p9Bokeh = ramp(shot, WIN_IMPACT_AT, WIN_IMPACT_AT + 0.35) * (1 - ramp(shot, WIN_END_AT - 0.38, WIN_END_AT));
    var bokehOp = Math.max(flash1Bokeh * 0.75, p9Bokeh);
    s.bokehMotes.visible = bokehOp > 0.005;
    if (s.bokehMotes.visible) {
      s.bokehMotes.material.uniforms.uTime.value = shot;
      s.bokehMotes.material.uniforms.uOpacity.value = bokehOp;
      var posAttr = s.bokehMotes.geometry.getAttribute('position');
      var anchor = flash1Bokeh > p9Bokeh ? s.palmAt : s.target;
      var span = flash1Bokeh > p9Bokeh ? 2.4 : 6.4;
      for (var b = 0; b < posAttr.count; b++) {
        var ba = b * 2.39996 + shot * 0.18;
        var br = 0.6 + ((b * 13 % 29) / 29) * span;
        var bh = 0.4 + ((b * 17 % 31) / 31) * (flash1Bokeh > p9Bokeh ? 1.8 : 4.8) + (shot * 0.24) % 1.2;
        posAttr.setXYZ(b, anchor.x + Math.cos(ba) * br, bh, anchor.z + Math.sin(ba) * br);
      }
      posAttr.needsUpdate = true;
    }

    // Blast point light + flash overlay + screen warp curtain
    var flash1 = ramp(shot, WIN_FLASH1_AT - 0.12, WIN_FLASH1_AT) * (1 - ramp(shot, WIN_FLASH1_AT + 0.04, WIN_FLASH1_AT + 0.32));
    var sparkFlash = shot >= WIN_P6_SPARK_AT && shot < WIN_P7_AT
      ? 0.25 * (1 - ramp(shot, WIN_P6_SPARK_AT, WIN_P6_SPARK_AT + 0.35))
      : 0;
    var burstFlash = shot >= WIN_P8_BURST_AT && shot < WIN_P9_AT
      ? 0.55 * (1 - ramp(shot, WIN_P8_BURST_AT + 0.04, WIN_P9_AT))
      : 0;
    var flash9 = ramp(shot, WIN_IMPACT_AT - 0.06, WIN_IMPACT_AT) * (1 - ramp(shot, WIN_IMPACT_AT + 0.05, WIN_IMPACT_AT + 0.44));

    var flashAmt = Math.max(flash1 * 0.88, sparkFlash, burstFlash, flash9 * 0.92);
    s.flash = flashAmt;

    if (flashEl && flashAmt > 0.002) {
      if (flash9 >= Math.max(flash1, burstFlash, sparkFlash)) {
        flashEl.style.background = 'radial-gradient(ellipse at 50% 48%, #ffffff 10%, #e9f5f9 54%, #a7e6e7 100%)';
      } else if (burstFlash > flash1) {
        flashEl.style.background = 'radial-gradient(ellipse at 50% 48%, #f5eff9 8%, #a44be3 54%, #48129f 100%)';
      } else if (sparkFlash > flash1) {
        flashEl.style.background = 'radial-gradient(ellipse at 50% 50%, #fafabc 6%, #f28d3a 58%, #6a1008 100%)';
      } else {
        flashEl.style.background = 'radial-gradient(ellipse at 54% 48%, #ffffff 12%, #eaf4f8 58%, #b8d2e2 100%)';
      }
    }
    setFlash(flashAmt);

    // Screen-space warp / dark vignette / cyan whiteout curtain
    var warpStrength = shot < WIN_P2_AT
      ? 0.85 * ramp(shot, WIN_ONSET_AT + 0.25, WIN_ONSET_AT + 0.85)
      : 0;
    var vignette = (shot >= WIN_P6_AT && shot < WIN_P9_AT) ? 0.82 : (shot >= WIN_P4_AT && shot < WIN_P5_AT ? 0.45 : 0.18);
    s.warpCurtain.visible = warpStrength > 0.01 || vignette > 0.01 || flash9 > 0.01;
    s.warpCurtain.material.uniforms.uTime.value = shot;
    s.warpCurtain.material.uniforms.uWarpStrength.value = warpStrength;
    s.warpCurtain.material.uniforms.uVignette.value = vignette * (1 - ramp(shot, WIN_END_AT - 0.5, WIN_END_AT));
    s.warpCurtain.material.uniforms.uCyanWhiteout.value = flash9 * 0.55;

    // Blast point light choreography
    if (burstVis > 0.01) {
      s.blastLight.position.copy(s.target).addScaledVector(UP, 2.0);
      s.blastLight.color.setHex(0xa44be3);
      s.blastLight.intensity = burstVis * 6.5;
    } else if (cyanVis > 0.01 || flash9 > 0.01) {
      s.blastLight.position.copy(s.target).addScaledVector(UP, 2.0);
      s.blastLight.color.setHex(0xa7e6e7);
      s.blastLight.intensity = Math.max(cyanVis * 5.2, flash9 * 9.5);
    } else if (geodeVis > 0.01) {
      s.blastLight.position.copy(s.crystalAt);
      s.blastLight.color.setHex(0xe46380);
      s.blastLight.intensity = 2.0 + 6.5 * ramp(shot, WIN_P8_AT, WIN_P8_BURST_AT);
    } else if (s.vortexVis > 0.01) {
      s.blastLight.position.copy(s.vortexApex);
      s.blastLight.color.setHex(0x967ea2);
      s.blastLight.intensity = s.vortexVis * 6.8;
    } else if (s.sparkVis > 0.01) {
      s.blastLight.position.copy(s.head);
      s.blastLight.color.setHex(0xf28d3a);
      s.blastLight.intensity = s.sparkVis * 9.0;
    } else {
      s.blastLight.intensity = 0;
    }
  }

  function computeWindStrength(shot) {
    if (shot < WIN_P2_AT) return 0.18 + 0.30 * ramp(shot, WIN_FLASH1_AT - 0.1, WIN_FLASH1_AT + 0.15) * (1 - ramp(shot, WIN_FLASH1_AT + 0.3, WIN_FLASH1_AT + 0.8));
    if (shot < WIN_P2_CUT_AT) return 0.65;
    if (shot < WIN_P3_AT) return 0.95;
    if (shot < WIN_P4_AT) return 0.85;
    if (shot < WIN_P5_AT) return 1.00;
    if (shot < WIN_P6_AT) return 0.80;
    if (shot < WIN_P7_AT) return shot >= WIN_P6_SPARK_AT ? 1.00 : 0.90;
    if (shot < WIN_P8_AT) return 0.95;
    if (shot < WIN_P8_BURST_AT) return 0.35 + 0.25 * ramp(shot, WIN_P8_WIDE_AT, WIN_P8_BURST_AT);
    if (shot < WIN_P9_AT) return 1.00;
    if (shot < WIN_IMPACT_AT + 0.2) return 0.92;
    return 0.65 * (1 - ramp(shot, WIN_IMPACT_AT + 0.2, WIN_END_AT)) + 0.12;
  }

  function landWinningPiece(s) {
    if (s.fired) return;
    s.fired = true;
    if (s.piece) {
      s.piece.position.copy(s.target);
      s.piece.quaternion.copy(s.flat);
      s.piece.scale.copy(UNIT_SCALE);
      if (s.pieceStart && s.pieceStart.emissive) {
        s.piece.material.emissive.setHex(0x000000);
        s.piece.material.emissiveIntensity = 0;
      }
    }
    if (typeof s.callbacks.onLand === 'function') s.callbacks.onLand();
  }

  function impactWinningMove(s) {
    if (s.impacted) return;
    landWinningPiece(s);
    if (seq !== s) return;
    s.impacted = true;
    if (typeof s.callbacks.onImpact === 'function') s.callbacks.onImpact(s.target);
  }

  function skipWinningMove() {
    var s = seq;
    if (!s || s.type !== 'winning_move') return false;
    impactWinningMove(s);
    if (seq === s) finish();
    return true;
  }

  function updateWinningMove(s) {
    var shot = s.t + WIN_SOURCE_OFFSET;
    s.shot = shot;
    s.phase = computeWinningPhase(shot);
    s.wind = computeWindStrength(shot);

    updateVictoryLighting(s, shot);
    updateVictoryPathAndCamera(s, shot);
    updateVictoryPiece(s, shot);
    updateSingularityAndWarp(s, shot);
    updatePhase2And3(s, shot);
    updateCelClouds(s, shot);
    updateFloorAndSlabs(s, shot);
    updatePhase6And7VFX(s, shot);
    updateClimaxAndAftermath(s, shot);

    if (shot >= WIN_IMPACT_AT) impactWinningMove(s);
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
    // The reference recording uses real time, even if a rendered frame is delayed.
    var duration = WIN_END_AT - WIN_SOURCE_OFFSET;
    s.t = Math.min(duration, Math.max(s.t, (performance.now() - s.startedAt) * 0.001));
    updateWinningMove(s);
    if (seq === s && s.t >= duration) finish();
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
        if ((obj.isMesh || obj.isSprite || obj.isPoints) && obj.frustumCulled) {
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

  function getWinningState() {
    if (!seq || seq.type !== 'winning_move') return null;
    return {
      t: seq.t,
      shot: seq.shot,
      phase: seq.phase,
      wind: seq.wind,
      flash: seq.flash,
      casterPos: seq.caster.clone(),
      targetPos: seq.target.clone()
    };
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
    if (!startFlareTexture) startFlareTexture = drawStarFlareTexture();
    if (!startSealTextures) {
      startSealTextures = { outer: drawStartOuterSeal(), inner: drawStartInnerSeal() };
    }
    if (renderer) {
      renderer.initTexture(startSealTextures.outer);
      renderer.initTexture(startSealTextures.inner);
      renderer.initTexture(startFlareTexture);
    }
  }

  HW06.Magic = {
    init: init,
    createCircle: createCircle,
    playStartTransition: playStartTransition,
    preloadWinningMove: preloadWinningMove,
    playWinningMove: playWinningMove,
    skipWinningMove: skipWinningMove,
    cancel: cancel,
    update: update,
    getWinningState: getWinningState,
    isActive: function () { return seq ? seq.type : null; }
  };
})();
