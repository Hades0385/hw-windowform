(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  var REST_POS = { x: 0, z: -7.8 };
  var NORMAL_SPEED = 8.0;
  var CARRY_SPEED = 3.4;
  var CAST_RANGE = 2.2;      // 在木架前多遠施法
  var CAST_DURATION = 0.8;
  var PLACE_RANGE = 2.4;     // 在目標石格前多遠停下
  var PLACE_DURATION = 1.1;
  var FLOAT_AHEAD = 1.8;     // 飄浮棋子在角色前方的距離
  var FLOAT_HEIGHT = 2.1;

  var charState = {
    scene: null,
    world: null,
    root: null,
    bodyPivot: null,
    torso: null,
    headGroup: null,
    ponytails: null,
    earrings: null,
    leftArmPivot: null,
    leftElbow: null,
    rightArmPivot: null,
    leftLegPivot: null,
    rightLegPivot: null,
    leftEye: null,
    rightEye: null,
    leftBrow: null,
    rightBrow: null,
    mouthMesh: null,
    staff: null,
    staffCrystal: null,
    pieceCircle: null,
    cellCircle: null,
    floatFrom: null,
    floatFromQuat: null,
    pos: null,
    yaw: 0,
    groundY: 0,
    aiState: 'idle', // 'idle' | 'thinking' | 'to_piece' | 'pickup' | 'carrying' | 'slamming' | 'winning_cast' | 'returning'
    mood: 'idle',    // 'idle' | 'thinking' | 'casting' | 'happy' | 'sad' | 'draw'
    stateTimer: 0,
    walkCycle: 0,
    blinkTimer: 2.5,
    activePiece: null,
    targetCellIndex: -1,
    onPlaced: null,
    winningMove: null,
    pendingWinningPlacement: null,
    castElapsed: 0
  };

  // Frieren's low-poly field model.
  function buildCharacterMesh() {
    var root = new THREE.Group();
    root.name = 'HW06_AICharacter';

    var bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    var cloakTex = HW06.Textures ? HW06.Textures.getFabricTexture('#faf6ee', '#e5dfd4') : null;
    var dressTex = HW06.Textures ? HW06.Textures.getFabricTexture('#f7f4f3', '#dcd9de') : null;
    var woodTex = HW06.Textures ? HW06.Textures.getWoodTexture('xWood') : null;

    function mat(color, extra) {
      var cfg = { color: color, roughness: 0.8 };
      for (var key in extra) cfg[key] = extra[key];
      return new THREE.MeshStandardMaterial(cfg);
    }

    var skinMat = mat(0xffdec5, { roughness: 0.72, flatShading: true });
    var dressMat = mat(0xfffcf7, { map: dressTex });
    var cloakMat = mat(0xfff6e2, { map: cloakTex, side: THREE.DoubleSide, flatShading: true });
    var hairMat = mat(0xeeeaf6, { roughness: 0.65, flatShading: true });
    var hairShadeMat = mat(0xcac4da, { roughness: 0.65, flatShading: true });
    var goldMat = mat(0xc18b36, { roughness: 0.48, metalness: 0.18 });
    var edgeMat = mat(0xc18b36, { side: THREE.DoubleSide, roughness: 0.55 });
    var bootMat = mat(0x72523d);
    var soleMat = mat(0x382823);
    var woodMat = mat(0x98554b, { map: woodTex });
    var darkMat = mat(0x282734, { roughness: 0.6 });
    var browMat = mat(0x8b8196);
    var irisMat = mat(0x3e9e8c, { roughness: 0.35 });
    var whiteMat = mat(0xffffff, { roughness: 0.35 });
    var rubyMat = mat(0xa21c36, { roughness: 0.25, flatShading: true });
    var crystalMat = mat(0xd84b6d, { emissive: 0xc33654, emissiveIntensity: 0.48, roughness: 0.2, flatShading: true });

    function addMesh(parent, geo, material, x, y, z) {
      var m = new THREE.Mesh(geo, material);
      m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = true;
      parent.add(m);
      return m;
    }

    function relief(parent, outline, depth, material, z) {
      var shape = new THREE.Shape();
      shape.moveTo(outline[0][0], outline[0][1]);
      for (var point = 1; point < outline.length; point++) {
        shape.lineTo(outline[point][0], outline[point][1]);
      }
      shape.closePath();
      return addMesh(parent, new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false }), material, 0, 0, z);
    }

    var torso = new THREE.Group();
    torso.position.y = 0.96;
    bodyPivot.add(torso);

    addMesh(torso, new THREE.BoxGeometry(0.46, 0.52, 0.3), dressMat, 0, 0.06, 0);
    for (var stripe = 0; stripe < 3; stripe++) {
      addMesh(torso, new THREE.BoxGeometry(0.43, 0.045, 0.026), darkMat, 0, 0.21 - stripe * 0.105, 0.151);
    }
    var skirt = addMesh(torso, new THREE.CylinderGeometry(0.267, 0.46, 0.34, 10), dressMat, 0, -0.322, 0);
    skirt.scale.z = 0.77;
    addMesh(torso, new THREE.CylinderGeometry(0.442, 0.466, 0.052, 10), goldMat, 0, -0.47, 0).scale.z = 0.77;
    addMesh(torso, new THREE.CylinderGeometry(0.285, 0.305, 0.079, 10), darkMat, 0, -0.152, 0).scale.z = 0.78;
    addMesh(torso, new THREE.BoxGeometry(0.102, 0.064, 0.033), goldMat, 0, -0.152, 0.224);
    addMesh(torso, new THREE.BoxGeometry(0.067, 0.039, 0.036), darkMat, 0, -0.152, 0.227);

    // The lower band follows the cone, with gold piping along both sides of the opening.
    var cape = new THREE.Group();
    cape.position.z = -0.01;
    cape.scale.z = 0.82;
    torso.add(cape);
    var capeStart = 0.48;
    var capeSweep = Math.PI * 2 - capeStart * 2;
    addMesh(cape, new THREE.CylinderGeometry(0.23, 0.53, 0.55, 12, 1, true, capeStart, capeSweep), cloakMat, 0, 0.075, 0);
    addMesh(cape, new THREE.CylinderGeometry(0.497, 0.537, 0.061, 12, 1, true, capeStart, capeSweep), edgeMat, 0, -0.17, 0);
    for (var edgeSide = -1; edgeSide <= 1; edgeSide += 2) {
      var shoulderEdge = new THREE.Vector3(edgeSide * Math.sin(capeStart) * 0.235, 0.35, Math.cos(capeStart) * 0.235);
      var waistEdge = new THREE.Vector3(edgeSide * Math.sin(capeStart) * 0.535, -0.201, Math.cos(capeStart) * 0.535);
      var edgeCenter = shoulderEdge.clone().lerp(waistEdge, 0.5);
      var edge = addMesh(cape, new THREE.CylinderGeometry(0.017, 0.023, shoulderEdge.distanceTo(waistEdge), 6), goldMat,
        edgeCenter.x, edgeCenter.y, edgeCenter.z);
      edge.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), shoulderEdge.sub(waistEdge).normalize());
    }
    addMesh(torso, new THREE.CylinderGeometry(0.119, 0.138, 0.18, 8), skinMat, 0, 0.379, 0.012);
    addMesh(torso, new THREE.CylinderGeometry(0.161, 0.198, 0.091, 10), dressMat, 0, 0.347, 0.012);
    addMesh(torso, new THREE.CylinderGeometry(0.166, 0.179, 0.023, 10), goldMat, 0, 0.386, 0.012);
    addMesh(torso, new THREE.CylinderGeometry(0.192, 0.204, 0.021, 10), goldMat, 0, 0.306, 0.012);
    addMesh(torso, new THREE.OctahedronGeometry(0.035), rubyMat, 0, 0.356, 0.197);

    var headGroup = new THREE.Group();
    headGroup.position.set(0, 0.58, 0.02);
    torso.add(headGroup);

    relief(headGroup, [[-0.236, 0.26], [-0.164, 0.326], [0.164, 0.326], [0.236, 0.26],
      [0.229, 0.009], [0.144, -0.096], [0.049, -0.127], [-0.049, -0.127],
      [-0.144, -0.096], [-0.229, 0.009]], 0.423, skinMat, -0.203);
    var crown = addMesh(headGroup, new THREE.SphereGeometry(1, 12, 8), hairMat, 0, 0.156, -0.075);
    crown.scale.set(0.287, 0.277, 0.251);
    var cheekMat = mat(0xeaa6a0);
    var innerEarMat = mat(0xd99789);
    var ponytails = [];
    var earrings = [];
    for (var side = -1; side <= 1; side += 2) {
      addMesh(headGroup, new THREE.BoxGeometry(0.056, 0.025, 0.008), cheekMat, side * 0.164, 0.02, 0.219);
      relief(headGroup, [[side * 0.218, 0.097], [side * 0.502, 0.225], [side * 0.315, 0.046],
        [side * 0.235, 0.026]], 0.075, skinMat, 0.011);
      relief(headGroup, [[side * 0.243, 0.093], [side * 0.454, 0.202], [side * 0.302, 0.059]], 0.004, innerEarMat, 0.085);

      var earring = new THREE.Group();
      earring.name = side < 0 ? 'LeftEarring' : 'RightEarring';
      earring.position.set(side * 0.288, 0.059, 0.086);
      headGroup.add(earring);
      earrings.push(earring);
      addMesh(earring, new THREE.SphereGeometry(0.017, 6, 4), goldMat);
      addMesh(earring, new THREE.CylinderGeometry(0.007, 0.007, 0.065, 5), goldMat, 0, -0.038, 0);
      addMesh(earring, new THREE.OctahedronGeometry(0.032), rubyMat, 0, -0.106, 0).scale.set(0.58, 1.4, 0.66);

      relief(headGroup, [[side * 0.014, 0.389], [side * 0.156, 0.37], [side * 0.247, 0.286],
        [side * 0.262, 0.168], [side * 0.213, 0.215], [side * 0.11, 0.266]], 0.204, hairMat, 0.025);
      relief(headGroup, [[side * 0.212, 0.286], [side * 0.265, 0.26], [side * 0.288, 0.14],
        [side * 0.259, -0.063], [side * 0.226, -0.102], [side * 0.231, 0.129]], 0.079, hairMat, 0.111);

      var tail = new THREE.Group();
      tail.name = side < 0 ? 'LeftPonytail' : 'RightPonytail';
      tail.position.set(side * 0.208, 0.304, -0.113);
      headGroup.add(tail);
      ponytails.push(tail);
      addMesh(tail, new THREE.IcosahedronGeometry(0.099, 1), hairMat, side * 0.046, 0.018, 0).scale.set(0.87, 0.92, 1.03);
      var rings = [
        [0.038, 0.028, 0, 0.052, 0.054],
        [0.074, -0.069, -0.04, 0.079, 0.07],
        [0.129, -0.258, -0.075, 0.085, 0.074],
        [0.197, -0.473, -0.05, 0.09, 0.075],
        [0.206, -0.68, 0.029, 0.083, 0.067],
        [0.175, -0.876, 0.105, 0.065, 0.056],
        [0.121, -1.057, 0.152, 0.041, 0.038]
      ];
      var tailPos = [];
      var tailFaces = [];
      var shadeFaces = [];
      var tailGeo = new THREE.BufferGeometry();
      var facets = 8;
      var tipIndex = rings.length * facets;
      for (var row = 0; row < rings.length; row++) {
        var ring = rings[row];
        for (var facet = 0; facet < facets; facet++) {
          var angle = facet * Math.PI * 2 / facets;
          tailPos.push(side * ring[0] + Math.sin(angle) * ring[3], ring[1], ring[2] + Math.cos(angle) * ring[4]);
          var current = row * facets + facet;
          var next = row * facets + (facet + 1) % facets;
          var faces = facet === 3 || facet === 4 ? shadeFaces : tailFaces;
          if (row < rings.length - 1) faces.push(current, current + facets, next, next, current + facets, next + facets);
          else faces.push(current, tipIndex, next);
        }
      }
      tailPos.push(side * 0.077, -1.153, 0.175);
      tailGeo.setAttribute('position', new THREE.Float32BufferAttribute(tailPos, 3));
      tailGeo.setIndex(tailFaces.concat(shadeFaces));
      tailGeo.addGroup(0, tailFaces.length, 0);
      tailGeo.addGroup(tailFaces.length, shadeFaces.length, 1);
      tailGeo.computeVertexNormals();
      addMesh(tail, tailGeo, [hairMat, hairShadeMat]);
    }

    function makeEye(xOffset) {
      var eyeGrp = new THREE.Group();
      eyeGrp.position.set(xOffset, 0.117, 0.225);
      var sclera = new THREE.Mesh(new THREE.BoxGeometry(0.106, 0.085, 0.019), whiteMat);
      var iris = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.076, 0.021), irisMat);
      iris.position.z = 0.006;
      var pupil = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.046, 0.014), darkMat);
      pupil.position.z = 0.015;
      var lash = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.019, 0.026), darkMat);
      lash.position.set(0, 0.047, 0.008);
      var shine = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.019, 0.012), whiteMat);
      shine.position.set(0.012, 0.017, 0.023);
      eyeGrp.add(sclera, iris, pupil, lash, shine);
      headGroup.add(eyeGrp);
      return eyeGrp;
    }
    var leftEye = makeEye(-0.12);
    var rightEye = makeEye(0.12);

    var leftBrow = addMesh(headGroup, new THREE.BoxGeometry(0.097, 0.015, 0.015), browMat, -0.12, 0.196, 0.229);
    var rightBrow = addMesh(headGroup, new THREE.BoxGeometry(0.097, 0.015, 0.015), browMat, 0.12, 0.196, 0.229);
    addMesh(headGroup, new THREE.IcosahedronGeometry(0.026), skinMat, 0, 0.049, 0.224).scale.set(0.7, 0.86, 0.65);
    var mouthMesh = addMesh(headGroup, new THREE.BoxGeometry(0.074, 0.021, 0.016), mat(0xa85864), 0, -0.047, 0.223);

    // 思考泡泡
    var thoughtBubble = new THREE.Group();
    thoughtBubble.position.set(0.55, 0.63, 0);
    thoughtBubble.visible = false;
    var puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 0), whiteMat);
    var qDot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.08), goldMat);
    qDot.position.z = 0.14;
    thoughtBubble.add(puff, qDot);
    headGroup.add(thoughtBubble);

    // 手臂
    function makeArm(armSide) {
      var pivot = new THREE.Group();
      pivot.position.set(armSide * 0.34, 0.2, 0);
      var elbow = new THREE.Group();
      elbow.position.y = -0.198;
      pivot.add(elbow);
      addMesh(pivot, new THREE.CylinderGeometry(0.086, 0.102, 0.22, 8), cloakMat, 0, -0.097, 0);
      addMesh(elbow, new THREE.SphereGeometry(0.099, 8, 6), cloakMat).scale.y = 0.72;
      addMesh(elbow, new THREE.CylinderGeometry(0.099, 0.134, 0.16, 8), cloakMat, 0, -0.078, 0);
      addMesh(elbow, new THREE.CylinderGeometry(0.132, 0.135, 0.038, 8), goldMat, 0, -0.145, 0);
      addMesh(elbow, new THREE.BoxGeometry(0.109, 0.118, 0.105), skinMat, 0, -0.212, 0);
      torso.add(pivot);
      return { pivot: pivot, elbow: elbow };
    }
    var leftArm = makeArm(-1);
    var rightArm = makeArm(1);

    // 右手法杖
    var staff = new THREE.Group();
    staff.position.set(0.02, -0.41, 0.03);
    rightArm.pivot.add(staff);
    addMesh(staff, new THREE.CylinderGeometry(0.032, 0.045, 1.55, 7), woodMat, 0, 0.2, 0);
    addMesh(staff, new THREE.CylinderGeometry(0.062, 0.062, 0.06, 8), goldMat, 0, 0.94, 0);
    var crescent = addMesh(staff, new THREE.TorusGeometry(0.19, 0.043, 7, 18, Math.PI * 1.68), woodMat, 0, 1.125, 0);
    crescent.rotation.z = Math.PI * 0.66;
    var inlay = addMesh(staff, new THREE.TorusGeometry(0.166, 0.015, 5, 18, Math.PI * 1.68), goldMat, 0, 1.125, 0.021);
    inlay.rotation.z = crescent.rotation.z;
    var staffCrystal = addMesh(staff, new THREE.OctahedronGeometry(0.11), crystalMat, 0, 1.128, 0);

    // 腿與短靴
    function makeLeg(legSide) {
      var pivot = new THREE.Group();
      pivot.position.set(legSide * 0.14, 0.62, 0);
      addMesh(pivot, new THREE.BoxGeometry(0.15, 0.42, 0.16), darkMat, 0, -0.21, 0);
      addMesh(pivot, new THREE.BoxGeometry(0.177, 0.23, 0.19), bootMat, 0, -0.475, 0.006);
      addMesh(pivot, new THREE.BoxGeometry(0.19, 0.105, 0.278), bootMat, 0, -0.553, 0.048);
      addMesh(pivot, new THREE.BoxGeometry(0.194, 0.028, 0.282), soleMat, 0, -0.606, 0.048);
      addMesh(pivot, new THREE.BoxGeometry(0.202, 0.045, 0.206), bootMat, 0, -0.362, 0.009);
      bodyPivot.add(pivot);
      return pivot;
    }
    var leftLegPivot = makeLeg(-1);
    var rightLegPivot = makeLeg(1);

    charState.root = root;
    charState.bodyPivot = bodyPivot;
    charState.torso = torso;
    charState.headGroup = headGroup;
    charState.ponytails = ponytails;
    charState.earrings = earrings;
    charState.leftArmPivot = leftArm.pivot;
    charState.leftElbow = leftArm.elbow;
    charState.rightArmPivot = rightArm.pivot;
    charState.leftLegPivot = leftLegPivot;
    charState.rightLegPivot = rightLegPivot;
    charState.leftEye = leftEye;
    charState.rightEye = rightEye;
    charState.leftBrow = leftBrow;
    charState.rightBrow = rightBrow;
    charState.mouthMesh = mouthMesh;
    charState.staff = staff;
    charState.staffCrystal = staffCrystal;
    charState.thoughtBubble = thoughtBubble;

    return root;
  }

  function shortestAngleDiff(from, to) {
    var diff = (to - from) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  function updateFace(time, dt) {
    charState.blinkTimer -= dt;
    var blink = 1;
    if (charState.blinkTimer <= 0) {
      if (charState.blinkTimer > -0.14) {
        blink = 0.14;
      } else {
        charState.blinkTimer = 2.4 + Math.random() * 2.5;
      }
    }

    // [眼睛 X, 眼睛 Y, 左眉角度, 嘴 X, 嘴 Y]，右眉為鏡射
    var face;
    if (isCasting() || charState.mood === 'casting') {
      face = [1.05, 0.7, -0.22, 0.85, 1.2];
    } else if (charState.mood === 'happy') {
      face = [1.1, 0.32, 0.2, 1.35, 1.6];
    } else if (charState.mood === 'sad') {
      face = [1, blink * 0.75, 0.32, 0.8, 0.85];
    } else if (charState.mood === 'thinking') {
      face = [1, blink, 0.16, 0.7, 0.85];
    } else {
      face = [1, blink, 0.05, 1, 1];
    }
    charState.leftEye.scale.set(face[0], face[1], 1);
    charState.rightEye.scale.set(face[0], face[1], 1);
    charState.leftBrow.rotation.z = face[2];
    charState.rightBrow.rotation.z = -face[2];
    charState.mouthMesh.scale.set(face[3], face[4], 1);

    charState.thoughtBubble.visible = charState.aiState === 'thinking';
    if (charState.thoughtBubble.visible) {
      charState.thoughtBubble.position.y = 0.63 + Math.sin(time * 5.5) * 0.06;
      charState.thoughtBubble.rotation.y = Math.sin(time * 2.2) * 0.25;
    }
  }

  function isCasting() {
    var st = charState.aiState;
    return st === 'pickup' || st === 'carrying' || st === 'slamming';
  }

  function moveToward(tx, tz, speed, dt, ignorePieceStand) {
    var dx = tx - charState.pos.x;
    var dz = tz - charState.pos.z;
    var dist = Math.hypot(dx, dz);
    if (dist < 0.001) return 0;

    var dirX = dx / dist;
    var dirZ = dz / dist;

    // Gentle tangential steering around pond & other piece stands
    if (charState.world) {
      var stepLen = Math.min(speed * dt, dist);
      var nextX = charState.pos.x + dirX * stepLen;
      var nextZ = charState.pos.z + dirZ * stepLen;

      var nextVec = new THREE.Vector3(nextX, 0, nextZ);
      // Avoid clipping pond / trees / non-target stands
      if (!ignorePieceStand) {
        charState.world.resolveHorizontalCollision(nextVec, 0.42);
      } else {
        // Still respect clearing boundary & pond even right next to target stand
        var pondDx = nextVec.x + 5.2;
        var pondDz = nextVec.z + 12.0;
        var pondDist = Math.hypot(pondDx, pondDz);
        if (pondDist < 3.2 && pondDist > 0.001) {
          nextVec.x = -5.2 + (pondDx / pondDist) * 3.2;
          nextVec.z = -12.0 + (pondDz / pondDist) * 3.2;
        }
      }

      charState.pos.x = nextVec.x;
      charState.pos.z = nextVec.z;
    } else {
      var move = Math.min(speed * dt, dist);
      charState.pos.x += dirX * move;
      charState.pos.z += dirZ * move;
    }

    var targetYaw = Math.atan2(dx, dz);
    charState.yaw += shortestAngleDiff(charState.yaw, targetYaw) * Math.min(1, dt * 11);
    return dist;
  }

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function smooth(u) {
    var v = clamp01(u);
    return v * v * (3 - 2 * v);
  }

  function ramp(t, start, end) {
    if (end <= start) return t >= end ? 1 : 0;
    return smooth((t - start) / (end - start));
  }

  function blendEuler(euler, tx, ty, tz, rate) {
    euler.x += (tx - euler.x) * rate;
    euler.y += (ty - euler.y) * rate;
    euler.z += (tz - euler.z) * rate;
  }

  function resetCastingVisuals() {
    if (!charState.staffCrystal) return;
    charState.staffCrystal.scale.setScalar(1);
    if (charState.staffCrystal.material && charState.staffCrystal.material.emissive) {
      charState.staffCrystal.material.emissive.setHex(0xc33654);
      charState.staffCrystal.material.emissiveIntensity = 0.48;
    }
  }

  function floatTarget(time) {
    return new THREE.Vector3(
      charState.pos.x + Math.sin(charState.yaw) * FLOAT_AHEAD,
      charState.groundY + FLOAT_HEIGHT + Math.sin(time * 3.4) * 0.12,
      charState.pos.z + Math.cos(charState.yaw) * FLOAT_AHEAD
    );
  }

  function rememberFloatStart(piece) {
    charState.floatFrom.copy(piece.mesh.position);
    charState.floatFromQuat.copy(piece.mesh.quaternion);
  }

  // 依施法階段移動飄浮中的棋子與兩個魔法陣
  function updateLevitation(time, dt) {
    var piece = charState.activePiece;
    var st = charState.aiState;
    charState.pieceCircle.visible = false;
    charState.cellCircle.visible = false;
    if (!piece || !isCasting()) return;

    var mesh = piece.mesh;
    var hover = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.2 + Math.sin(time * 2.1) * 0.12, time * 1.6, Math.cos(time * 1.7) * 0.12)
    );
    var appear = 1;

    if (st === 'pickup') {
      var u = 1 - Math.max(0, charState.stateTimer / CAST_DURATION);
      var lift = smooth((u - 0.25) / 0.75);
      appear = smooth(u / 0.35);
      mesh.position.lerpVectors(charState.floatFrom, floatTarget(time), lift);
      mesh.quaternion.copy(charState.floatFromQuat).slerp(hover, lift);
      mesh.scale.setScalar(1 - lift * 0.16);
    } else if (st === 'carrying') {
      mesh.position.lerp(floatTarget(time), 1 - Math.exp(-9 * dt));
      mesh.quaternion.slerp(hover, 1 - Math.exp(-6 * dt));
      mesh.scale.setScalar(0.84);
    } else {
      var p = 1 - Math.max(0, charState.stateTimer / PLACE_DURATION);
      var landing = charState.world.getPieceLandingPos(charState.targetCellIndex);
      var travel = smooth(p / 0.55);
      var descend = smooth((p - 0.5) / 0.5);
      mesh.position.set(
        charState.floatFrom.x + (landing.x - charState.floatFrom.x) * travel,
        charState.floatFrom.y + (landing.y + 1.5 - charState.floatFrom.y) * travel - 1.5 * descend,
        charState.floatFrom.z + (landing.z - charState.floatFrom.z) * travel
      );
      var flat = new THREE.Quaternion();
      mesh.quaternion.copy(charState.floatFromQuat).slerp(flat, smooth(p / 0.75));
      mesh.scale.setScalar(0.84 + 0.16 * descend);

      charState.cellCircle.visible = true;
      charState.cellCircle.position.set(landing.x, charState.world.getGridTopY() + 0.05, landing.z);
      charState.cellCircle.scale.setScalar(Math.max(0.001, smooth(p / 0.3)));
      charState.cellCircle.rotation.y = time * 1.8;
      charState.cellCircle.material.opacity = 1 - smooth((p - 0.9) / 0.1);
    }

    mesh.material.emissive.setHex(0x8a5cff);
    mesh.material.emissiveIntensity = 0.22 + Math.sin(time * 8) * 0.1;

    charState.pieceCircle.visible = true;
    charState.pieceCircle.position.set(mesh.position.x, mesh.position.y - 0.5, mesh.position.z);
    charState.pieceCircle.scale.setScalar(Math.max(0.001, appear));
    charState.pieceCircle.rotation.set(0.55, -time * 2.4, 0); // 微傾向玩家側，平視也看得到
  }

  function init(scene, world) {
    if (charState.root && charState.scene) {
      charState.scene.remove(charState.root);
    }
    charState.scene = scene;
    charState.world = world;
    charState.pos = new THREE.Vector3(REST_POS.x, 0, REST_POS.z);

    buildCharacterMesh();
    scene.add(charState.root);

    charState.floatFrom = new THREE.Vector3();
    charState.floatFromQuat = new THREE.Quaternion();
    charState.pieceCircle = HW06.Magic.createCircle(1.25, '#c9a6ff');
    charState.cellCircle = HW06.Magic.createCircle(1.6, '#8fe3ff');
    charState.pieceCircle.visible = false;
    charState.cellCircle.visible = false;
    scene.add(charState.pieceCircle, charState.cellCircle);
    reset();
    return charState.root;
  }

  function reset() {
    if (charState.activePiece && charState.activePiece.state === 'carried' && charState.world) {
      charState.world.returnPieceToHome(charState.activePiece);
    }
    charState.activePiece = null;
    charState.targetCellIndex = -1;
    charState.onPlaced = null;
    charState.winningMove = null;
    charState.pendingWinningPlacement = null;
    charState.castElapsed = 0;
    resetCastingVisuals();
    if (charState.pieceCircle) {
      charState.pieceCircle.visible = false;
      charState.cellCircle.visible = false;
    }
    if (charState.root) charState.root.visible = true;
    charState.aiState = 'idle';
    charState.mood = 'idle';
    charState.stateTimer = 0;
    charState.walkCycle = 0;

    if (!charState.pos) charState.pos = new THREE.Vector3();
    charState.pos.set(REST_POS.x, 0, REST_POS.z);
    charState.yaw = 0; // Facing +Z toward center grid & player
    charState.groundY = 0;

    if (charState.root) {
      charState.root.position.copy(charState.pos);
      charState.root.rotation.set(0, charState.yaw, 0);
      charState.bodyPivot.position.set(0, 0, 0);
      charState.bodyPivot.rotation.set(0, 0, 0);
      charState.torso.rotation.set(0, 0, 0);
      charState.headGroup.rotation.set(0, 0, 0);
      charState.leftArmPivot.rotation.set(0, 0, 0);
      charState.leftElbow.rotation.set(0, 0, 0);
      charState.rightArmPivot.rotation.set(0, 0, 0);
      charState.staff.rotation.set(0, 0, 0);
      charState.leftLegPivot.rotation.set(0, 0, 0);
      charState.rightLegPivot.rotation.set(0, 0, 0);
      for (var side = 0; side < charState.ponytails.length; side++) {
        charState.ponytails[side].rotation.set(0, 0, 0);
        charState.earrings[side].rotation.set(0, 0, 0);
      }
    }
  }

  function startTurn(piece, targetCellIndex, onPlaced, winningMove) {
    if (!piece || typeof targetCellIndex !== 'number') {
      if (typeof onPlaced === 'function') onPlaced(piece, targetCellIndex);
      return;
    }
    charState.activePiece = piece;
    charState.targetCellIndex = targetCellIndex;
    charState.onPlaced = onPlaced;
    charState.winningMove = winningMove;
    charState.aiState = 'thinking';
    charState.mood = 'thinking';
    charState.stateTimer = 0.55;
  }

  function setMood(mood) {
    charState.mood = mood || 'idle';
  }

  function setVisible(visible) {
    if (charState.root) charState.root.visible = Boolean(visible);
  }

  function finishPlacement(nextState) {
    var piece = charState.activePiece;
    var cellIndex = charState.targetCellIndex;
    var onPlaced = charState.onPlaced;
    charState.activePiece = null;
    charState.onPlaced = null;
    charState.aiState = nextState;
    charState.world.placePieceOnCell(piece, cellIndex, false);
    if (typeof onPlaced === 'function') onPlaced(piece, cellIndex);
    if (charState.mood === 'happy' || charState.mood === 'draw') charState.aiState = 'idle';
  }

  function beginWinningPlacement() {
    var winningMove = charState.winningMove;
    charState.winningMove = null;
    charState.castElapsed = 0;

    var castParams = {
      caster: charState.root.getWorldPosition(new THREE.Vector3()),
      origin: charState.staffCrystal.getWorldPosition(new THREE.Vector3()),
      target: charState.world.getPieceLandingPos(charState.targetCellIndex),
      piece: charState.activePiece.mesh,
      onImpact: winningMove.onImpact,
      onLand: function () { finishPlacement('winning_cast'); },
      onDone: function () {
        charState.pendingWinningPlacement = null;
        charState.aiState = 'idle';
        if (charState.mood === 'casting') charState.mood = 'idle';
        charState.castElapsed = 0;
        resetCastingVisuals();
        winningMove.onDone();
      }
    };
    charState.pendingWinningPlacement = castParams;
    winningMove.onCast();

    if (HW06.CutIn && typeof HW06.CutIn.play === 'function') {
      if (HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(true);
      var cutInStarted = HW06.CutIn.play({
        onDone: function () {
          HW06.Magic.playWinningMove(castParams);
        }
      });
      if (cutInStarted) return;
    }
    HW06.Magic.playWinningMove(castParams);
  }

  function skipWinningPlacement() {
    var cast = charState.pendingWinningPlacement;
    if (!cast) return false;
    if (HW06.Magic.skipWinningMove()) return true;

    // The title cut-in has started, but the 3D spell and its soundtrack have not.
    if (HW06.CutIn) HW06.CutIn.cancel();
    if (cast.piece.material && cast.piece.material.emissive) {
      cast.piece.material.emissive.setHex(0x000000);
      cast.piece.material.emissiveIntensity = 0;
    }
    cast.onLand();
    cast.onImpact(cast.target);
    if (HW06.Audio && HW06.Audio.setBgmPaused) HW06.Audio.setBgmPaused(false);
    cast.onDone();
    return true;
  }

  function getStatus() {
    var isCarrying = charState.aiState === 'carrying' || charState.aiState === 'slamming' ||
      (charState.aiState === 'winning_cast' && Boolean(charState.activePiece));
    var speedRatio = 0;
    if (charState.aiState === 'to_piece' || charState.aiState === 'returning') {
      speedRatio = 1.0;
    } else if (charState.aiState === 'carrying') {
      speedRatio = CARRY_SPEED / NORMAL_SPEED;
    }
    return {
      state: charState.aiState,
      isCarrying: isCarrying,
      speedRatio: speedRatio
    };
  }

  /**
   * Computes phase-matched 3D body, arm, head, leg, and staff pose during winning_cast.
   */
  function updateWinningCastPose(time, stepDt, winState) {
    charState.castElapsed += stepDt;
    var shot = winState && typeof winState.shot === 'number'
      ? winState.shot
      : (winState && typeof winState.t === 'number' ? winState.t + 0.65 : 0.65 + charState.castElapsed);
    var flash = winState && typeof winState.flash === 'number' ? clamp01(winState.flash) : 0;
    var fallbackWind =
      0.14 * ramp(shot, 1.0, 3.8) +
      0.72 * ramp(shot, 4.02, 4.35) * (1 - ramp(shot, 20.8, 21.35)) +
      0.38 * ramp(shot, 21.0, 22.9) * (1 - ramp(shot, 23.0, 23.3)) +
      0.95 * ramp(shot, 22.95, 23.10) * (1 - ramp(shot, 23.75, 24.85));
    var wind = winState && typeof winState.wind === 'number'
      ? Math.max(0, Math.min(1.5, winState.wind))
      : clamp01(fallbackWind);

    // Smooth regime weights aligned to Magic phases (1, 2, 3-7, 8-9)
    var wP2 = ramp(shot, 4.04, 4.22) * (1 - ramp(shot, 6.38, 6.62));
    var wStorm = ramp(shot, 6.38, 6.62) * (1 - ramp(shot, 20.88, 21.30));
    var wCalm = ramp(shot, 20.88, 21.30);
    var wP1 = Math.max(0, 1 - wP2 - wStorm - wCalm);
    var wSum = wP1 + wP2 + wStorm + wCalm || 1;
    wP1 /= wSum;
    wP2 /= wSum;
    wStorm /= wSum;
    wCalm /= wSum;

    var palmLift = ramp(shot, 0.72, 1.32);
    var palmQuiver = Math.sin(time * 18) * (0.012 + 0.03 * flash);
    var slash = ramp(shot, 4.04, 4.22) * (1 - ramp(shot, 4.22, 4.82));
    var vortexUp = ramp(shot, 19.38, 20.12);
    var gazeUp = ramp(shot, 20.98, 21.42) * (1 - ramp(shot, 22.95, 23.25));
    var aftermath = ramp(shot, 23.80, 24.95);
    var tremor = Math.sin(time * 21) * 0.012 * wind;

    var bodyY =
      wP1 * (Math.sin(time * 2.4) * 0.015) +
      wP2 * (-0.015 + tremor) +
      wStorm * (-0.018 + tremor) +
      wCalm * (Math.sin(time * 2.2) * 0.01 * aftermath);

    var bx = wP2 * -0.06 + wStorm * (0.05 * (1 - vortexUp));
    var bz = wP2 * -0.04 + wStorm * (Math.sin(time * 13) * 0.018 * wind);

    var tx =
      wP1 * (0.03 * palmLift) +
      wP2 * (-0.20 - 0.06 * slash) +
      wStorm * (0.14 - 0.24 * vortexUp + flash * 0.06) +
      wCalm * (-0.03 * (1 - aftermath));
    var ty =
      wP1 * (0.16 * palmLift) +
      wP2 * -0.20 +
      wStorm * -0.14 +
      wCalm * (0.04 * (1 - aftermath));
    var tz = wP2 * 0.05;

    var hx =
      wP1 * (-0.05 - 0.03 * palmLift) +
      wP2 * 0.11 +
      wStorm * (0.08 - 0.20 * vortexUp) +
      wCalm * (-0.14 * gazeUp + 0.02 * aftermath);
    var hy =
      wP1 * (-0.12 * palmLift) +
      wP2 * 0.14 +
      wStorm * 0.10;
    var hz = wP2 * -0.05 + wStorm * (Math.sin(time * 17) * 0.022 * wind);

    var lax =
      wP1 * (-0.55 - 0.95 * palmLift - palmQuiver) +
      wP2 * (-0.68 - 0.32 * slash) +
      wStorm * (-0.52 - 0.42 * vortexUp) +
      wCalm * 0.05;
    var lay = wP1 * (0.14 * palmLift) + wP2 * -0.22;
    var laz =
      wP1 * (-0.22 + 0.42 * palmLift) +
      wP2 * -0.78 +
      wStorm * (-0.48 - 0.12 * wind) +
      wCalm * -0.18;
    var lex =
      wP1 * (-0.20 - 0.56 * palmLift - flash * 0.12) +
      wP2 * -0.42 +
      wStorm * (-0.38 - 0.24 * vortexUp) +
      wCalm * -0.14;

    var rax =
      wP1 * -0.26 +
      wP2 * (-0.82 - 0.24 * slash) +
      wStorm * (-1.38 - 0.22 * vortexUp + Math.sin(time * 16) * 0.03 * wind) +
      wCalm * -0.16;
    var raz = wP1 * 0.22 + wP2 * 0.30 + wStorm * 0.20 + wCalm * 0.36;
    var staffTilt =
      wP1 * 0.14 +
      wP2 * (0.54 + 0.18 * slash) +
      wStorm * (0.66 - 0.18 * vortexUp + flash * 0.12) +
      wCalm * 0.08;
    var staffRoll = wCalm * -0.08;

    var llx = wP1 * -0.06 + wP2 * -0.22 + wStorm * -0.23 + wCalm * -0.04;
    var llz = wP1 * -0.04 + wP2 * -0.09 + wStorm * -0.09 + wCalm * -0.05;
    var rlx = wP1 * 0.06 + wP2 * 0.24 + wStorm * 0.25 + wCalm * 0.04;
    var rlz = wP1 * 0.04 + wP2 * 0.09 + wStorm * 0.09 + wCalm * 0.05;

    var rate = Math.min(1, stepDt * 14);
    charState.bodyPivot.position.y += (bodyY - charState.bodyPivot.position.y) * rate;
    blendEuler(charState.bodyPivot.rotation, bx, 0, bz, rate);
    blendEuler(charState.torso.rotation, tx, ty, tz, rate);
    blendEuler(charState.headGroup.rotation, hx, hy, hz, rate);
    blendEuler(charState.leftArmPivot.rotation, lax, lay, laz, rate);
    blendEuler(charState.leftElbow.rotation, lex, 0, 0, rate);
    blendEuler(charState.rightArmPivot.rotation, rax, 0, raz, rate);
    blendEuler(charState.leftLegPivot.rotation, llx, 0, llz, rate);
    blendEuler(charState.rightLegPivot.rotation, rlx, 0, rlz, rate);

    var emissiveHex = 0xe63858;
    var emissiveIntensity = 0.72 + 0.35 * Math.sin(time * 9) + 0.75 * flash;
    if (shot >= 23.50) {
      emissiveHex = shot < 23.95 ? 0x7ce8ff : 0xc33654;
      emissiveIntensity = 1.45 - 0.90 * aftermath;
    } else if (shot >= 21.00) {
      emissiveHex = 0xd658ff;
      emissiveIntensity = 0.95 + 1.15 * flash;
    } else if (shot >= 4.04) {
      emissiveHex = flash > 0.35 ? 0xff9b4a : 0xee3d4a;
      emissiveIntensity = 0.88 + 0.85 * wind + 1.1 * flash;
    }

    return {
      shot: shot,
      wind: wind,
      flash: flash,
      staffTilt: staffTilt,
      staffRoll: staffRoll,
      crystalScale: 1.18 + 0.28 * wind + 0.42 * flash + 0.14 * Math.abs(Math.sin(time * 16)) * (0.25 + 0.75 * wind),
      emissiveHex: emissiveHex,
      emissiveIntensity: emissiveIntensity
    };
  }

  /**
   * Drives ponytail and earring secondary motion: calm sinusoidal sway normally,
   * turbulent backdraft/updraft whip during winning_cast.
   */
  function updateSecondaryMotion(time, stepDt, swaySpeed, castFx) {
    var settle;
    for (var side = 0; side < charState.ponytails.length; side++) {
      var tail = charState.ponytails[side];
      var earring = charState.earrings[side];
      var pitch, roll, yaw = 0;

      if (castFx) {
        var sideSign = side === 0 ? -1 : 1;
        var shot = castFx.shot;
        var wind = castFx.wind;
        var flash = castFx.flash;
        var turbA =
          Math.sin(time * 13.7 + side * 2.1) * 0.50 +
          Math.sin(time * 23.3 + side * 4.3) * 0.32 +
          Math.cos(time * 37.1 + side * 1.1) * 0.18;
        var turbB =
          Math.cos(time * 16.4 + side * 2.7) * 0.52 +
          Math.sin(time * 29.1 + side * 0.8) * 0.33 +
          Math.sin(time * 41.3 + side * 3.2) * 0.15;

        if (shot < 4.08) {
          var pressure = 0.10 + 0.36 * wind + 0.16 * flash;
          pitch = pressure + turbA * (0.04 + 0.18 * wind);
          roll = sideSign * (0.08 + 0.18 * wind) + turbB * (0.05 + 0.16 * wind);
          yaw = turbA * 0.08 * wind;
        } else if (shot < 21.02) {
          var vortexLift = ramp(shot, 19.38, 20.15) * 0.42;
          var gustBias = Math.sin(time * 2.7 + side * 0.9) * 0.32 * wind;
          pitch = 0.48 + 0.52 * wind + turbA * (0.14 + 0.30 * wind);
          roll = sideSign * (0.28 + 0.58 * wind + vortexLift) + gustBias + turbB * (0.16 + 0.34 * wind);
          yaw = sideSign * 0.14 * wind + turbA * 0.18 * wind;
        } else {
          var detonation = ramp(shot, 22.94, 23.12);
          var linger = detonation * (1 - 0.12 * ramp(shot, 24.30, 25.025));
          var preTension = (1 - detonation) * (0.08 + 0.18 * wind);
          if (side === 0) {
            roll = -0.06 - 2.18 * linger + turbB * (0.05 + 0.20 * wind);
          } else {
            // Sweep outward past +PI so the right tail arcs over and stays swept right with the left tail
            roll = 0.06 + 3.68 * linger + turbB * (0.05 + 0.22 * wind);
          }
          var yDir = -Math.cos(roll);
          pitch = preTension * (1 - linger) - yDir * (0.28 + 0.24 * linger) + turbA * (0.04 + 0.14 * wind);
          yaw = -0.22 * linger + turbB * 0.16 * (linger + wind * 0.35);
        }
        settle = Math.min(1, stepDt * (shot >= 22.90 && shot < 23.40 ? 18 : shot >= 23.40 ? 9.5 : 12 + 14 * wind));
      } else {
        var phase = time * 3.1 + side * 1.4;
        var stride = charState.walkCycle - side * 1.85;
        pitch = Math.cos(phase) * 0.032 + swaySpeed * (0.12 + Math.cos(stride * 2) * 0.04);
        roll = Math.sin(phase) * 0.046 + swaySpeed * Math.sin(stride) * 0.11;
        settle = Math.min(1, stepDt * 10);
      }

      tail.rotation.x += (pitch - tail.rotation.x) * settle;
      tail.rotation.y += (yaw - tail.rotation.y) * settle;
      tail.rotation.z += (roll - tail.rotation.z) * settle;
      earring.rotation.x = castFx ? Math.max(-1.1, Math.min(1.35, pitch * 0.68 + roll * 0.15)) : pitch * 0.68;
      earring.rotation.y = yaw * 0.5;
      earring.rotation.z = roll * 0.88;
    }
  }

  function update(time, dt) {
    if (!charState.root) return;
    var stepDt = Math.min(dt || 0.016, 0.05);

    var targetGroundY = charState.world && charState.world.getGroundY
      ? charState.world.getGroundY(charState.pos.x, charState.pos.z)
      : 0;
    charState.groundY += (targetGroundY - charState.groundY) * Math.min(1, stepDt * 14);

    // State machine
    if (charState.aiState === 'thinking') {
      charState.stateTimer -= stepDt;
      // Look toward the target O piece while thinking.
      if (charState.activePiece) {
        var lookYaw = Math.atan2(
          charState.activePiece.homePos.x - charState.pos.x,
          charState.activePiece.homePos.z - charState.pos.z
        );
        charState.yaw += shortestAngleDiff(charState.yaw, lookYaw) * Math.min(1, stepDt * 7);
      }
      if (charState.stateTimer <= 0) {
        charState.aiState = 'to_piece';
      }
    } else if (charState.aiState === 'to_piece') {
      if (!charState.activePiece) {
        charState.aiState = 'returning';
      } else {
        var hp = charState.activePiece.homePos;
        var distToPiece = moveToward(hp.x, hp.z, NORMAL_SPEED, stepDt, true);
        charState.walkCycle += stepDt * 13.5;
        if (distToPiece <= CAST_RANGE) {
          charState.aiState = 'pickup';
          charState.stateTimer = CAST_DURATION;
          charState.activePiece.state = 'carried';
          rememberFloatStart(charState.activePiece);
          if (HW06.Audio && HW06.Audio.playCast) HW06.Audio.playCast();
        }
      }
    } else if (charState.aiState === 'pickup') {
      charState.stateTimer -= stepDt;
      if (charState.stateTimer <= 0) {
        charState.aiState = 'carrying';
      }
    } else if (charState.aiState === 'carrying') {
      var cellPos = charState.world.getCellWorldPos(charState.targetCellIndex);
      var distToCell = Math.hypot(cellPos.x - charState.pos.x, cellPos.z - charState.pos.z);
      if (distToCell > PLACE_RANGE) {
        moveToward(cellPos.x, cellPos.z, CARRY_SPEED, stepDt, true);
        charState.walkCycle += stepDt * 7.8;
      } else if (charState.winningMove) {
        charState.aiState = 'winning_cast';
        charState.mood = 'casting';
        charState.castElapsed = 0;
      } else {
        charState.aiState = 'slamming';
        charState.stateTimer = PLACE_DURATION;
        rememberFloatStart(charState.activePiece);
        if (HW06.Audio && HW06.Audio.playCast) HW06.Audio.playCast();
      }
    } else if (charState.aiState === 'slamming' || charState.aiState === 'winning_cast') {
      var aim = charState.world.getCellWorldPos(charState.targetCellIndex);
      charState.yaw += shortestAngleDiff(
        charState.yaw,
        Math.atan2(aim.x - charState.pos.x, aim.z - charState.pos.z)
      ) * Math.min(1, stepDt * 8);
      if (charState.aiState === 'slamming') {
        charState.stateTimer -= stepDt;
        if (charState.stateTimer <= 0) finishPlacement('returning');
      }
    } else if (charState.aiState === 'returning') {
      var distHome = moveToward(REST_POS.x, REST_POS.z, NORMAL_SPEED * 0.95, stepDt, false);
      charState.walkCycle += stepDt * 12.5;
      if (distHome <= 0.25) {
        charState.pos.x = REST_POS.x;
        charState.pos.z = REST_POS.z;
        charState.aiState = 'idle';
      }
    } else {
      // Idle: smoothly face forward (+Z toward grid & player)
      charState.yaw += shortestAngleDiff(charState.yaw, 0) * Math.min(1, stepDt * 6);
    }

    // Apply pose & procedural cartoon animation
    charState.root.position.set(charState.pos.x, charState.groundY, charState.pos.z);
    charState.root.rotation.set(0, charState.yaw, 0);

    var swing = Math.sin(charState.walkCycle);
    var bounce = Math.abs(Math.cos(charState.walkCycle));
    var staffTilt = 0.1; // 法杖相對身體的前傾角
    var swaySpeed = 0;
    var castFx = null;

    if (charState.aiState === 'winning_cast') {
      var winState = HW06.Magic && typeof HW06.Magic.getWinningState === 'function'
        ? HW06.Magic.getWinningState()
        : null;
      castFx = updateWinningCastPose(time, stepDt, winState);
      staffTilt = castFx.staffTilt;
    } else {
      charState.leftElbow.rotation.set(0, 0, 0);
      charState.leftLegPivot.rotation.z = 0;
      charState.rightLegPivot.rotation.z = 0;

      if (charState.aiState === 'to_piece' || charState.aiState === 'returning') {
        swaySpeed = 1;
        charState.bodyPivot.position.y = bounce * 0.08;
        charState.bodyPivot.rotation.set(0.08, 0, swing * 0.04);
        charState.torso.rotation.set(0, swing * 0.08, 0);
        charState.headGroup.rotation.set(-0.04, 0, 0);
        charState.leftLegPivot.rotation.x = swing * 0.6;
        charState.rightLegPivot.rotation.x = -swing * 0.6;
        charState.leftArmPivot.rotation.set(-swing * 0.55, 0, -0.18);
        charState.rightArmPivot.rotation.set(-0.35 + swing * 0.14, 0, 0.26);
        staffTilt = 0.28;
      } else if (isCasting()) {
        // 單手舉杖指向飄浮的棋子，步伐輕盈
        var walking = charState.aiState === 'carrying';
        swaySpeed = walking ? CARRY_SPEED / NORMAL_SPEED : 0;
        charState.bodyPivot.position.y = walking ? bounce * 0.05 : Math.sin(time * 4) * 0.03;
        charState.bodyPivot.rotation.set(0, 0, walking ? swing * 0.03 : 0);
        charState.torso.rotation.set(-0.05, -0.12, 0);
        charState.headGroup.rotation.set(-0.14, 0.08, 0);
        charState.leftLegPivot.rotation.x = walking ? swing * 0.45 : 0;
        charState.rightLegPivot.rotation.x = walking ? -swing * 0.45 : 0;
        charState.leftArmPivot.rotation.set(-0.45, 0, -0.5);
        charState.rightArmPivot.rotation.set(-1.75 + Math.sin(time * 5) * 0.08, 0, 0.18);
        staffTilt = charState.aiState === 'slamming' ? 0.95 : 0.6;
      } else if (charState.aiState === 'thinking') {
        charState.bodyPivot.position.y = Math.sin(time * 3) * 0.02;
        charState.bodyPivot.rotation.set(0, 0, 0);
        charState.torso.rotation.set(0, 0, 0);
        charState.headGroup.rotation.set(0.14, Math.sin(time * 2.8) * 0.08 - 0.07, 0.17);
        charState.leftLegPivot.rotation.x = 0;
        charState.rightLegPivot.rotation.x = 0;
        charState.leftArmPivot.rotation.set(-1.56, 0, 0.72);
        charState.leftElbow.rotation.x = -1.03;
        charState.rightArmPivot.rotation.set(-0.3, 0, 0.28);
      } else {
        // Idle & Mood reactions
        charState.leftLegPivot.rotation.x = 0;
        charState.rightLegPivot.rotation.x = 0;
        if (charState.mood === 'casting') {
          charState.bodyPivot.position.y = Math.sin(time * 3) * 0.025;
          charState.bodyPivot.rotation.set(0, 0, 0);
          charState.torso.rotation.set(-0.1, 0, 0);
          charState.headGroup.rotation.set(-0.08, 0, 0);
          charState.leftArmPivot.rotation.set(-1.14, 0, -0.65);
          charState.rightArmPivot.rotation.set(-1.91 + Math.sin(time * 5) * 0.04, 0, 0.14);
          staffTilt = 0.78;
        } else if (charState.mood === 'happy') {
          var hop = Math.abs(Math.sin(time * 6.5));
          charState.bodyPivot.position.y = hop * 0.26;
          charState.bodyPivot.rotation.set(0, 0, Math.sin(time * 6.5) * 0.08);
          charState.torso.rotation.set(0, 0, 0);
          charState.headGroup.rotation.set(-0.1, 0, Math.sin(time * 6.5) * 0.1);
          charState.leftArmPivot.rotation.set(-2.5 + Math.sin(time * 12) * 0.25, 0, -0.35);
          charState.rightArmPivot.rotation.set(-2.5 - Math.sin(time * 12) * 0.25, 0, 0.35);
        } else if (charState.mood === 'sad') {
          charState.bodyPivot.position.y = -0.1;
          charState.bodyPivot.rotation.set(0.12, 0, 0);
          charState.torso.rotation.set(0.22, 0, 0);
          charState.headGroup.rotation.set(0.28, Math.sin(time * 2) * 0.12, 0);
          charState.leftArmPivot.rotation.set(0.2, 0, -0.1);
          charState.rightArmPivot.rotation.set(0.2, 0, 0.1);
        } else if (charState.mood === 'draw') {
          charState.bodyPivot.position.y = Math.sin(time * 2.6) * 0.03;
          charState.bodyPivot.rotation.set(0, 0, 0);
          charState.torso.rotation.set(0, 0, 0);
          charState.headGroup.rotation.set(0, 0, Math.sin(time * 2.2) * 0.12);
          charState.leftArmPivot.rotation.set(-0.85, 0, -0.55);
          charState.rightArmPivot.rotation.set(-0.85, 0, 0.55);
        } else {
          // Cheerful idle breath & sway
          charState.bodyPivot.position.y = Math.sin(time * 2.4) * 0.025;
          charState.bodyPivot.rotation.set(0, 0, 0);
          charState.torso.rotation.set(0, Math.sin(time * 1.1) * 0.06, 0);
          charState.headGroup.rotation.set(Math.sin(time * 1.6) * 0.04, Math.sin(time * 0.9) * 0.12, 0);
          charState.leftArmPivot.rotation.set(Math.sin(time * 2.4) * 0.06, 0, -0.14);
          charState.rightArmPivot.rotation.set(-Math.sin(time * 2.4) * 0.06, 0, 0.14);
        }
      }
    }

    // 抵銷手臂旋轉，讓法杖維持指定的角度
    var armRot = charState.rightArmPivot.rotation;
    var staffRoll = castFx ? castFx.staffRoll : 0;
    charState.staff.rotation.set(staffTilt - armRot.x, 0, -armRot.z * 0.6 + staffRoll);
    charState.staffCrystal.rotation.y = time * (castFx ? 4.2 + castFx.wind * 3.0 : 2.4);
    if (castFx) {
      charState.staffCrystal.scale.setScalar(castFx.crystalScale);
      if (charState.staffCrystal.material && charState.staffCrystal.material.emissive) {
        charState.staffCrystal.material.emissive.setHex(castFx.emissiveHex);
        charState.staffCrystal.material.emissiveIntensity = castFx.emissiveIntensity;
      }
    } else if (isCasting() || charState.mood === 'casting') {
      charState.staffCrystal.scale.setScalar(1.35 + Math.sin(time * 12) * 0.25);
      if (charState.staffCrystal.material && charState.staffCrystal.material.emissive) {
        charState.staffCrystal.material.emissive.setHex(0xc33654);
        charState.staffCrystal.material.emissiveIntensity = 0.65;
      }
    } else {
      resetCastingVisuals();
    }

    updateSecondaryMotion(time, stepDt, swaySpeed, castFx);

    updateFace(time, stepDt);
    updateLevitation(time, stepDt);
    if (charState.aiState === 'winning_cast' && charState.winningMove) beginWinningPlacement();
  }

  HW06.Character = {
    init: init,
    reset: reset,
    startTurn: startTurn,
    skipWinningPlacement: skipWinningPlacement,
    setMood: setMood,
    setVisible: setVisible,
    getStatus: getStatus,
    update: update
  };
})();
