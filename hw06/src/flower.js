(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});
  var TILE_EDGE = 6.05;
  var STEM_HEIGHT = 0.58;
  var FULL_BLOOM_AGE = 0.83;
  var bloomTime = { value: 0 };
  var group = null;
  var world = null;
  var flowers = [];
  var delays = null;
  var bloomEnd = 0;

  function makeStalk() {
    var h = STEM_HEIGHT;
    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      // Two crossed faces keep the stem visible from every direction.
      -0.022, 0, 0, 0.022, 0, 0, 0.012, h, 0,
      -0.022, 0, 0, 0.012, h, 0, -0.012, h, 0,
      0, 0, -0.022, 0, h, -0.012, 0, h, 0.012,
      0, 0, -0.022, 0, h, 0.012, 0, 0, 0.022,
      // Two folded leaves angled off the stem.
      0, 0.16, 0, 0.11, 0.24, -0.045, 0.22, 0.34, 0.016,
      0, 0.16, 0, 0.22, 0.34, 0.016, 0.108, 0.28, 0.05,
      0, 0.28, 0, -0.098, 0.37, 0.042, -0.18, 0.43, -0.008,
      0, 0.28, 0, -0.18, 0.43, -0.008, -0.10, 0.39, -0.04
    ], 3));
    geometry.computeVertexNormals();
    return geometry;
  }

  function crownPoint(angle, radius, lift) {
    var z = Math.sin(angle) * radius;
    return [Math.cos(angle) * radius, STEM_HEIGHT + lift + z * 0.48, z];
  }

  function makeCrown() {
    var positions = [];
    var colors = [];
    var white = new THREE.Color(0xffffff);
    var fold = new THREE.Color(0xe8d2ef);
    var gold = new THREE.Color(0xffa531);

    function face(a, b, c, color) {
      positions.push(...a, ...b, ...c);
      for (var v = 0; v < 3; v++) colors.push(color.r, color.g, color.b);
    }

    for (var i = 0; i < 6; i++) {
      var angle = i * Math.PI / 3;
      var root = crownPoint(angle, 0.035, 0);
      var left = crownPoint(angle - 0.45, 0.148, 0.009);
      var right = crownPoint(angle + 0.45, 0.148, 0.009);
      var tip = crownPoint(angle, 0.205, 0.024);
      var ridge = crownPoint(angle, 0.131, 0.043);
      face(root, ridge, left, white);
      face(ridge, tip, left, white);
      face(root, right, ridge, fold);
      face(ridge, right, tip, fold);
      face([0, STEM_HEIGHT + 0.045, 0], crownPoint(angle + Math.PI / 3, 0.056, 0.022),
        crownPoint(angle, 0.056, 0.022), gold);
    }

    var geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    return geometry;
  }

  function makeMaterial(isCrown) {
    var material = new THREE.MeshStandardMaterial({
      color: isCrown ? 0xffffff : new THREE.Color(0x3c784b).convertSRGBToLinear(),
      roughness: 0.87,
      side: THREE.DoubleSide,
      vertexColors: isCrown
    });
    material.customProgramCacheKey = function () { return isCrown ? 'flower-crown' : 'flower-stalk'; };
    material.onBeforeCompile = function (shader) {
      shader.uniforms.bloomTime = bloomTime;
      shader.vertexShader = 'uniform float bloomTime;\nattribute float bloomDelay;\n' + shader.vertexShader;
      // Animate the wave in the vertex shader so the instance transforms stay static.
      var growth = '#include <begin_vertex>\n' +
        'float blossomAge = bloomTime - bloomDelay;\n' +
        'float stalkGrowth = smoothstep(0.0, 0.52, blossomAge);\n';
      growth += isCrown
        ? 'float opening = smoothstep(0.17, ' + FULL_BLOOM_AGE + ', blossomAge);\n' +
          'transformed *= opening;\n' +
          'transformed.y += ' + STEM_HEIGHT + ' * (stalkGrowth - opening);\n'
        : 'transformed.xz *= stalkGrowth;\ntransformed.y *= stalkGrowth;\n';
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', growth);
    };
    return material;
  }

  function scatterFlowers() {
    var seed = 7562;
    function random() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    var colliders = world ? world.colliders : [];
    var radius = (world ? world.clearingRadius : 14.8) - 0.8;
    for (var x = -radius; x <= radius; x += 0.73) {
      for (var z = -radius; z <= radius; z += 0.73) {
        var px = x + (random() - 0.5) * 0.68;
        var pz = z + (random() - 0.5) * 0.68;
        if (Math.hypot(px, pz) > radius || (Math.abs(px) < TILE_EDGE && Math.abs(pz) < TILE_EDGE)) continue;
        if (colliders.some(function (obstacle) {
          var margin = obstacle.kind === 'pond' ? 1.0 : 0.78;
          return Math.hypot(px - obstacle.x, pz - obstacle.z) < obstacle.radius + margin;
        })) continue;

        var drift = 0.5 + 0.5 * Math.sin(px * 0.56 + Math.sin(pz * 0.58));
        if (random() > 0.61 + drift * 0.35) continue;
        flowers.push({
          x: px,
          z: pz,
          rotation: random() * Math.PI * 2,
          width: 0.62 + random() * 0.59,
          height: 0.48 + random() * 0.87,
          tint: Math.floor(random() * 6),
          delay: random() * 0.24
        });
      }
    }
  }

  function buildField() {
    scatterFlowers();
    delays = new THREE.InstancedBufferAttribute(new Float32Array(flowers.length), 1);
    delays.setUsage(THREE.DynamicDrawUsage);
    var stems = new THREE.InstancedMesh(makeStalk(), makeMaterial(false), flowers.length);
    var crowns = new THREE.InstancedMesh(makeCrown(), makeMaterial(true), flowers.length);
    stems.name = 'FlowerStems';
    crowns.name = 'FlowerBlooms';
    stems.geometry.setAttribute('bloomDelay', delays);
    crowns.geometry.setAttribute('bloomDelay', delays);

    var transform = new THREE.Object3D();
    var palette = [0xfff4d7, 0xffc35e, 0xf484ad, 0xb191f3, 0x79b7f6, 0xf8a67d].map(function (hex) {
      return new THREE.Color(hex).convertSRGBToLinear().multiplyScalar(0.68);
    });
    for (var i = 0; i < flowers.length; i++) {
      var flower = flowers[i];
      transform.position.set(flower.x, 0.012, flower.z);
      transform.rotation.y = flower.rotation;
      transform.scale.set(flower.width, flower.height, flower.width);
      transform.updateMatrix();
      stems.setMatrixAt(i, transform.matrix);
      crowns.setMatrixAt(i, transform.matrix);
      crowns.setColorAt(i, palette[flower.tint]);
    }
    group.add(stems, crowns);
  }

  function init(scene, worldData) {
    if (group) {
      if (group.parent) group.parent.remove(group);
      group.children.forEach(function (batch) {
        batch.geometry.dispose();
        batch.material.dispose();
        batch.dispose();
      });
    }

    world = worldData;
    flowers = [];
    delays = null;
    group = new THREE.Group();
    group.name = 'HW06_FlowerField';
    scene.add(group);
    buildField();
    clear();
    return group;
  }

  function play(origin) {
    if (!group) return;

    var nearest = Infinity;
    for (var i = 0; i < flowers.length; i++) {
      var flower = flowers[i];
      var distance = Math.hypot(flower.x - origin.x, flower.z - origin.z);
      delays.setX(i, distance);
      nearest = Math.min(nearest, distance);
    }

    bloomTime.value = 0;
    bloomEnd = 0;
    for (var j = 0; j < flowers.length; j++) {
      var delay = (delays.getX(j) - nearest) * 0.092 + flowers[j].delay;
      delays.setX(j, delay);
      bloomEnd = Math.max(bloomEnd, delay + FULL_BLOOM_AGE);
    }
    delays.needsUpdate = true;
    group.visible = true;
  }

  function update(dt) {
    if (bloomTime.value < bloomEnd) bloomTime.value = Math.min(bloomEnd, bloomTime.value + dt);
  }

  function clear() {
    bloomTime.value = 0;
    bloomEnd = 0;
    if (group) group.visible = false;
  }

  HW06.FlowerField = { init: init, play: play, update: update, clear: clear };
})();
