(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  var CLEARING_RADIUS = 14.8;
  var CELL_SIZE = 3.05;
  var CELL_STEP = 3.55;
  var GRID_TOP_Y = 0.32;
  var PIECE_HALF_THICK = 0.17;
  var PIECE_REST_PITCH = -0.92;

  var state = {
    scene: null,
    root: null,
    piecesGroup: null,
    gridCells: [],
    xPieces: [],
    oPieces: [],
    allPieces: [],
    pieceById: {},
    colliders: [],
    cameraObstacles: [],
    swayTrees: [],
    clouds: [],
    waterTex: null,
    bobberGroup: null,
    rippleRings: [],
    ambientLeaves: null,
    particles: [],
    particleGroup: null,
    pieceAnims: [],
    slabRecovers: [],
    hoveredCell: -1,
    hoveredCellValid: true,
    hoveredPiece: null,
    warningCell: -1,
    winGroup: null,
    winData: null
  };

  function seededRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Merge non-indexed transformed geometries into one crisp BufferGeometry
  function mergePartGeometries(geometries) {
    var converted = [];
    var totalVerts = 0;

    for (var i = 0; i < geometries.length; i++) {
      var g = geometries[i].index ? geometries[i].toNonIndexed() : geometries[i];
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) {
        var count = g.attributes.position.count;
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      converted.push(g);
      totalVerts += g.attributes.position.count;
    }

    var positions = new Float32Array(totalVerts * 3);
    var normals = new Float32Array(totalVerts * 3);
    var uvs = new Float32Array(totalVerts * 2);

    var offset = 0;
    for (var j = 0; j < converted.length; j++) {
      var src = converted[j];
      var posArr = src.attributes.position.array;
      var normArr = src.attributes.normal.array;
      var uvArr = src.attributes.uv.array;
      var vCount = src.attributes.position.count;

      positions.set(posArr, offset * 3);
      normals.set(normArr, offset * 3);
      uvs.set(uvArr, offset * 2);
      offset += vCount;
      src.dispose();
    }

    var merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    merged.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    merged.computeBoundingSphere();
    merged.computeBoundingBox();
    return merged;
  }

  function createGiantXGeometry() {
    var parts = [];
    var beamLen = 2.24;
    var beamWidth = 0.42;
    var beamHeight = 0.34;

    var bar1 = new THREE.BoxGeometry(beamLen, beamHeight, beamWidth);
    bar1.rotateY(Math.PI / 4);
    parts.push(bar1);

    var bar2 = new THREE.BoxGeometry(beamLen, beamHeight, beamWidth);
    bar2.rotateY(-Math.PI / 4);
    // Slight vertical micro-offset avoids coplanar z-fighting at the crossing
    bar2.translate(0, 0.004, 0);
    parts.push(bar2);

    // Chunky wooden end caps give silhouette character
    var endDist = beamLen * 0.48;
    var angles = [Math.PI / 4, -Math.PI / 4, (5 * Math.PI) / 4, (-3 * Math.PI) / 4];
    for (var i = 0; i < angles.length; i++) {
      var cap = new THREE.BoxGeometry(0.18, beamHeight * 0.9, beamWidth * 1.12);
      cap.rotateY(angles[i]);
      cap.translate(
        Math.cos(angles[i]) * endDist,
        0,
        -Math.sin(angles[i]) * endDist
      );
      parts.push(cap);
    }

    return mergePartGeometries(parts);
  }

  function createGiantOGeometry() {
    var parts = [];
    var segments = 10;
    var ringRadius = 0.78;
    var segLen = 2 * ringRadius * Math.tan(Math.PI / segments) + 0.14;
    var segThick = 0.38;
    var segHeight = 0.34;

    for (var i = 0; i < segments; i++) {
      var a = (i / segments) * Math.PI * 2;
      var seg = new THREE.BoxGeometry(segThick, segHeight, segLen);
      seg.rotateY(-a);
      seg.translate(Math.cos(a) * ringRadius, (i % 2) * 0.002, Math.sin(a) * ringRadius);
      parts.push(seg);
    }

    return mergePartGeometries(parts);
  }

  function addWoodLashingAndPegs(pieceMesh, symbol, pieceId) {
    if (symbol === 'X') {
      var ropeMat = new THREE.MeshStandardMaterial({
        color: 0xe6d29a,
        roughness: 0.92,
        metalness: 0.04
      });
      var wrap1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.12), ropeMat);
      wrap1.rotation.y = Math.PI / 4;
      wrap1.castShadow = true;
      wrap1.userData.pieceId = pieceId;
      pieceMesh.add(wrap1);

      var wrap2 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.38, 0.12), ropeMat);
      wrap2.rotation.y = -Math.PI / 4;
      wrap2.castShadow = true;
      wrap2.userData.pieceId = pieceId;
      pieceMesh.add(wrap2);

      // Warm terracotta accent nail pegs on the 4 arms
      var pegMat = new THREE.MeshStandardMaterial({
        color: 0xb93c28,
        roughness: 0.55
      });
      var offsets = [
        [0.64, 0.64],
        [-0.64, -0.64],
        [0.64, -0.64],
        [-0.64, 0.64]
      ];
      for (var i = 0; i < offsets.length; i++) {
        var peg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.38, 8), pegMat);
        peg.position.set(offsets[i][0], 0, offsets[i][1]);
        peg.userData.pieceId = pieceId;
        pieceMesh.add(peg);
      }
    } else {
      // Teal-painted rustic wood pegs around the golden oak O ring
      var pegMatO = new THREE.MeshStandardMaterial({
        color: 0x2d8a8a,
        roughness: 0.58
      });
      var ringR = 0.78;
      for (var k = 0; k < 5; k++) {
        var a = (k / 5) * Math.PI * 2 + 0.3;
        var dowel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.39, 8), pegMatO);
        dowel.position.set(Math.cos(a) * ringR, 0, Math.sin(a) * ringR);
        dowel.userData.pieceId = pieceId;
        pieceMesh.add(dowel);
      }
    }
  }

  function createCradleStand(x, z, rotY, accentColor) {
    var stand = new THREE.Group();
    stand.position.set(x, 0, z);
    stand.rotation.y = rotY;

    var barkTex = HW06.Textures ? HW06.Textures.getBarkTexture() : null;
    var darkWoodTex = HW06.Textures ? HW06.Textures.getWoodTexture('darkWood') : null;

    var stumpMat = new THREE.MeshStandardMaterial({
      map: barkTex,
      color: 0x8b6a4e,
      roughness: 0.9
    });
    var railMat = new THREE.MeshStandardMaterial({
      map: darkWoodTex,
      color: 0x9b744f,
      roughness: 0.85
    });
    var flagMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      roughness: 0.6
    });

    // Two chunky notched side stumps + connecting cradle beam
    for (var s = -1; s <= 1; s += 2) {
      var stump = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.68, 7), stumpMat);
      stump.position.set(s * 0.56, 0.34, 0);
      stump.castShadow = true;
      stump.receiveShadow = true;
      stand.add(stump);
    }

    var cross = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 0.24), railMat);
    cross.position.set(0, 0.52, 0.08);
    cross.castShadow = true;
    cross.receiveShadow = true;
    stand.add(cross);

    var backRest = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.16), railMat);
    backRest.position.set(0, 0.85, -0.26);
    backRest.castShadow = true;
    stand.add(backRest);

    // Side team color ribbon marker so players spot X vs O racks from afar
    var tag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), flagMat);
    tag.position.set(0.56, 0.72, 0.14);
    tag.castShadow = true;
    stand.add(tag);

    return stand;
  }

  function buildLightingAndSky(scene) {
    scene.background = new THREE.Color(0x8cdaf5);
    scene.fog = new THREE.Fog(0xa4e3ef, 24, 62);

    var hemi = new THREE.HemisphereLight(0xfff5d4, 0x3b7a44, 0.88);
    hemi.position.set(0, 30, 0);
    state.root.add(hemi);

    var sun = new THREE.DirectionalLight(0xfff1c7, 1.32);
    sun.position.set(16, 26, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 65;
    sun.shadow.camera.left = -18;
    sun.shadow.camera.right = 18;
    sun.shadow.camera.top = 18;
    sun.shadow.camera.bottom = -18;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    state.root.add(sun);

    var fill = new THREE.DirectionalLight(0x9be0ff, 0.34);
    fill.position.set(-14, 11, -14);
    state.root.add(fill);

    // Stylized puffy cartoon clouds drifting across the forest sky
    var cloudMat = new THREE.MeshStandardMaterial({
      color: 0xfffcf2,
      roughness: 0.95,
      emissive: 0xfff6dd,
      emissiveIntensity: 0.12
    });
    var cloudCoords = [
      [-18, 19, -22, 1.4],
      [14, 21, -25, 1.6],
      [25, 18, 6, 1.2],
      [-24, 20, 10, 1.35],
      [2, 23, 24, 1.5]
    ];
    for (var c = 0; c < cloudCoords.length; c++) {
      var cc = cloudCoords[c];
      var cg = new THREE.Group();
      cg.position.set(cc[0], cc[1], cc[2]);
      cg.scale.setScalar(cc[3]);
      var puffOffsets = [
        [0, 0, 0, 1.8],
        [-1.6, -0.3, 0.2, 1.3],
        [1.6, -0.25, -0.1, 1.35],
        [0.3, 0.7, 0.1, 1.25]
      ];
      for (var p = 0; p < puffOffsets.length; p++) {
        var puff = new THREE.Mesh(
          new THREE.IcosahedronGeometry(puffOffsets[p][3], 1),
          cloudMat
        );
        puff.position.set(puffOffsets[p][0], puffOffsets[p][1], puffOffsets[p][2]);
        cg.add(puff);
      }
      cg.userData.baseX = cc[0];
      cg.userData.phase = c * 1.3;
      state.clouds.push(cg);
      state.root.add(cg);
    }
  }

  function buildGroundAndPond() {
    var groundTex = HW06.Textures ? HW06.Textures.getGroundTexture() : null;
    var groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      color: 0xffffff,
      roughness: 0.96,
      metalness: 0.0
    });
    var ground = new THREE.Mesh(new THREE.CircleGeometry(46, 64), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    state.root.add(ground);

    // Subtle grassy perimeter rim mound framing the clearing
    var rimMat = new THREE.MeshStandardMaterial({
      color: 0x4b8f39,
      roughness: 0.95
    });
    var rim = new THREE.Mesh(new THREE.RingGeometry(15.2, 46, 48, 1), rimMat);
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = 0.015;
    rim.receiveShadow = true;
    state.root.add(rim);

    // Charming "How to Fish" small pond + wooden dock + bobbing float at north-west edge
    var pondCenter = { x: -5.2, z: -12.0 };
    var pondGroup = new THREE.Group();
    pondGroup.position.set(pondCenter.x, 0, pondCenter.z);

    // Stone & moss pond rim bank
    var rockTex = HW06.Textures ? HW06.Textures.getStoneTexture('boulder') : null;
    var bankMat = new THREE.MeshStandardMaterial({
      map: rockTex,
      color: 0x879282,
      roughness: 0.9
    });
    var bank = new THREE.Mesh(new THREE.CylinderGeometry(2.82, 3.05, 0.14, 18), bankMat);
    bank.position.y = 0.04;
    bank.scale.set(1.12, 1, 0.92);
    bank.receiveShadow = true;
    pondGroup.add(bank);

    // Shimmering water disc
    state.waterTex = HW06.Textures ? HW06.Textures.getWaterTexture() : null;
    var waterMat = new THREE.MeshStandardMaterial({
      map: state.waterTex,
      color: 0x5be0f5,
      roughness: 0.22,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92
    });
    var water = new THREE.Mesh(new THREE.CircleGeometry(2.58, 28), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.scale.set(1.1, 0.9, 1);
    water.position.y = 0.125;
    water.receiveShadow = true;
    pondGroup.add(water);

    // Shoreline stones around pond edge
    var stoneRand = seededRandom(331);
    for (var s = 0; s < 14; s++) {
      var a = (s / 14) * Math.PI * 2;
      var rx = Math.cos(a) * 2.95 * 1.1;
      var rz = Math.sin(a) * 2.95 * 0.9;
      if (a > 0.6 && a < 1.5) continue; // Leave opening for wooden dock
      var pebble = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.24 + stoneRand() * 0.22, 0),
        bankMat
      );
      pebble.position.set(rx, 0.12, rz);
      pebble.scale.set(1.2, 0.65, 1.0);
      pebble.rotation.y = stoneRand() * Math.PI;
      pebble.castShadow = true;
      pebble.receiveShadow = true;
      pondGroup.add(pebble);
    }

    // Lily pads & tiny pink lotus
    var padMat = new THREE.MeshStandardMaterial({ color: 0x4ca944, roughness: 0.8 });
    var padSpots = [
      [-1.1, 0.6, 0.34],
      [-0.6, -0.9, 0.28],
      [1.3, -0.5, 0.32]
    ];
    for (var lp = 0; lp < padSpots.length; lp++) {
      var pad = new THREE.Mesh(
        new THREE.CylinderGeometry(padSpots[lp][2], padSpots[lp][2], 0.03, 10, 1, false, 0, 5.5),
        padMat
      );
      pad.position.set(padSpots[lp][0], 0.145, padSpots[lp][1]);
      pad.rotation.y = lp * 1.7;
      pondGroup.add(pad);
      if (lp === 0) {
        var lotus = new THREE.Mesh(
          new THREE.ConeGeometry(0.12, 0.16, 6),
          new THREE.MeshStandardMaterial({ color: 0xff8fb1, roughness: 0.5 })
        );
        lotus.position.set(padSpots[lp][0], 0.22, padSpots[lp][1]);
        lotus.rotation.x = Math.PI;
        pondGroup.add(lotus);
      }
    }

    // Tiny rustic wooden fishing dock jutting from south-east shore into the pond
    var darkWood = HW06.Textures ? HW06.Textures.getWoodTexture('darkWood') : null;
    var dockMat = new THREE.MeshStandardMaterial({
      map: darkWood,
      color: 0xa27852,
      roughness: 0.85
    });
    var dockGroup = new THREE.Group();
    dockGroup.position.set(1.65, 0, 1.85);
    dockGroup.rotation.y = -0.68;

    for (var pIdx = 0; pIdx < 4; pIdx++) {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.44, 6), dockMat);
      post.position.set(pIdx % 2 === 0 ? -0.45 : 0.45, 0.22, pIdx < 2 ? -0.8 : 0.6);
      post.castShadow = true;
      dockGroup.add(post);
    }
    for (var plank = 0; plank < 5; plank++) {
      var pl = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.06, 0.28), dockMat);
      pl.position.set(0, 0.34, 0.65 - plank * 0.34);
      pl.castShadow = true;
      pl.receiveShadow = true;
      dockGroup.add(pl);
    }

    // Resting bamboo/wooden fishing rod leaning over the water
    var rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.04, 1.9, 6),
      new THREE.MeshStandardMaterial({ color: 0xc89a54, roughness: 0.7 })
    );
    rod.position.set(0.18, 0.68, -0.85);
    rod.rotation.x = -1.15;
    rod.castShadow = true;
    dockGroup.add(rod);

    pondGroup.add(dockGroup);

    // Bobbing red-and-white cork fishing float ("How to Fish" signature detail!)
    var bobber = new THREE.Group();
    bobber.position.set(0.35, 0.14, -0.1);
    var bobTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: 0xef4438, roughness: 0.4 })
    );
    var bobBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
      new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.45 })
    );
    var bobPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.16, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe066, roughness: 0.4 })
    );
    bobPin.position.y = 0.13;
    bobber.add(bobTop, bobBot, bobPin);
    state.bobberGroup = bobber;
    pondGroup.add(bobber);

    // Expanding water ripple rings around bobber
    for (var rp = 0; rp < 2; rp++) {
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.21, 20),
        new THREE.MeshBasicMaterial({
          color: 0xe6fbff,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0.35, 0.14, -0.1);
      ring.userData.phase = rp * 0.5;
      state.rippleRings.push(ring);
      pondGroup.add(ring);
    }

    state.root.add(pondGroup);
    state.colliders.push({
      x: pondCenter.x,
      z: pondCenter.z,
      radius: 2.85,
      kind: 'pond'
    });
  }

  function buildStoneGrid() {
    var gridGroup = new THREE.Group();
    var slabTex = HW06.Textures ? HW06.Textures.getStoneTexture('slab') : null;
    var plinthTex = HW06.Textures ? HW06.Textures.getStoneTexture('plinth') : null;

    // Stepped chiseled stone base plinth (~11.4m x 11.4m)
    var plinthMat = new THREE.MeshStandardMaterial({
      map: plinthTex,
      color: 0x8d948d,
      roughness: 0.92
    });
    var plinth = new THREE.Mesh(new THREE.BoxGeometry(11.45, 0.18, 11.45), plinthMat);
    plinth.position.y = 0.09;
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    gridGroup.add(plinth);

    // Carved stone grid divider bars framing the 3x3 cells
    var dividerMat = new THREE.MeshStandardMaterial({
      map: plinthTex,
      color: 0x767f78,
      roughness: 0.9
    });
    var barOffsets = [-CELL_STEP * 0.5, CELL_STEP * 0.5];
    for (var b = 0; b < barOffsets.length; b++) {
      var hBar = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.1, 0.36), dividerMat);
      hBar.position.set(0, 0.23, barOffsets[b]);
      hBar.receiveShadow = true;
      gridGroup.add(hBar);

      var vBar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 10.8), dividerMat);
      vBar.position.set(barOffsets[b], 0.23, 0);
      vBar.receiveShadow = true;
      gridGroup.add(vBar);
    }

    // 4 Corner mossy carved stone bollards framing the huge Tic-Tac-Toe arena
    var cornerOffsets = [
      [-5.55, -5.55],
      [5.55, -5.55],
      [-5.55, 5.55],
      [5.55, 5.55]
    ];
    for (var c = 0; c < cornerOffsets.length; c++) {
      var pillar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.62), dividerMat);
      pillar.position.set(cornerOffsets[c][0], 0.22, cornerOffsets[c][1]);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      gridGroup.add(pillar);

      var mossCap = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.1, 0.48),
        new THREE.MeshStandardMaterial({ color: 0x5fa446, roughness: 0.9 })
      );
      mossCap.position.set(cornerOffsets[c][0], 0.46, cornerOffsets[c][1]);
      gridGroup.add(mossCap);
    }

    // 9 individual stone slabs (index 0..8, row-major top-left -> bottom-right)
    var rand = seededRandom(515);
    state.gridCells = [];

    for (var row = 0; row < 3; row++) {
      for (var col = 0; col < 3; col++) {
        var idx = row * 3 + col;
        var cx = (col - 1) * CELL_STEP;
        var cz = (row - 1) * CELL_STEP;

        var slabMat = new THREE.MeshStandardMaterial({
          map: slabTex,
          color: new THREE.Color().setHSL(0.28 + (rand() - 0.5) * 0.03, 0.06, 0.88 + (rand() - 0.5) * 0.06),
          roughness: 0.88,
          metalness: 0.02
        });

        var slabHeight = 0.16;
        var slabMesh = new THREE.Mesh(
          new THREE.BoxGeometry(CELL_SIZE, slabHeight, CELL_SIZE),
          slabMat
        );
        slabMesh.position.set(cx, GRID_TOP_Y - slabHeight * 0.5, cz);
        slabMesh.receiveShadow = true;
        slabMesh.castShadow = true;
        slabMesh.userData.cellIndex = idx;
        slabMesh.userData.baseY = slabMesh.position.y;

        // Hover highlight pad + rim attached to slabMesh so parent chain resolves cellIndex
        var hoverPad = new THREE.Mesh(
          new THREE.PlaneGeometry(CELL_SIZE - 0.24, CELL_SIZE - 0.24),
          new THREE.MeshBasicMaterial({
            color: 0x72ff88,
            transparent: true,
            opacity: 0.28,
            depthWrite: false
          })
        );
        hoverPad.rotation.x = -Math.PI / 2;
        hoverPad.position.y = slabHeight * 0.5 + 0.012;
        hoverPad.visible = false;
        hoverPad.userData.cellIndex = idx;
        slabMesh.add(hoverPad);

        var hoverBorder = new THREE.Mesh(
          new THREE.RingGeometry(1.16, 1.38, 4),
          new THREE.MeshBasicMaterial({
            color: 0xa4ff8f,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        hoverBorder.rotation.x = -Math.PI / 2;
        hoverBorder.rotation.z = Math.PI / 4;
        hoverBorder.position.y = slabHeight * 0.5 + 0.016;
        hoverBorder.visible = false;
        hoverBorder.userData.cellIndex = idx;
        slabMesh.add(hoverBorder);

        // Shift-mode oldest piece warning ring
        var warningRing = new THREE.Mesh(
          new THREE.RingGeometry(1.02, 1.34, 24),
          new THREE.MeshBasicMaterial({
            color: 0xff6e24,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        warningRing.rotation.x = -Math.PI / 2;
        warningRing.position.y = slabHeight * 0.5 + 0.02;
        warningRing.visible = false;
        warningRing.userData.cellIndex = idx;
        slabMesh.add(warningRing);

        // Win highlight glow
        var winGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(CELL_SIZE - 0.16, CELL_SIZE - 0.16),
          new THREE.MeshBasicMaterial({
            color: 0xffe259,
            transparent: true,
            opacity: 0.45,
            depthWrite: false
          })
        );
        winGlow.rotation.x = -Math.PI / 2;
        winGlow.position.y = slabHeight * 0.5 + 0.018;
        winGlow.visible = false;
        winGlow.userData.cellIndex = idx;
        slabMesh.add(winGlow);

        gridGroup.add(slabMesh);

        state.gridCells.push({
          index: idx,
          row: row,
          col: col,
          mesh: slabMesh,
          worldPos: new THREE.Vector3(cx, GRID_TOP_Y, cz),
          hoverPad: hoverPad,
          hoverBorder: hoverBorder,
          warningRing: warningRing,
          winGlow: winGlow
        });
      }
    }

    state.root.add(gridGroup);
  }

  function buildPerimeterPieces() {
    state.piecesGroup = new THREE.Group();
    state.root.add(state.piecesGroup);

    var xGeo = createGiantXGeometry();
    var oGeo = createGiantOGeometry();
    var xTex = HW06.Textures ? HW06.Textures.getWoodTexture('xWood') : null;
    var oTex = HW06.Textures ? HW06.Textures.getWoodTexture('oWood') : null;

    var xSpots = [
      [-4.6, 8.2],
      [-7.4, 6.2],
      [-8.8, 2.4],
      [-9.1, -1.6],
      [-7.9, -5.6]
    ];
    var oSpots = [
      [4.6, 8.2],
      [7.4, 6.2],
      [8.8, 2.4],
      [9.1, -1.6],
      [7.9, -5.6]
    ];

    state.xPieces = [];
    state.oPieces = [];
    state.allPieces = [];
    state.pieceById = {};

    function createSet(symbol, spots, geom, tex, accentColor, list) {
      for (var i = 0; i < spots.length; i++) {
        var sx = spots[i][0];
        var sz = spots[i][1];
        // Face cradle and tilted giant piece toward clearing center (0, 0)
        var homeRotY = Math.atan2(-sx, -sz);

        var cradle = createCradleStand(sx, sz, homeRotY, accentColor);
        state.root.add(cradle);
        state.cameraObstacles.push(cradle);
        state.colliders.push({
          x: sx,
          z: sz,
          radius: 0.52,
          kind: 'stand'
        });

        var mat = new THREE.MeshStandardMaterial({
          map: tex,
          color: 0xffffff,
          roughness: 0.72,
          metalness: 0.04,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0
        });

        var pieceId = symbol + '_' + i;
        var mesh = new THREE.Mesh(geom, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.rotation.order = 'YXZ';
        mesh.userData.pieceId = pieceId;
        addWoodLashingAndPegs(mesh, symbol, pieceId);

        var homePos = new THREE.Vector3(sx, 1.04, sz);
        mesh.position.copy(homePos);
        mesh.rotation.set(PIECE_REST_PITCH, homeRotY, 0);

        state.piecesGroup.add(mesh);

        var pieceObj = {
          id: pieceId,
          symbol: symbol,
          mesh: mesh,
          homePos: homePos.clone(),
          homeRotY: homeRotY,
          state: 'available',
          cellIndex: null
        };
        list.push(pieceObj);
        state.allPieces.push(pieceObj);
        state.pieceById[pieceId] = pieceObj;
      }
    }

    createSet('X', xSpots, xGeo, xTex, 0xc94a2f, state.xPieces);
    createSet('O', oSpots, oGeo, oTex, 0x2f9b9b, state.oPieces);
  }

  function createPineTree(scale, rand, barkMat) {
    var tree = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22 * scale, 0.36 * scale, 2.1 * scale, 7),
      barkMat
    );
    trunk.position.y = 1.05 * scale;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    var greens = [0x2f7d3a, 0x3b9244, 0x4ca94d];
    for (var tier = 0; tier < 3; tier++) {
      var rad = (1.65 - tier * 0.36) * scale;
      var h = (2.1 - tier * 0.22) * scale;
      var cone = new THREE.Mesh(
        new THREE.ConeGeometry(rad, h, 7),
        new THREE.MeshStandardMaterial({
          color: greens[tier],
          roughness: 0.88,
          flatShading: true
        })
      );
      cone.position.y = (2.2 + tier * 1.15) * scale;
      cone.rotation.y = rand() * Math.PI;
      cone.castShadow = true;
      cone.receiveShadow = true;
      tree.add(cone);
    }
    return tree;
  }

  function createLeafyTree(scale, rand, barkMat) {
    var tree = new THREE.Group();
    var trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26 * scale, 0.42 * scale, 2.4 * scale, 7),
      barkMat
    );
    trunk.position.y = 1.2 * scale;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    var leafColors = [0x5ab141, 0x6ec248, 0x84d154];
    var crownOffsets = [
      [0, 3.2, 0, 1.45],
      [-0.85, 2.75, 0.55, 1.05],
      [0.85, 2.8, -0.45, 1.1],
      [0.2, 3.85, 0.4, 0.95]
    ];
    for (var i = 0; i < crownOffsets.length; i++) {
      var co = crownOffsets[i];
      var blob = new THREE.Mesh(
        new THREE.IcosahedronGeometry(co[3] * scale, 1),
        new THREE.MeshStandardMaterial({
          color: leafColors[(i + Math.floor(rand() * 3)) % leafColors.length],
          roughness: 0.88,
          flatShading: true
        })
      );
      blob.position.set(co[0] * scale, co[1] * scale, co[2] * scale);
      blob.castShadow = true;
      blob.receiveShadow = true;
      tree.add(blob);
    }
    return tree;
  }

  function buildForestDecor() {
    var rand = seededRandom(824);
    var barkTex = HW06.Textures ? HW06.Textures.getBarkTexture() : null;
    var barkMat = new THREE.MeshStandardMaterial({
      map: barkTex,
      color: 0x845e41,
      roughness: 0.92
    });
    var rockTex = HW06.Textures ? HW06.Textures.getStoneTexture('boulder') : null;
    var rockMat = new THREE.MeshStandardMaterial({
      map: rockTex,
      color: 0x8b948b,
      roughness: 0.9,
      flatShading: true
    });

    // Inner & outer forest ring framing the sun-drenched clearing
    var treeCount = 48;
    for (var i = 0; i < treeCount; i++) {
      var angle = (i / treeCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      var ringLayer = i % 2 === 0 ? 15.8 + rand() * 3.4 : 20.5 + rand() * 7.5;
      var tx = Math.cos(angle) * ringLayer;
      var tz = Math.sin(angle) * ringLayer;

      // Keep clear of the fishing pond corner
      if (Math.hypot(tx + 5.2, tz + 12.0) < 4.1) continue;

      var scale = 0.9 + rand() * 0.65;
      var tree = i % 3 === 0 ? createLeafyTree(scale, rand, barkMat) : createPineTree(scale, rand, barkMat);
      tree.position.set(tx, 0, tz);
      tree.rotation.y = rand() * Math.PI * 2;
      tree.userData.swayPhase = rand() * Math.PI * 2;
      tree.userData.swayAmt = 0.015 + rand() * 0.015;
      state.swayTrees.push(tree);
      state.root.add(tree);
      state.cameraObstacles.push(tree);

      if (ringLayer < 17.5) {
        state.colliders.push({ x: tx, z: tz, radius: 0.95, kind: 'tree' });
      }
    }

    // Mossy perimeter boulders, bushes, tree stumps, and toadstool mushrooms
    var bushMat = new THREE.MeshStandardMaterial({
      color: 0x4b9e3f,
      roughness: 0.88,
      flatShading: true
    });
    for (var b = 0; b < 22; b++) {
      var ba = (b / 22) * Math.PI * 2 + 0.12;
      var br = 14.9 + rand() * 3.0;
      var bx = Math.cos(ba) * br;
      var bz = Math.sin(ba) * br;
      if (Math.hypot(bx + 5.2, bz + 12.0) < 3.6) continue;

      if (b % 3 === 0) {
        var rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.65 + rand() * 0.55, 0),
          rockMat
        );
        rock.position.set(bx, 0.36, bz);
        rock.scale.set(1.25, 0.72, 1.05);
        rock.rotation.set(rand() * 0.3, rand() * Math.PI, rand() * 0.3);
        rock.castShadow = true;
        rock.receiveShadow = true;
        state.root.add(rock);
        state.cameraObstacles.push(rock);
        state.colliders.push({ x: bx, z: bz, radius: 0.85, kind: 'boulder' });
      } else {
        var bush = new THREE.Group();
        bush.position.set(bx, 0, bz);
        for (var k = 0; k < 3; k++) {
          var puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 + rand() * 0.3, 1), bushMat);
          puff.position.set((k - 1) * 0.42, 0.38 + (k === 1 ? 0.14 : 0), (rand() - 0.5) * 0.3);
          puff.castShadow = true;
          puff.receiveShadow = true;
          bush.add(puff);
        }
        state.root.add(bush);
        state.cameraObstacles.push(bush);
      }
    }

    // Cute red-capped toadstools & wildflower tufts inside clearing edges (non-blocking)
    var flowerColors = [0xffe45e, 0xff8b7d, 0x7fd6ff, 0xfff8e6];
    var stemMat = new THREE.MeshStandardMaterial({ color: 0xf7eed7, roughness: 0.8 });
    var capMat = new THREE.MeshStandardMaterial({ color: 0xe34538, roughness: 0.65 });
    for (var f = 0; f < 34; f++) {
      var fa = rand() * Math.PI * 2;
      var fr = 11.2 + rand() * 3.4;
      var fx = Math.cos(fa) * fr;
      var fz = Math.sin(fa) * fr;
      if (Math.hypot(fx + 5.2, fz + 12.0) < 3.4) continue;

      if (f % 5 === 0) {
        var mush = new THREE.Group();
        mush.position.set(fx, 0, fz);
        var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.18, 6), stemMat);
        stem.position.y = 0.09;
        var cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.12, 7), capMat);
        cap.position.y = 0.21;
        mush.add(stem, cap);
        state.root.add(mush);
      } else {
        var flw = new THREE.Group();
        flw.position.set(fx, 0, fz);
        var grassStem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.025, 0.26, 5),
          new THREE.MeshStandardMaterial({ color: 0x4ca33d, roughness: 0.85 })
        );
        grassStem.position.y = 0.13;
        var bloom = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.09, 0),
          new THREE.MeshStandardMaterial({
            color: flowerColors[f % flowerColors.length],
            roughness: 0.6
          })
        );
        bloom.position.y = 0.28;
        flw.add(grassStem, bloom);
        state.root.add(flw);
      }
    }

    // Drifting sunlit forest leaves & pollen motes
    var moteCount = 90;
    var motePositions = new Float32Array(moteCount * 3);
    for (var m = 0; m < moteCount; m++) {
      motePositions[m * 3] = (rand() - 0.5) * 28;
      motePositions[m * 3 + 1] = 0.8 + rand() * 7.5;
      motePositions[m * 3 + 2] = (rand() - 0.5) * 28;
    }
    var moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    var moteTex = HW06.Textures ? HW06.Textures.getParticleTexture() : null;
    var moteMat = new THREE.PointsMaterial({
      color: 0xfff3a8,
      map: moteTex,
      size: 0.26,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    state.ambientLeaves = new THREE.Points(moteGeo, moteMat);
    state.root.add(state.ambientLeaves);
  }

  function spawnParticleBurst(origin, count, colors, speedScale, sizeBase) {
    if (!state.particleGroup) return;
    for (var i = 0; i < count; i++) {
      var color = colors[i % colors.length];
      var size = sizeBase * (0.65 + Math.random() * 0.75);
      var mesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(size, 0),
        new THREE.MeshStandardMaterial({
          color: color,
          roughness: 0.8,
          transparent: true,
          opacity: 0.95
        })
      );
      mesh.position.copy(origin);
      mesh.position.x += (Math.random() - 0.5) * 0.65;
      mesh.position.z += (Math.random() - 0.5) * 0.65;
      state.particleGroup.add(mesh);

      var angle = Math.random() * Math.PI * 2;
      var spd = (1.4 + Math.random() * 3.4) * (speedScale || 1);
      state.particles.push({
        mesh: mesh,
        vx: Math.cos(angle) * spd,
        vy: (2.2 + Math.random() * 3.4) * (speedScale || 1),
        vz: Math.sin(angle) * spd,
        rotSpeed: (Math.random() - 0.5) * 10,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.45
      });
    }
  }

  function updatePieceHoverVisuals(time) {
    for (var i = 0; i < state.allPieces.length; i++) {
      var p = state.allPieces[i];
      var mat = p.mesh.material;
      var isHovered = state.hoveredPiece && state.hoveredPiece.id === p.id && p.state === 'available';
      if (isHovered) {
        mat.emissive.setHex(p.symbol === 'X' ? 0xff9a52 : 0x6ce5ff);
        mat.emissiveIntensity = 0.36 + Math.sin(time * 7) * 0.14;
      } else {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    }
  }

  function init(scene) {
    // Clean up if re-initialized on the same scene
    if (state.root && state.scene) {
      state.scene.remove(state.root);
    }

    state.scene = scene;
    state.root = new THREE.Group();
    state.root.name = 'HW06_ForestWorld';
    scene.add(state.root);

    state.colliders = [];
    state.cameraObstacles = [];
    state.swayTrees = [];
    state.clouds = [];
    state.rippleRings = [];
    state.particles = [];
    state.pieceAnims = [];
    state.slabRecovers = [];
    state.hoveredCell = -1;
    state.hoveredPiece = null;
    state.warningCell = -1;
    state.winData = null;

    state.particleGroup = new THREE.Group();
    state.root.add(state.particleGroup);

    state.winGroup = new THREE.Group();
    state.root.add(state.winGroup);

    buildLightingAndSky(scene);
    buildGroundAndPond();
    buildStoneGrid();
    buildPerimeterPieces();
    buildForestDecor();
    state.root.updateMatrixWorld(true);

    return {
      gridCells: state.gridCells,
      xPieces: state.xPieces,
      oPieces: state.oPieces,
      colliders: state.colliders,
      cameraObstacles: state.cameraObstacles,
      clearingRadius: CLEARING_RADIUS
    };
  }

  function clearAnimsForPiece(piece) {
    for (var i = state.pieceAnims.length - 1; i >= 0; i--) {
      if (state.pieceAnims[i].piece === piece) {
        state.pieceAnims.splice(i, 1);
      }
    }
  }

  function resetPieces() {
    state.pieceAnims = [];
    state.slabRecovers = [];
    state.hoveredCell = -1;
    state.hoveredPiece = null;
    state.warningCell = -1;
    clearWinLine();

    for (var c = 0; c < state.gridCells.length; c++) {
      var cell = state.gridCells[c];
      cell.mesh.position.y = cell.mesh.userData.baseY;
      cell.hoverPad.visible = false;
      cell.hoverBorder.visible = false;
      cell.warningRing.visible = false;
      cell.winGlow.visible = false;
    }

    for (var i = 0; i < state.allPieces.length; i++) {
      var p = state.allPieces[i];
      if (state.piecesGroup && p.mesh.parent !== state.piecesGroup) {
        state.piecesGroup.add(p.mesh);
      }
      p.mesh.visible = true;
      p.mesh.position.copy(p.homePos);
      p.mesh.rotation.order = 'YXZ';
      p.mesh.rotation.set(PIECE_REST_PITCH, p.homeRotY, 0);
      p.mesh.scale.set(1, 1, 1);
      p.mesh.material.emissive.setHex(0x000000);
      p.mesh.material.emissiveIntensity = 0;
      p.state = 'available';
      p.cellIndex = null;
    }
  }

  function getAvailablePieces(symbol) {
    var src = symbol === 'X' ? state.xPieces : symbol === 'O' ? state.oPieces : state.allPieces;
    var out = [];
    for (var i = 0; i < src.length; i++) {
      if (src[i].state === 'available') {
        out.push(src[i]);
      }
    }
    return out;
  }

  function getPieceByMesh(object3d) {
    var cur = object3d;
    while (cur) {
      if (cur.userData && cur.userData.pieceId && state.pieceById[cur.userData.pieceId]) {
        return state.pieceById[cur.userData.pieceId];
      }
      cur = cur.parent;
    }
    return null;
  }

  function getCellIndexByMesh(object3d) {
    var cur = object3d;
    while (cur) {
      if (cur.userData && typeof cur.userData.cellIndex === 'number') {
        return cur.userData.cellIndex;
      }
      cur = cur.parent;
    }
    return -1;
  }

  function getCellWorldPos(cellIndex) {
    var cell = state.gridCells[cellIndex];
    if (!cell) return new THREE.Vector3(0, GRID_TOP_Y, 0);
    return cell.worldPos.clone();
  }

  function getPieceLandingPos(cellIndex) {
    var position = getCellWorldPos(cellIndex);
    position.y += PIECE_HALF_THICK;
    return position;
  }

  function getGridTopY() {
    return GRID_TOP_Y;
  }

  function getGroundY(x, z) {
    var halfGrid = 5.65;
    if (Math.abs(x) <= halfGrid && Math.abs(z) <= halfGrid) {
      return GRID_TOP_Y;
    }
    return 0;
  }

  function setHoveredCell(cellIndex, valid) {
    var idx = typeof cellIndex === 'number' ? cellIndex : -1;
    state.hoveredCell = idx;
    state.hoveredCellValid = valid !== false;

    for (var i = 0; i < state.gridCells.length; i++) {
      var cell = state.gridCells[i];
      var active = i === idx;
      cell.hoverPad.visible = active;
      cell.hoverBorder.visible = active;
      if (active) {
        var col = state.hoveredCellValid ? 0x6dff8c : 0xff5a52;
        var borderCol = state.hoveredCellValid ? 0xffe66d : 0xff857a;
        cell.hoverPad.material.color.setHex(col);
        cell.hoverBorder.material.color.setHex(borderCol);
      }
    }
  }

  function setHoveredPiece(piece) {
    state.hoveredPiece = piece || null;
  }

  function setWarningCell(cellIndex) {
    var idx = typeof cellIndex === 'number' ? cellIndex : -1;
    if (state.warningCell !== idx && state.warningCell >= 0) {
      for (var p = 0; p < state.allPieces.length; p++) {
        var piece = state.allPieces[p];
        if (piece.state === 'placed' && piece.cellIndex === state.warningCell) {
          piece.mesh.position.y = GRID_TOP_Y + PIECE_HALF_THICK;
        }
      }
    }
    state.warningCell = idx;
    for (var i = 0; i < state.gridCells.length; i++) {
      state.gridCells[i].warningRing.visible = i === idx;
    }
  }

  function placePieceOnCell(piece, cellIndex, animate) {
    if (!piece || !state.gridCells[cellIndex]) return;
    clearAnimsForPiece(piece);

    if (state.piecesGroup && piece.mesh.parent !== state.piecesGroup) {
      state.piecesGroup.add(piece.mesh);
    }

    var cell = state.gridCells[cellIndex];
    var landing = getPieceLandingPos(cellIndex);
    var targetYaw = piece.symbol === 'X' ? 0.04 : 0.0;

    piece.mesh.visible = true;
    piece.mesh.rotation.order = 'YXZ';
    piece.mesh.rotation.set(0, targetYaw, 0);
    piece.state = 'placed';
    piece.cellIndex = cellIndex;

    if (animate === false) {
      piece.mesh.position.copy(landing);
      piece.mesh.scale.set(1, 1, 1);
      return;
    }

    piece.mesh.position.copy(landing);
    piece.mesh.position.y += 0.92;
    piece.mesh.scale.set(0.95, 1.12, 0.95);

    state.pieceAnims.push({
      type: 'slam',
      piece: piece,
      cell: cell,
      targetY: landing.y,
      elapsed: 0,
      duration: 0.56,
      bursted: false
    });
  }

  function returnPieceToHome(piece) {
    if (!piece) return;
    clearAnimsForPiece(piece);

    if (piece.mesh.visible && piece.state === 'placed') {
      spawnParticleBurst(piece.mesh.position, 14, [0xffb347, 0xfff0a5, 0xd8c39a], 0.85, 0.11);
    }

    if (state.piecesGroup && piece.mesh.parent !== state.piecesGroup) {
      state.piecesGroup.add(piece.mesh);
    }

    piece.mesh.visible = true;
    piece.mesh.position.copy(piece.homePos);
    piece.mesh.rotation.order = 'YXZ';
    piece.mesh.rotation.set(PIECE_REST_PITCH, piece.homeRotY, 0);
    piece.mesh.scale.set(0.75, 0.75, 0.75);
    piece.state = 'available';
    piece.cellIndex = null;

    state.pieceAnims.push({
      type: 'pop',
      piece: piece,
      elapsed: 0,
      duration: 0.22
    });
    spawnParticleBurst(piece.homePos, 10, [0xffe785, 0xc79258], 0.65, 0.09);
  }

  function clearWinLine() {
    state.winData = null;
    if (state.winGroup) {
      while (state.winGroup.children.length > 0) {
        var ch = state.winGroup.children[0];
        state.winGroup.remove(ch);
        if (ch.geometry) ch.geometry.dispose();
        if (ch.material) ch.material.dispose();
      }
    }
    for (var i = 0; i < state.gridCells.length; i++) {
      state.gridCells[i].winGlow.visible = false;
    }
  }

  function showWinLine(line, winner) {
    clearWinLine();
    if (!line || line.length < 3) return;

    var winColor = winner === 'O' ? 0x4de6ff : 0xffaa44;
    for (var i = 0; i < line.length; i++) {
      var cell = state.gridCells[line[i]];
      if (cell) {
        cell.winGlow.visible = true;
        cell.winGlow.material.color.setHex(winColor);
      }
    }

    var pStart = getCellWorldPos(line[0]);
    var pEnd = getCellWorldPos(line[2]);
    var mid = pStart.clone().add(pEnd).multiplyScalar(0.5);
    var dist = pStart.distanceTo(pEnd) + 1.6;
    var angle = Math.atan2(pEnd.x - pStart.x, pEnd.z - pStart.z);

    var beamGeo = new THREE.CylinderGeometry(0.14, 0.14, dist, 10);
    beamGeo.rotateX(Math.PI / 2);
    var beamMat = new THREE.MeshBasicMaterial({
      color: 0xffe46b,
      transparent: true,
      opacity: 0.85
    });
    var beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(mid.x, GRID_TOP_Y + 0.52, mid.z);
    beam.rotation.y = angle;
    state.winGroup.add(beam);

    state.winData = {
      line: line.slice(),
      winner: winner,
      beam: beam,
      burstTimer: 0
    };

    for (var j = 0; j < line.length; j++) {
      var wp = getCellWorldPos(line[j]);
      wp.y += 0.35;
      spawnParticleBurst(wp, 16, [0xffe45e, winColor, 0xffffff], 1.25, 0.12);
    }
  }

  function resolveHorizontalCollision(pos, radius) {
    if (!pos) return pos;
    var r = typeof radius === 'number' ? radius : 0.45;

    // Push out of static colliders (trees, boulders, pond, piece stands)
    // Intentionally does NOT block walking onto or over the low 0.32m stone grid.
    for (var i = 0; i < state.colliders.length; i++) {
      var col = state.colliders[i];
      var dx = pos.x - col.x;
      var dz = pos.z - col.z;
      var minDist = col.radius + r;
      var distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        var dist = Math.sqrt(distSq);
        if (dist < 0.0001) {
          pos.x = col.x + minDist;
        } else {
          var push = (minDist - dist) / dist;
          pos.x += dx * push;
          pos.z += dz * push;
        }
      }
    }

    // Clamp cleanly inside the forest clearing perimeter
    var maxR = CLEARING_RADIUS - r;
    var rSq = pos.x * pos.x + pos.z * pos.z;
    if (rSq > maxR * maxR) {
      var len = Math.sqrt(rSq);
      pos.x = (pos.x / len) * maxR;
      pos.z = (pos.z / len) * maxR;
    }

    return pos;
  }

  function update(time, dt) {
    var stepDt = Math.min(dt || 0.016, 0.05);

    // Gentle tree canopy breeze sway
    for (var t = 0; t < state.swayTrees.length; t++) {
      var tr = state.swayTrees[t];
      tr.rotation.z = Math.sin(time * 1.15 + tr.userData.swayPhase) * tr.userData.swayAmt;
    }

    // Drifting sky clouds
    for (var c = 0; c < state.clouds.length; c++) {
      var cl = state.clouds[c];
      cl.position.x = cl.userData.baseX + Math.sin(time * 0.08 + cl.userData.phase) * 3.5;
    }

    // Shimmering pond water & bobbing fishing float
    if (state.waterTex) {
      state.waterTex.offset.x = (time * 0.028) % 1;
      state.waterTex.offset.y = (time * 0.018) % 1;
    }
    if (state.bobberGroup) {
      state.bobberGroup.position.y = 0.145 + Math.sin(time * 2.8) * 0.032;
      state.bobberGroup.rotation.z = Math.sin(time * 1.9) * 0.14;
    }
    for (var rp = 0; rp < state.rippleRings.length; rp++) {
      var ring = state.rippleRings[rp];
      var cyc = (time * 0.45 + ring.userData.phase) % 1;
      var sc = 0.8 + cyc * 2.4;
      ring.scale.set(sc, sc, 1);
      ring.material.opacity = (1 - cyc) * 0.5;
    }

    // Floating sunlit forest motes
    if (state.ambientLeaves) {
      var arr = state.ambientLeaves.geometry.attributes.position.array;
      for (var m = 0; m < arr.length; m += 3) {
        arr[m] += Math.sin(time * 0.6 + m) * 0.18 * stepDt;
        arr[m + 1] -= 0.22 * stepDt;
        if (arr[m + 1] < 0.5) arr[m + 1] = 7.8;
      }
      state.ambientLeaves.geometry.attributes.position.needsUpdate = true;
    }

    // Hover & warning visual pulses
    updatePieceHoverVisuals(time);

    if (state.hoveredCell >= 0 && state.gridCells[state.hoveredCell]) {
      var hc = state.gridCells[state.hoveredCell];
      hc.hoverPad.material.opacity = 0.22 + Math.sin(time * 6) * 0.08;
    }

    if (state.warningCell >= 0 && state.gridCells[state.warningCell]) {
      var wc = state.gridCells[state.warningCell];
      var wPulse = 0.5 + 0.5 * Math.sin(time * 8.5);
      wc.warningRing.material.opacity = 0.45 + wPulse * 0.48;
      var wScale = 0.94 + wPulse * 0.1;
      wc.warningRing.scale.set(wScale, wScale, 1);

      // Gently wobble whichever placed piece sits on the expiring cell
      for (var pIdx = 0; pIdx < state.allPieces.length; pIdx++) {
        var wp = state.allPieces[pIdx];
        if (wp.state === 'placed' && wp.cellIndex === state.warningCell) {
          var isSlamming = false;
          for (var pa = 0; pa < state.pieceAnims.length; pa++) {
            if (state.pieceAnims[pa].piece === wp) {
              isSlamming = true;
              break;
            }
          }
          if (!isSlamming) {
            wp.mesh.position.y = GRID_TOP_Y + PIECE_HALF_THICK + wPulse * 0.08;
          }
          wp.mesh.material.emissive.setHex(0xff5522);
          wp.mesh.material.emissiveIntensity = 0.18 + wPulse * 0.25;
        }
      }
    }

    // Active piece slam & pop animations
    for (var a = state.pieceAnims.length - 1; a >= 0; a--) {
      var anim = state.pieceAnims[a];
      anim.elapsed += stepDt;
      var u = Math.min(anim.elapsed / anim.duration, 1);

      if (anim.type === 'slam') {
        var dropEnd = 0.36;
        if (u < dropEnd) {
          var k = u / dropEnd;
          var easeIn = k * k;
          anim.piece.mesh.position.y = anim.targetY + (1 - easeIn) * 0.92;
          anim.piece.mesh.scale.set(0.95, 1.12, 0.95);
        } else {
          if (!anim.bursted) {
            anim.bursted = true;
            var burstOrigin = anim.cell.worldPos.clone();
            burstOrigin.y = GRID_TOP_Y + 0.08;
            spawnParticleBurst(
              burstOrigin,
              22,
              [0xdfd4b8, 0xc39c6b, 0x9aa396],
              1.1,
              0.12
            );
            state.slabRecovers.push({ cell: anim.cell, elapsed: 0, duration: 0.24 });
          }
          var s = (u - dropEnd) / (1 - dropEnd);
          var damp = Math.exp(-s * 6) * Math.cos(s * Math.PI * 2.5);
          anim.piece.mesh.position.y = anim.targetY + Math.max(0, -damp * 0.06);
          var squashY = 1 - damp * 0.28;
          var stretchXZ = 1 + damp * 0.16;
          anim.piece.mesh.scale.set(stretchXZ, squashY, stretchXZ);
        }
        if (u >= 1) {
          anim.piece.mesh.position.y = anim.targetY;
          anim.piece.mesh.scale.set(1, 1, 1);
          state.pieceAnims.splice(a, 1);
        }
      } else if (anim.type === 'pop') {
        if (anim.piece.state !== 'available') {
          state.pieceAnims.splice(a, 1);
          continue;
        }
        var easeOut = 1 - Math.pow(1 - u, 3);
        var sc = 0.75 + easeOut * 0.25 + Math.sin(u * Math.PI) * 0.12;
        anim.piece.mesh.scale.setScalar(sc);
        if (u >= 1) {
          anim.piece.mesh.scale.set(1, 1, 1);
          state.pieceAnims.splice(a, 1);
        }
      }
    }

    // Slab recoil springs when heavy piece slams onto stone
    for (var sr = state.slabRecovers.length - 1; sr >= 0; sr--) {
      var rec = state.slabRecovers[sr];
      rec.elapsed += stepDt;
      var ru = Math.min(rec.elapsed / rec.duration, 1);
      rec.cell.mesh.position.y = rec.cell.mesh.userData.baseY - Math.sin(ru * Math.PI) * 0.045;
      if (ru >= 1) {
        rec.cell.mesh.position.y = rec.cell.mesh.userData.baseY;
        state.slabRecovers.splice(sr, 1);
      }
    }

    // Win celebration beam & sparkles
    if (state.winData) {
      state.winData.beam.scale.x = 1 + Math.sin(time * 7) * 0.22;
      state.winData.beam.scale.y = 1 + Math.sin(time * 7) * 0.22;
      state.winData.burstTimer += stepDt;
      if (state.winData.burstTimer > 0.65) {
        state.winData.burstTimer = 0;
        var winIdx = state.winData.line[Math.floor(Math.random() * state.winData.line.length)];
        var pos = getCellWorldPos(winIdx);
        pos.y += 0.45;
        var wCol = state.winData.winner === 'O' ? 0x4de6ff : 0xff9b42;
        spawnParticleBurst(pos, 8, [0xffe45e, wCol, 0xffffff], 0.9, 0.09);
      }
    }

    // Update active particles
    for (var p = state.particles.length - 1; p >= 0; p--) {
      var pt = state.particles[p];
      pt.life += stepDt;
      if (pt.life >= pt.maxLife) {
        state.particleGroup.remove(pt.mesh);
        pt.mesh.geometry.dispose();
        pt.mesh.material.dispose();
        state.particles.splice(p, 1);
        continue;
      }
      pt.vy -= 9.5 * stepDt;
      pt.mesh.position.x += pt.vx * stepDt;
      pt.mesh.position.y += pt.vy * stepDt;
      pt.mesh.position.z += pt.vz * stepDt;
      if (pt.mesh.position.y < 0.05) {
        pt.mesh.position.y = 0.05;
        pt.vy *= -0.3;
      }
      pt.mesh.rotation.x += pt.rotSpeed * stepDt;
      pt.mesh.rotation.y += pt.rotSpeed * stepDt;
      var fade = 1 - pt.life / pt.maxLife;
      pt.mesh.material.opacity = fade;
      pt.mesh.scale.setScalar(0.5 + fade * 0.5);
    }
  }

  HW06.World = {
    init: init,
    resetPieces: resetPieces,
    getAvailablePieces: getAvailablePieces,
    getPieceByMesh: getPieceByMesh,
    getCellIndexByMesh: getCellIndexByMesh,
    getCellWorldPos: getCellWorldPos,
    getPieceLandingPos: getPieceLandingPos,
    getGridTopY: getGridTopY,
    getGroundY: getGroundY,
    setHoveredCell: setHoveredCell,
    setHoveredPiece: setHoveredPiece,
    setWarningCell: setWarningCell,
    placePieceOnCell: placePieceOnCell,
    returnPieceToHome: returnPieceToHome,
    showWinLine: showWinLine,
    clearWinLine: clearWinLine,
    resolveHorizontalCollision: resolveHorizontalCollision,
    getCameraObstacles: function () { return state.cameraObstacles; },
    update: update
  };
})();
