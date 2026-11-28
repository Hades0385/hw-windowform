(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});
  var DURATION = 3.05;
  var MOTES_PER_CELL = 12;
  var CAPACITY = 9 * MOTES_PER_CELL;
  var TAU = Math.PI * 2;
  var group = null;
  var points = null;
  var pieces = [];
  var glowingPieces = [];
  var motes = [];
  var elapsed = 0;

  function smoothstep(from, to, value) {
    var t = Math.max(0, Math.min(1, (value - from) / (to - from)));
    return t * t * (3 - 2 * t);
  }

  function makeBatch() {
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CAPACITY * 3), 3)
      .setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('moteColor', new THREE.BufferAttribute(new Float32Array(CAPACITY * 3), 3));
    geometry.setAttribute('moteSize', new THREE.BufferAttribute(new Float32Array(CAPACITY), 1)
      .setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('moteOpacity', new THREE.BufferAttribute(new Float32Array(CAPACITY), 1)
      .setUsage(THREE.DynamicDrawUsage));

    var material = new THREE.ShaderMaterial({
      uniforms: { pixelScale: { value: 400 } },
      vertexShader: [
        'uniform float pixelScale;',
        'attribute vec3 moteColor;',
        'attribute float moteSize;',
        'attribute float moteOpacity;',
        'varying vec3 vColor;',
        'varying float vOpacity;',
        'void main() {',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  gl_Position = projectionMatrix * mv;',
        '  gl_PointSize = clamp(moteSize * pixelScale / max(-mv.z, 0.8), 3.0, 45.0);',
        '  vColor = moteColor;',
        '  vOpacity = moteOpacity;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'varying vec3 vColor;',
        'varying float vOpacity;',
        'void main() {',
        '  float radius = length(gl_PointCoord - vec2(0.5)) * 2.0;',
        '  float aura = 1.0 - smoothstep(0.23, 0.92, radius);',
        '  float core = 1.0 - smoothstep(0.10, 0.22, radius);',
        '  float alpha = vOpacity * (0.52 * aura + 0.48 * core);',
        '  if (alpha < 0.008) discard;',
        '  gl_FragColor = vec4(mix(vColor * 0.68, vec3(1.0), core * 0.78), alpha);',
        '  #include <encodings_fragment>',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      toneMapped: false
    });

    var batch = new THREE.Points(geometry, material);
    var viewport = new THREE.Vector4();
    batch.name = 'DrawFireflyMotes';
    batch.frustumCulled = false;
    batch.onBeforeRender = function (renderer, scene, camera) {
      renderer.getCurrentViewport(viewport);
      material.uniforms.pixelScale.value = viewport.w * camera.projectionMatrix.elements[5] * 0.5;
    };
    return batch;
  }

  function init(scene, worldData) {
    clear();
    if (group) {
      group.removeFromParent();
      points.geometry.dispose();
      points.material.dispose();
    }

    pieces = worldData ? worldData.xPieces.concat(worldData.oPieces) : [];
    group = new THREE.Group();
    group.name = 'HW06_DrawFireflies';
    group.visible = false;
    points = makeBatch();
    points.geometry.setDrawRange(0, 0);
    group.add(points);
    scene.add(group);
  }

  function watchPlacedPieces(board) {
    glowingPieces = pieces.filter(function (piece) {
      return piece.state === 'placed' && board[piece.cellIndex] === piece.symbol;
    }).map(function (piece) {
      var material = piece.mesh.material;
      return {
        material: material,
        color: material.emissive.clone(),
        intensity: material.emissiveIntensity,
        tint: piece.symbol === 'X' ? 0xff9d34 : 0x48b9ff
      };
    });
  }

  function play(board) {
    if (!group) return;
    clear();
    var center = HW06.World.getCellWorldPos(4);
    watchPlacedPieces(board);

    var color = points.geometry.getAttribute('moteColor');
    var gold = new THREE.Color(0xffaf32).convertSRGBToLinear();
    var blue = new THREE.Color(0x46b8fc).convertSRGBToLinear();
    for (var cell = 0; cell < board.length; cell++) {
      var symbol = board[cell];
      if (symbol !== 'X' && symbol !== 'O') continue;

      var origin = HW06.World.getPieceLandingPos(cell);
      var tint = symbol === 'X' ? gold : blue;
      for (var i = 0; i < MOTES_PER_CELL; i++) {
        var angle = i / MOTES_PER_CELL * TAU + cell * 0.47 + Math.random() * 0.3;
        var birthRadius = 0.26 + Math.random() * 0.78;
        var crossingAngle = angle + (symbol === 'X' ? 0.85 : -0.85);
        var crossingRadius = 0.12 + Math.random() * 0.65;
        color.setXYZ(motes.length, tint.r, tint.g, tint.b);
        motes.push({
          x: origin.x + Math.cos(angle) * birthRadius,
          y: origin.y + 0.2 + Math.random() * 0.22,
          z: origin.z + Math.sin(angle) * birthRadius,
          meetX: center.x + Math.cos(crossingAngle) * crossingRadius,
          meetY: center.y + 1.82 + Math.random() * 0.65,
          meetZ: center.z + Math.sin(crossingAngle) * crossingRadius,
          angle: crossingAngle,
          size: 0.22 + Math.random() * 0.18,
          distance: 8.0 + Math.random() * 9.0,
          endY: 0.9 + Math.random() * 2.9,
          liftAt: 0.055 + Math.random() * 0.32,
          meetAt: 0.89 + Math.random() * 0.28,
          fadeAt: 2.05 + Math.random() * 0.45,
          phase: Math.random() * TAU,
          direction: symbol === 'X' ? 1 : -1
        });
      }
    }

    color.needsUpdate = true;
    points.geometry.setDrawRange(0, motes.length);
    group.visible = motes.length > 0;
    update(0);
  }

  function update(dt) {
    if (!group || !group.visible) return;
    elapsed += dt;
    if (elapsed >= DURATION) {
      clear();
      return;
    }

    var glow = smoothstep(0.02, 0.23, elapsed) * (1 - smoothstep(0.54, 1.14, elapsed));
    for (var p = 0; p < glowingPieces.length; p++) {
      var piece = glowingPieces[p];
      piece.material.emissive.setHex(piece.tint);
      piece.material.emissiveIntensity = 0.76 * glow;
    }

    var geometry = points.geometry;
    var position = geometry.getAttribute('position');
    var size = geometry.getAttribute('moteSize');
    var opacity = geometry.getAttribute('moteOpacity');
    for (var i = 0; i < motes.length; i++) {
      var mote = motes[i];
      var x, y, z;
      if (elapsed <= mote.meetAt) {
        var converge = smoothstep(mote.liftAt + 0.12, mote.meetAt, elapsed);
        var rise = smoothstep(mote.liftAt, mote.meetAt, elapsed);
        var arc = Math.sin(converge * Math.PI) * 0.97 * mote.direction;
        x = mote.x + (mote.meetX - mote.x) * converge + Math.cos(mote.angle) * arc;
        y = mote.y + (mote.meetY - mote.y) * rise + Math.sin(rise * Math.PI) * 0.37;
        z = mote.z + (mote.meetZ - mote.z) * converge + Math.sin(mote.angle) * arc;
      } else {
        var outward = (elapsed - mote.meetAt) / (DURATION - mote.meetAt);
        var distance = mote.distance * outward * (2 - outward);
        var driftAngle = mote.angle + mote.direction * outward * 0.68;
        x = mote.meetX + Math.cos(driftAngle) * distance;
        y = mote.meetY + (mote.endY - mote.meetY) * outward + Math.sin(outward * Math.PI) * 0.48;
        z = mote.meetZ + Math.sin(driftAngle) * distance;
      }

      var blink = 0.79 + Math.sin(elapsed * 12 + mote.phase) * 0.21;
      var fade = smoothstep(mote.liftAt, mote.liftAt + 0.17, elapsed)
        * (1 - smoothstep(mote.fadeAt, DURATION, elapsed));
      position.setXYZ(i, x, y, z);
      size.setX(i, mote.size * (0.76 + 0.24 * blink));
      opacity.setX(i, fade * blink);
    }
    position.needsUpdate = true;
    size.needsUpdate = true;
    opacity.needsUpdate = true;
  }

  function clear() {
    for (var i = 0; i < glowingPieces.length; i++) {
      var piece = glowingPieces[i];
      piece.material.emissive.copy(piece.color);
      piece.material.emissiveIntensity = piece.intensity;
    }
    glowingPieces.length = 0;
    motes.length = 0;
    elapsed = 0;
    if (group) {
      group.visible = false;
      points.geometry.setDrawRange(0, 0);
    }
  }

  HW06.Fireflies = { init: init, play: play, update: update, clear: clear };
})();
