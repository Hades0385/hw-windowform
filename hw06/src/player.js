(function () {
  'use strict';

  window.HW06 = window.HW06 || {};

  var BASE_SPEED = 9.0;
  var CARRIED_SPEED = 4.0;
  var SPRINT_SPEED = 12.2;
  var EYE_HEIGHT = 1.72;
  var PLAYER_RADIUS = 0.55;
  var GRAVITY = 23.0;
  var JUMP_SPEED_NORMAL = 7.6;
  var JUMP_SPEED_CARRIED = 4.9;
  var PICKUP_REACH = 6.2;
  var PLACE_REACH = 7.6;
  var MOUSE_SENSITIVITY = 0.0022;
  var DRAG_SENSITIVITY = 0.0042;
  var STICK_DEAD_ZONE = 0.12;
  var MAX_PITCH = Math.PI * 0.44;

  var camera = null;
  var domElement = null;
  var world = null;
  var audio = null;
  var worldData = null;
  var callbacks = {};

  var enabled = false;
  var yaw = 0;
  var pitch = -0.06;

  var position = new THREE.Vector3(0, EYE_HEIGHT, 10.5);
  var velocity = new THREE.Vector3(0, 0, 0);
  var floorY = 0;
  var isGrounded = true;

  var bobPhase = 0;
  var lastStepHalfCycle = 0;
  var bobAmount = 0;

  var carryingPiece = null;
  var carriedOrigScale = new THREE.Vector3(1, 1, 1);
  var carryBlend = 0;
  var swayYawVel = 0;
  var swayPitchVel = 0;
  var prevYaw = 0;
  var prevPitch = 0;

  var keys = Object.create(null);
  var raycaster = new THREE.Raycaster();
  var centerNDC = new THREE.Vector2(0, 0);

  var lookTarget = {
    type: null,
    piece: null,
    cellIndex: null,
    valid: false,
    distance: null
  };

  var isMouseDown = false;
  var downButton = -1;
  var downX = 0;
  var downY = 0;
  var lastMoveX = 0;
  var lastMoveY = 0;
  var dragMoved = false;
  var pointerLockBlocked = false;

  var touchMedia = window.matchMedia('(pointer: coarse)');
  var touchControls = null;
  var touchStick = null;
  var touchThumb = null;
  var stickPointer = null;
  var stickCenterX = 0;
  var stickCenterY = 0;
  var stickRadius = 0;
  var touchStrafe = 0;
  var touchForward = 0;
  var touchJumpQueued = false;
  var lookPointer = null;
  var touchLookX = 0;
  var touchLookY = 0;

  // Stylized low-poly 1st-person arm rig
  var armRig = null;
  var leftArmGroup = null;
  var rightArmGroup = null;
  var carrySlot = null;

  // Third-person avatar (Stark) and view/camera state
  var viewMode = 'first';
  var cinematic = false;
  var starkAvatar = null;
  var starkMoveAmount = 0;

  var THIRD_SHOULDER_RIGHT = 0.62;
  var THIRD_SHOULDER_UP = 0.22;
  var THIRD_CAM_BACK = 3.15;
  var THIRD_CAM_MARGIN = 0.28;
  var THIRD_MIN_DIST = 0.45;
  var THIRD_GROUND_CLEARANCE = 0.34;
  var camClipDist = THIRD_CAM_BACK;
  var camClipRaycaster = new THREE.Raycaster();

  var gridBounds = null;
  var cellHalfExtent = 1.65;

  var tmpVecA = new THREE.Vector3();
  var tmpVecB = new THREE.Vector3();
  var tmpVecC = new THREE.Vector3();
  var tmpVecD = new THREE.Vector3();
  var tmpShoulder = new THREE.Vector3();
  var tmpCamFwd = new THREE.Vector3();
  var tmpCamRight = new THREE.Vector3();
  var tmpCamUp = new THREE.Vector3();
  var tmpCamBack = new THREE.Vector3();
  var tmpRayOrigin = new THREE.Vector3();
  var tmpScale = new THREE.Vector3();
  var tmpQuat = new THREE.Quaternion();
  var tmpForward = new THREE.Vector3();
  var tmpRight = new THREE.Vector3();
  var lastTimeSec = 0;

  function buildFirstPersonArms() {
    if (!camera) return;
    if (armRig && armRig.parent === camera) {
      camera.remove(armRig);
    }

    armRig = new THREE.Group();
    armRig.name = 'PlayerArmRig';

    // Stark palette: crimson coat sleeves, dark cuffs, bare hands
    var skinMat = new THREE.MeshStandardMaterial({
      color: 0xe9ad86,
      roughness: 0.74,
      metalness: 0.02,
      flatShading: true
    });
    var sleeveMat = new THREE.MeshStandardMaterial({
      color: 0xa93228,
      roughness: 0.82,
      metalness: 0.04,
      flatShading: true
    });
    var cuffMat = new THREE.MeshStandardMaterial({
      color: 0x3a2628,
      roughness: 0.84,
      metalness: 0.04,
      flatShading: true
    });

    function createArm(sideSign) {
      var arm = new THREE.Group();

      var sleeve = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.16, 0.36),
        sleeveMat
      );
      sleeve.position.set(0, 0, 0.22);
      arm.add(sleeve);

      var cuff = new THREE.Mesh(
        new THREE.BoxGeometry(0.178, 0.178, 0.08),
        cuffMat
      );
      cuff.position.set(0, 0, 0.03);
      arm.add(cuff);

      var forearm = new THREE.Mesh(
        new THREE.BoxGeometry(0.125, 0.125, 0.28),
        skinMat
      );
      forearm.position.set(0, 0, -0.12);
      arm.add(forearm);

      var hand = new THREE.Mesh(
        new THREE.BoxGeometry(0.138, 0.125, 0.155),
        skinMat
      );
      hand.position.set(0, 0.01, -0.30);
      arm.add(hand);

      var thumb = new THREE.Mesh(
        new THREE.BoxGeometry(0.052, 0.068, 0.085),
        skinMat
      );
      thumb.position.set(-sideSign * 0.07, 0.04, -0.28);
      thumb.rotation.z = sideSign * 0.35;
      arm.add(thumb);

      return arm;
    }

    leftArmGroup = createArm(-1);
    rightArmGroup = createArm(1);

    carrySlot = new THREE.Object3D();
    carrySlot.position.set(0, -0.56, -1.32);
    carrySlot.rotation.set(0.46, 0.06, 0.03);

    armRig.add(leftArmGroup);
    armRig.add(rightArmGroup);
    armRig.add(carrySlot);

    camera.add(armRig);
    syncRigVisibility();
    updateArmPose(0, 0);
  }

  function syncRigVisibility() {
    if (armRig) {
      armRig.visible = !cinematic && viewMode === 'first';
    }
    if (starkAvatar && starkAvatar.root) {
      starkAvatar.root.visible = !cinematic && viewMode === 'third';
    }
    if (carryingPiece && carryingPiece.mesh) {
      carryingPiece.mesh.visible = !cinematic;
    }
  }

  function ensureThirdPersonAvatar() {
    var scene = camera && camera.parent ? camera.parent : null;
    if (!starkAvatar && window.HW06 && window.HW06.Stark && typeof window.HW06.Stark.createAvatar === 'function') {
      starkAvatar = window.HW06.Stark.createAvatar();
    }
    if (starkAvatar && starkAvatar.root && scene && starkAvatar.root.parent !== scene) {
      scene.add(starkAvatar.root);
    }
    syncRigVisibility();
    return starkAvatar;
  }

  function updateStarkAvatar(time) {
    ensureThirdPersonAvatar();
    if (!starkAvatar || !starkAvatar.root) return;
    starkAvatar.root.position.set(position.x, position.y - EYE_HEIGHT, position.z);
    starkAvatar.root.rotation.set(0, yaw + Math.PI, 0);
    if (typeof starkAvatar.updatePose === 'function') {
      starkAvatar.updatePose(
        time,
        bobPhase,
        Math.max(0, Math.min(1, starkMoveAmount)),
        isGrounded,
        Math.max(0, Math.min(1, carryBlend))
      );
    }
    starkAvatar.root.updateMatrixWorld(true);
  }

  function updateCarryAndSway(dt) {
    var targetCarry = carryingPiece ? 1 : 0;
    var blendRate = carryingPiece ? 10.0 : 12.0;
    carryBlend += (targetCarry - carryBlend) * Math.min(1, dt * blendRate);

    // Subtle swing inertia from mouse look
    var yawDelta = yaw - prevYaw;
    var pitchDelta = pitch - prevPitch;
    prevYaw = yaw;
    prevPitch = pitch;

    swayYawVel += (Math.max(-0.08, Math.min(0.08, yawDelta * 1.4)) - swayYawVel) * Math.min(1, dt * 12);
    swayPitchVel += (Math.max(-0.06, Math.min(0.06, pitchDelta * 1.4)) - swayPitchVel) * Math.min(1, dt * 12);
  }

  function updateArmPose(time, dt) {
    if (!armRig || !leftArmGroup || !rightArmGroup || !carrySlot) return;

    var idleBreath = Math.sin(time * 2.2) * 0.008;
    var walkBobY = Math.sin(bobPhase) * (carryingPiece ? 0.045 : 0.022) * bobAmount;
    var walkBobX = Math.cos(bobPhase * 0.5) * (carryingPiece ? 0.032 : 0.016) * bobAmount;

    armRig.position.set(
      walkBobX - swayYawVel * 0.45,
      idleBreath + walkBobY + swayPitchVel * 0.35,
      0
    );
    armRig.rotation.set(
      swayPitchVel * 0.5,
      swayYawVel * 0.65,
      -walkBobX * 0.8
    );

    // Idle tucked lower-corner pose -> Raised gripping pose when carrying
    var t = carryBlend;
    leftArmGroup.position.set(
      THREE.MathUtils.lerp(-0.52, -0.34, t),
      THREE.MathUtils.lerp(-0.42, -0.44, t),
      THREE.MathUtils.lerp(-0.66, -0.74, t)
    );
    leftArmGroup.rotation.set(
      THREE.MathUtils.lerp(-0.35, 0.28, t),
      THREE.MathUtils.lerp(0.18, -0.30, t),
      THREE.MathUtils.lerp(-0.15, -0.26, t)
    );

    rightArmGroup.position.set(
      THREE.MathUtils.lerp(0.52, 0.34, t),
      THREE.MathUtils.lerp(-0.42, -0.44, t),
      THREE.MathUtils.lerp(-0.66, -0.74, t)
    );
    rightArmGroup.rotation.set(
      THREE.MathUtils.lerp(-0.35, 0.28, t),
      THREE.MathUtils.lerp(-0.18, 0.30, t),
      THREE.MathUtils.lerp(0.15, 0.26, t)
    );

    // Keep carry slot centered in lower foreground with hefty wobble
    carrySlot.position.set(
      walkBobX * 0.5,
      -0.56 + walkBobY * 0.65,
      -1.32
    );
    carrySlot.rotation.set(
      0.46 + Math.sin(bobPhase) * 0.045 * bobAmount,
      0.06 + walkBobX * 0.45,
      0.03 + Math.cos(bobPhase * 0.5) * 0.05 * bobAmount
    );
  }

  function computeGridBounds() {
    if (!world || typeof world.getCellWorldPos !== 'function') return;
    var p0 = world.getCellWorldPos(0);
    var p8 = world.getCellWorldPos(8);
    if (!p0 || !p8) return;

    var minX = Math.min(p0.x, p8.x);
    var maxX = Math.max(p0.x, p8.x);
    var minZ = Math.min(p0.z, p8.z);
    var maxZ = Math.max(p0.z, p8.z);
    var span = Math.max(maxX - minX, maxZ - minZ);
    var cellStep = span > 0.1 ? span / 2 : 3.4;
    cellHalfExtent = cellStep * 0.48;
    var pad = cellStep * 0.58;

    gridBounds = {
      minX: minX - pad,
      maxX: maxX + pad,
      minZ: minZ - pad,
      maxZ: maxZ + pad
    };
  }

  function getGroundHeightAt(x, z) {
    if (world && typeof world.getGroundY === 'function') {
      return world.getGroundY(x, z);
    }
    if (!gridBounds) computeGridBounds();
    if (
      gridBounds &&
      world &&
      typeof world.getGridTopY === 'function' &&
      x >= gridBounds.minX &&
      x <= gridBounds.maxX &&
      z >= gridBounds.minZ &&
      z <= gridBounds.maxZ
    ) {
      return world.getGridTopY();
    }
    return 0;
  }

  function getCameraObstacles() {
    if (world && typeof world.getCameraObstacles === 'function') {
      var list = world.getCameraObstacles();
      if (Array.isArray(list)) return list;
    }
    if (worldData && Array.isArray(worldData.cameraObstacles)) {
      return worldData.cameraObstacles;
    }
    return [];
  }

  function applyCameraTransform(bobOffsetX, bobOffsetY, bobRoll, instant, dt) {
    if (!camera) return;
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yaw;
    camera.rotation.x = pitch;

    if (viewMode !== 'third') {
      camera.rotation.z = bobRoll || 0;
      camera.position.set(
        position.x + (bobOffsetX || 0),
        position.y + (bobOffsetY || 0),
        position.z
      );
      return;
    }

    camera.rotation.z = 0;

    var cosP = Math.cos(pitch);
    var sinP = Math.sin(pitch);
    var sinY = Math.sin(yaw);
    var cosY = Math.cos(yaw);

    tmpCamFwd.set(-cosP * sinY, sinP, -cosP * cosY);
    tmpCamRight.set(cosY, 0, -sinY);
    tmpCamUp.set(sinP * sinY, cosP, sinP * cosY);
    tmpCamBack.copy(tmpCamFwd).negate();

    var obstacles = getCameraObstacles();

    // Clip eye -> right-shoulder anchor against world obstacles
    tmpVecA.copy(tmpCamRight).multiplyScalar(THIRD_SHOULDER_RIGHT)
      .addScaledVector(tmpCamUp, THIRD_SHOULDER_UP);
    var shoulderLen = tmpVecA.length();
    tmpShoulder.copy(position).add(tmpVecA);
    if (obstacles.length > 0 && shoulderLen > 0.001) {
      tmpVecB.copy(tmpVecA).divideScalar(shoulderLen);
      camClipRaycaster.near = 0.05;
      camClipRaycaster.far = shoulderLen + THIRD_CAM_MARGIN;
      camClipRaycaster.set(position, tmpVecB);
      var sHits = camClipRaycaster.intersectObjects(obstacles, true);
      if (sHits.length > 0) {
        var clippedSLen = Math.max(0, Math.min(shoulderLen, sHits[0].distance - THIRD_CAM_MARGIN));
        tmpShoulder.copy(position).addScaledVector(tmpVecB, clippedSLen);
      }
    }

    // Clip trailing shoulder boom with 3-ray whisker probes
    var maxDist = THIRD_CAM_BACK;
    if (obstacles.length > 0) {
      var whiskerOffsets = [0, 0.2, -0.2];
      camClipRaycaster.near = 0.05;
      camClipRaycaster.far = THIRD_CAM_BACK + THIRD_CAM_MARGIN;
      for (var w = 0; w < whiskerOffsets.length; w++) {
        tmpRayOrigin.copy(tmpShoulder).addScaledVector(tmpCamRight, whiskerOffsets[w]);
        camClipRaycaster.set(tmpRayOrigin, tmpCamBack);
        var bHits = camClipRaycaster.intersectObjects(obstacles, true);
        if (bHits.length > 0) {
          var hitDist = Math.max(THIRD_MIN_DIST, bHits[0].distance - THIRD_CAM_MARGIN);
          if (hitDist < maxDist) maxDist = hitDist;
        }
      }
    }

    // Clip camera ray against ground/stone-grid height
    for (var s = 1; s <= 4; s++) {
      var probeDist = maxDist * (s * 0.25);
      tmpVecD.copy(tmpShoulder).addScaledVector(tmpCamBack, probeDist);
      var minCamY = getGroundHeightAt(tmpVecD.x, tmpVecD.z) + THIRD_GROUND_CLEARANCE;
      if (tmpVecD.y < minCamY && tmpCamBack.y < -0.001 && tmpShoulder.y > minCamY) {
        var tGround = (minCamY - tmpShoulder.y) / tmpCamBack.y;
        maxDist = Math.min(maxDist, Math.max(THIRD_MIN_DIST, tGround));
      }
    }

    if (instant || maxDist < camClipDist) {
      camClipDist = maxDist;
    } else {
      var recoverStep = Math.min(1, (dt || 0.016) * 12);
      camClipDist += (maxDist - camClipDist) * recoverStep;
    }

    camera.position.copy(tmpShoulder).addScaledVector(tmpCamBack, camClipDist);
    var finalMinY = getGroundHeightAt(camera.position.x, camera.position.z) + THIRD_GROUND_CLEARANCE;
    if (camera.position.y < finalMinY) {
      camera.position.y = finalMinY;
    }
  }

  function isPointerLocked() {
    return Boolean(domElement && document.pointerLockElement === domElement);
  }

  function usesTouchControls() {
    return touchMedia.matches;
  }

  function requestPointerLock() {
    if (usesTouchControls()) return false;
    if (!domElement || typeof domElement.requestPointerLock !== 'function') {
      pointerLockBlocked = true;
      return false;
    }
    try {
      var res = domElement.requestPointerLock();
      if (res && typeof res.catch === 'function') {
        res.catch(function () {
          pointerLockBlocked = true;
        });
      }
      setTimeout(function () {
        if (!isPointerLocked()) {
          pointerLockBlocked = true;
        }
      }, 90);
      return true;
    } catch (err) {
      pointerLockBlocked = true;
      return false;
    }
  }

  function clearInputs() {
    for (var k in keys) {
      if (Object.prototype.hasOwnProperty.call(keys, k)) {
        keys[k] = false;
      }
    }
    isMouseDown = false;
    dragMoved = false;
    clearTouchInputs();
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (!enabled) {
      clearInputs();
      disableInteraction();
    }
    syncTouchControls();
  }

  function disableInteraction() {
    activeCanInteract = false;
    updateLookTarget(false, null);
  }

  function resetPose() {
    clearTouchInputs();
    yaw = 0;
    pitch = -0.09;
    prevYaw = yaw;
    prevPitch = pitch;
    swayYawVel = 0;
    swayPitchVel = 0;
    bobPhase = 0;
    lastStepHalfCycle = 0;
    bobAmount = 0;
    carryBlend = 0;
    starkMoveAmount = 0;
    camClipDist = THIRD_CAM_BACK;

    if (carryingPiece) {
      dropCarriedPiece(true);
    }

    position.set(0, EYE_HEIGHT, 11.2);
    velocity.set(0, 0, 0);
    if (world && typeof world.resolveHorizontalCollision === 'function') {
      world.resolveHorizontalCollision(position, PLAYER_RADIUS);
    }
    floorY = getGroundHeightAt(position.x, position.z);
    position.y = floorY + EYE_HEIGHT;
    isGrounded = true;

    lookTarget.type = null;
    lookTarget.piece = null;
    lookTarget.cellIndex = null;
    lookTarget.valid = false;
    lookTarget.distance = null;

    syncRigVisibility();
    updateStarkAvatar(0);
    if (!cinematic) {
      applyCameraTransform(0, 0, 0, true, 0);
    }
    updateArmPose(0, 0.016);
  }

  function getViewMode() {
    return viewMode;
  }

  function toggleView() {
    viewMode = viewMode === 'first' ? 'third' : 'first';
    ensureThirdPersonAvatar();
    syncRigVisibility();
    updateStarkAvatar(lastTimeSec);
    if (!cinematic) {
      applyCameraTransform(0, 0, 0, true, 0);
    }
    syncCarriedPieceTransform();
    updateLookTarget(activeCanInteract, activeBoard);
    return viewMode;
  }

  function setCinematic(active) {
    cinematic = Boolean(active);
    if (cinematic) clearTouchInputs();
    syncTouchControls();
    ensureThirdPersonAvatar();
    syncRigVisibility();
    if (!cinematic) {
      updateStarkAvatar(lastTimeSec);
      applyCameraTransform(0, 0, 0, true, 0);
      syncCarriedPieceTransform();
      updateLookTarget(activeCanInteract, activeBoard);
    }
  }

  function getCarryingPiece() {
    return carryingPiece;
  }

  function dropCarriedPiece(silent) {
    if (!carryingPiece) return null;
    var dropped = carryingPiece;
    carryingPiece = null;

    if (dropped.mesh) {
      dropped.mesh.scale.copy(carriedOrigScale);
      dropped.mesh.rotation.order = 'YXZ';
    }
    if (world && typeof world.returnPieceToHome === 'function') {
      world.returnPieceToHome(dropped);
    } else {
      dropped.state = 'available';
      dropped.cellIndex = null;
    }

    if (!silent && audio && typeof audio.playDrop === 'function') {
      audio.playDrop();
    }
    if (!silent && callbacks.onDropPiece) {
      callbacks.onDropPiece(dropped);
    }
    return dropped;
  }

  function releaseCarriedPieceForPlacement() {
    if (!carryingPiece) return null;
    var piece = carryingPiece;
    carryingPiece = null;
    if (piece.mesh) {
      piece.mesh.scale.copy(carriedOrigScale);
      piece.mesh.rotation.order = 'YXZ';
    }
    return piece;
  }

  function getSpeedInfo() {
    var carrying = Boolean(carryingPiece);
    var sprinting = !carrying && Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
    var moveCap = carrying ? CARRIED_SPEED : (sprinting ? SPRINT_SPEED : BASE_SPEED);
    var actualHorizSpeed = Math.hypot(velocity.x, velocity.z);
    var speedPercent = Math.round((moveCap / BASE_SPEED) * 100);
    return {
      currentSpeed: moveCap,
      actualSpeed: actualHorizSpeed,
      moveSpeedCap: moveCap,
      baseSpeed: BASE_SPEED,
      carriedSpeed: CARRIED_SPEED,
      speedPercent: speedPercent,
      isCarrying: carrying,
      isSprinting: sprinting
    };
  }

  function getLookTarget() {
    return {
      type: lookTarget.type,
      piece: lookTarget.piece,
      cellIndex: lookTarget.cellIndex,
      valid: lookTarget.valid,
      distance: lookTarget.distance
    };
  }

  function collectCellMeshes() {
    var targets = [];
    if (worldData && Array.isArray(worldData.gridCells)) {
      for (var i = 0; i < worldData.gridCells.length; i++) {
        var entry = worldData.gridCells[i];
        if (!entry) continue;
        if (entry.mesh) targets.push(entry.mesh);
        else if (entry.isObject3D) targets.push(entry);
      }
    }
    if (targets.length === 0 && camera && camera.parent) {
      return camera.parent.children;
    }
    return targets;
  }

  function updateLookTarget(canInteract, board) {
    lookTarget.type = null;
    lookTarget.piece = null;
    lookTarget.cellIndex = null;
    lookTarget.valid = false;
    lookTarget.distance = null;

    if (!camera || !world || !canInteract) {
      if (world) {
        if (typeof world.setHoveredPiece === 'function') world.setHoveredPiece(null);
        if (typeof world.setHoveredCell === 'function') world.setHoveredCell(-1, false);
      }
      return;
    }

    camera.updateMatrixWorld(true);
    raycaster.setFromCamera(centerNDC, camera);
    var isThirdPerson = viewMode === 'third';
    var camToEyeOffset = isThirdPerson ? raycaster.ray.origin.distanceTo(position) : 0;

    if (!carryingPiece) {
      // Looking to pick up an available giant wooden 'X'
      var availX = typeof world.getAvailablePieces === 'function'
        ? world.getAvailablePieces('X')
        : [];
      var pieceMeshes = [];
      for (var i = 0; i < availX.length; i++) {
        if (availX[i] && availX[i].mesh && availX[i].state === 'available') {
          pieceMeshes.push(availX[i].mesh);
        }
      }

      raycaster.far = PICKUP_REACH + camToEyeOffset;
      if (pieceMeshes.length > 0 && typeof world.getPieceByMesh === 'function') {
        var hits = raycaster.intersectObjects(pieceMeshes, true);
        for (var h = 0; h < hits.length; h++) {
          var p = world.getPieceByMesh(hits[h].object);
          if (p && p.symbol === 'X' && p.state === 'available') {
            var hitDist = hits[h].distance;
            if (isThirdPerson) {
              var eyeDist = position.distanceTo(hits[h].point);
              if (eyeDist > PICKUP_REACH) continue;
              tmpVecC.copy(hits[h].point).sub(position);
              if (tmpVecC.dot(raycaster.ray.direction) < -0.35) continue;
              hitDist = eyeDist;
            }
            lookTarget.type = 'piece';
            lookTarget.piece = p;
            lookTarget.valid = true;
            lookTarget.distance = hitDist;
            break;
          }
        }
      }

      // Proximity + forward-cone fallback when standing right next to a wooden X
      if (!lookTarget.piece && availX.length > 0) {
        camera.getWorldDirection(tmpForward);
        tmpForward.y = 0;
        if (tmpForward.lengthSq() > 0.0001) tmpForward.normalize();

        var bestPiece = null;
        var bestScore = Infinity;
        for (var j = 0; j < availX.length; j++) {
          var cand = availX[j];
          if (!cand || cand.state !== 'available' || !cand.mesh) continue;
          cand.mesh.getWorldPosition(tmpVecA);
          var dx = tmpVecA.x - position.x;
          var dz = tmpVecA.z - position.z;
          var distXZ = Math.hypot(dx, dz);
          if (distXZ > 3.1) continue;

          var dot = 1;
          if (distXZ > 0.15) {
            dot = (dx / distXZ) * tmpForward.x + (dz / distXZ) * tmpForward.z;
          }
          if (distXZ < 1.85 || dot > 0.45) {
            var score = distXZ - dot * 0.6;
            if (score < bestScore) {
              bestScore = score;
              bestPiece = cand;
            }
          }
        }
        if (bestPiece) {
          bestPiece.mesh.getWorldPosition(tmpVecA);
          lookTarget.type = 'piece';
          lookTarget.piece = bestPiece;
          lookTarget.valid = true;
          lookTarget.distance = position.distanceTo(tmpVecA);
        }
      }

      if (typeof world.setHoveredPiece === 'function') {
        world.setHoveredPiece(lookTarget.piece);
      }
      if (typeof world.setHoveredCell === 'function') {
        world.setHoveredCell(-1, false);
      }
    } else {
      // Carrying 'X': aiming at a stone 3x3 cell
      var cellTargets = collectCellMeshes();
      raycaster.far = PLACE_REACH + camToEyeOffset;

      if (cellTargets.length > 0 && typeof world.getCellIndexByMesh === 'function') {
        var cellHits = raycaster.intersectObjects(cellTargets, true);
        for (var ch = 0; ch < cellHits.length; ch++) {
          var idx = world.getCellIndexByMesh(cellHits[ch].object);
          if (idx >= 0 && idx <= 8) {
            var cellDist = cellHits[ch].distance;
            if (isThirdPerson) {
              var cellEyeDist = position.distanceTo(cellHits[ch].point);
              if (cellEyeDist > PLACE_REACH) continue;
              tmpVecC.copy(cellHits[ch].point).sub(position);
              if (tmpVecC.dot(raycaster.ray.direction) < -0.35) continue;
              cellDist = cellEyeDist;
            }
            var isValid = !board || board[idx] === null;
            lookTarget.type = 'cell';
            lookTarget.cellIndex = idx;
            lookTarget.valid = isValid;
            lookTarget.distance = cellDist;
            break;
          }
        }
      }

      // Standing directly on / looking near a stone cell fallback
      if (lookTarget.cellIndex === null && typeof world.getCellWorldPos === 'function' && pitch < 0.25) {
        var closestCell = -1;
        var closestDist = Infinity;
        for (var c = 0; c < 9; c++) {
          var cp = world.getCellWorldPos(c);
          if (!cp) continue;
          var cdx = Math.abs(cp.x - position.x);
          var cdz = Math.abs(cp.z - position.z);
          if (cdx <= cellHalfExtent && cdz <= cellHalfExtent) {
            var d = Math.hypot(cdx, cdz);
            if (d < closestDist) {
              closestDist = d;
              closestCell = c;
            }
          }
        }
        if (closestCell >= 0) {
          lookTarget.type = 'cell';
          lookTarget.cellIndex = closestCell;
          lookTarget.valid = !board || board[closestCell] === null;
          lookTarget.distance = closestDist;
        }
      }

      if (typeof world.setHoveredPiece === 'function') {
        world.setHoveredPiece(null);
      }
      if (typeof world.setHoveredCell === 'function') {
        world.setHoveredCell(
          lookTarget.cellIndex !== null ? lookTarget.cellIndex : -1,
          lookTarget.valid
        );
      }
    }
  }

  function tryInteract(canInteract, board) {
    if (!enabled || !canInteract) return;
    updateLookTarget(canInteract, board);

    if (!carryingPiece) {
      if (lookTarget.type === 'piece' && lookTarget.piece && lookTarget.piece.state === 'available') {
        var p = lookTarget.piece;
        p.state = 'carried';
        p.cellIndex = null;
        carryingPiece = p;
        carriedOrigScale.set(1, 1, 1);
        if (audio && typeof audio.playPickup === 'function') {
          audio.playPickup();
        }
        if (typeof world.setHoveredPiece === 'function') {
          world.setHoveredPiece(null);
        }
        if (callbacks.onPickupPiece) {
          callbacks.onPickupPiece(p);
        }
      }
      return;
    }

    // Carrying X: attempt placement on aimed stone cell
    if (lookTarget.type === 'cell' && lookTarget.cellIndex !== null) {
      if (!lookTarget.valid) {
        if (audio && typeof audio.playClick === 'function') {
          audio.playClick();
        }
        if (callbacks.onInvalidInteract) {
          callbacks.onInvalidInteract('occupied', lookTarget.cellIndex);
        }
        return;
      }

      var targetIdx = lookTarget.cellIndex;
      var activePiece = carryingPiece;

      if (callbacks.onPlacePiece) {
        var accepted = callbacks.onPlacePiece(activePiece, targetIdx);
        if (accepted !== false) {
          releaseCarriedPieceForPlacement();
          if (typeof world.setHoveredCell === 'function') {
            world.setHoveredCell(-1, false);
          }
        }
      } else {
        releaseCarriedPieceForPlacement();
        if (world && typeof world.placePieceOnCell === 'function') {
          world.placePieceOnCell(activePiece, targetIdx, true);
        }
      }
    } else if (callbacks.onInvalidInteract) {
      callbacks.onInvalidInteract('no_cell', null);
    }
  }

  function syncCarriedPieceTransform() {
    if (!carryingPiece || !carryingPiece.mesh) return;
    var activeSlot = (viewMode === 'third' && starkAvatar && starkAvatar.carrySlot)
      ? starkAvatar.carrySlot
      : carrySlot;
    if (!activeSlot) return;

    if (viewMode === 'third' && starkAvatar && starkAvatar.root) {
      starkAvatar.root.updateMatrixWorld(true);
    } else if (camera) {
      camera.updateMatrixWorld(true);
    }

    activeSlot.getWorldPosition(tmpVecB);
    activeSlot.getWorldQuaternion(tmpQuat);
    activeSlot.getWorldScale(tmpScale);

    carryingPiece.mesh.position.copy(tmpVecB);
    carryingPiece.mesh.quaternion.copy(tmpQuat);

    var hasCustomScale = Math.abs(tmpScale.x - 1) > 0.01 ||
      Math.abs(tmpScale.y - 1) > 0.01 ||
      Math.abs(tmpScale.z - 1) > 0.01;
    if (hasCustomScale) {
      carryingPiece.mesh.scale.set(
        carriedOrigScale.x * tmpScale.x,
        carriedOrigScale.y * tmpScale.y,
        carriedOrigScale.z * tmpScale.z
      );
    } else {
      carryingPiece.mesh.scale.set(
        carriedOrigScale.x * 0.52,
        carriedOrigScale.y * 0.52,
        carriedOrigScale.z * 0.52
      );
    }
  }

  var activeCanInteract = false;
  var activeBoard = null;

  function canUseTouchControls() {
    return enabled && !cinematic && usesTouchControls();
  }

  function syncTouchControls() {
    if (touchControls) touchControls.hidden = !canUseTouchControls();
  }

  function updateStick(e) {
    if (e.pointerId !== stickPointer) return;

    var dx = e.clientX - stickCenterX;
    var dy = e.clientY - stickCenterY;
    var distance = Math.hypot(dx, dy);
    var thumbScale = distance > stickRadius ? stickRadius / distance : 1;
    var tilt = Math.min(distance / stickRadius, 1);
    var drive = Math.max(0, (tilt - STICK_DEAD_ZONE) / (1 - STICK_DEAD_ZONE));

    touchStrafe = distance > 0 ? dx / distance * drive : 0;
    touchForward = distance > 0 ? -dy / distance * drive : 0;
    touchThumb.style.setProperty('--stick-x', dx * thumbScale + 'px');
    touchThumb.style.setProperty('--stick-y', dy * thumbScale + 'px');
  }

  function startStick(e) {
    if (e.pointerType !== 'touch' || stickPointer !== null || !canUseTouchControls()) return;
    var bounds = touchStick.getBoundingClientRect();
    stickCenterX = bounds.left + bounds.width / 2;
    stickCenterY = bounds.top + bounds.height / 2;
    stickRadius = Math.min(bounds.width, bounds.height) * 0.25;
    if (stickRadius === 0) return;

    e.preventDefault();
    stickPointer = e.pointerId;
    touchStick.setPointerCapture(stickPointer);
    updateStick(e);
  }

  function endStick(e) {
    if (stickPointer === null || (e && e.pointerId !== stickPointer)) return;
    var pointer = stickPointer;
    stickPointer = null;
    touchStrafe = 0;
    touchForward = 0;
    touchThumb.style.removeProperty('--stick-x');
    touchThumb.style.removeProperty('--stick-y');
    if (touchStick.hasPointerCapture(pointer)) touchStick.releasePointerCapture(pointer);
  }

  function applyLookDelta(dx, dy, sensitivity) {
    yaw -= dx * sensitivity;
    pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pitch - dy * sensitivity));
  }

  function startTouchLook(e) {
    if (e.pointerType !== 'touch' || !canUseTouchControls()) return;
    e.preventDefault();
    if (lookPointer !== null) return;

    lookPointer = e.pointerId;
    touchLookX = e.clientX;
    touchLookY = e.clientY;
    domElement.setPointerCapture(lookPointer);
  }

  function moveTouchLook(e) {
    if (e.pointerId !== lookPointer) return;
    applyLookDelta(e.clientX - touchLookX, e.clientY - touchLookY, DRAG_SENSITIVITY);
    touchLookX = e.clientX;
    touchLookY = e.clientY;
  }

  function endTouchLook(e) {
    if (lookPointer === null || (e && e.pointerId !== lookPointer)) return;
    var pointer = lookPointer;
    lookPointer = null;
    if (domElement.hasPointerCapture(pointer)) domElement.releasePointerCapture(pointer);
  }

  function clearTouchInputs() {
    endStick();
    endTouchLook();
    touchJumpQueued = false;
  }

  function bindTouchAction(id, action) {
    var button = document.getElementById(id);
    button.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || !canUseTouchControls()) return;
      e.preventDefault();
      action();
    });
    button.addEventListener('click', function (e) {
      // Preserve keyboard and assistive activation.
      if (e.detail === 0 && !e.pointerType && canUseTouchControls()) action();
    });
  }

  function bindTouchControls() {
    touchControls = document.getElementById('touch-controls');
    if (!touchControls || !domElement) return;
    touchStick = document.getElementById('touch-stick');
    touchThumb = document.getElementById('touch-stick-thumb');
    var gameShell = touchControls.closest('#game-shell');

    function onTouchMediaChange() {
      clearTouchInputs();
      gameShell.classList.toggle('touch-input', usesTouchControls());
      syncTouchControls();
    }

    touchMedia.addEventListener('change', onTouchMediaChange);
    onTouchMediaChange();

    touchStick.addEventListener('pointerdown', startStick);
    touchStick.addEventListener('pointermove', updateStick);
    domElement.addEventListener('pointerdown', startTouchLook);
    domElement.addEventListener('pointermove', moveTouchLook);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (type) {
      touchStick.addEventListener(type, endStick);
      domElement.addEventListener(type, endTouchLook);
    });
    window.addEventListener('resize', clearTouchInputs);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearTouchInputs();
    });

    touchControls.addEventListener('keydown', function (e) {
      if (e.code === 'Space') e.stopPropagation();
    });
    bindTouchAction('touch-interact', function () {
      tryInteract(activeCanInteract, activeBoard);
    });
    bindTouchAction('touch-return', function () {
      dropCarriedPiece(false);
    });
    bindTouchAction('touch-jump', function () {
      touchJumpQueued = true;
    });
  }

  function onKeyDown(e) {
    if (!enabled) return;
    var code = e.code;

    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    var wasDown = Boolean(keys[code]);
    keys[code] = true;

    if (!wasDown) {
      if (code === 'KeyE') {
        tryInteract(activeCanInteract, activeBoard);
      } else if (code === 'KeyQ') {
        if (carryingPiece) {
          dropCarriedPiece(false);
        }
      }
    }
  }

  function onKeyUp(e) {
    keys[e.code] = false;
  }

  function onMouseDown(e) {
    if (!enabled) return;
    if (e.target !== domElement) return;

    isMouseDown = true;
    downButton = e.button;
    downX = e.clientX;
    downY = e.clientY;
    lastMoveX = e.clientX;
    lastMoveY = e.clientY;
    dragMoved = false;

    if (!isPointerLocked() && !pointerLockBlocked && e.button === 0) {
      requestPointerLock();
    }
  }

  function onMouseMove(e) {
    if (!enabled) return;

    if (isPointerLocked()) {
      var mx = Math.max(-180, Math.min(180, e.movementX || 0));
      var my = Math.max(-180, Math.min(180, e.movementY || 0));
      applyLookDelta(mx, my, MOUSE_SENSITIVITY);
      return;
    }

    if (isMouseDown) {
      var dx = e.clientX - lastMoveX;
      var dy = e.clientY - lastMoveY;
      lastMoveX = e.clientX;
      lastMoveY = e.clientY;

      if (!dragMoved && Math.hypot(e.clientX - downX, e.clientY - downY) > 4) {
        dragMoved = true;
      }

      if (dragMoved) {
        applyLookDelta(dx, dy, DRAG_SENSITIVITY);
      }
    }
  }

  function onMouseUp(e) {
    if (!enabled) {
      isMouseDown = false;
      return;
    }

    var wasDrag = dragMoved;
    var btn = e.button;
    isMouseDown = false;
    dragMoved = false;

    if (wasDrag) return;
    if (e.target !== domElement && !isPointerLocked()) return;

    if (btn === 0) {
      tryInteract(activeCanInteract, activeBoard);
    } else if (btn === 2) {
      if (carryingPiece) {
        dropCarriedPiece(false);
      }
    }
  }

  function onContextMenu(e) {
    if (enabled && e.target === domElement) {
      e.preventDefault();
    }
  }

  function onWindowBlur() {
    clearInputs();
  }

  function onPointerLockError() {
    pointerLockBlocked = true;
  }

  function bindEvents() {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('pointerlockerror', onPointerLockError);

    if (domElement) {
      domElement.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      domElement.addEventListener('contextmenu', onContextMenu);
    }
  }

  function update(time, dt, canInteract, board) {
    activeCanInteract = Boolean(canInteract);
    activeBoard = board || null;

    var clampedDt = Math.min(dt || 0.016, 0.05);
    var carrying = Boolean(carryingPiece);
    var sprinting = enabled && !carrying && Boolean(keys['ShiftLeft'] || keys['ShiftRight']);
    var moveCap = carrying ? CARRIED_SPEED : (sprinting ? SPRINT_SPEED : BASE_SPEED);

    var inputForward = 0;
    var inputStrafe = 0;
    if (enabled) {
      inputForward = touchForward;
      inputStrafe = touchStrafe;
      if (keys['KeyW'] || keys['ArrowUp']) inputForward += 1;
      if (keys['KeyS'] || keys['ArrowDown']) inputForward -= 1;
      if (keys['KeyD'] || keys['ArrowRight']) inputStrafe += 1;
      if (keys['KeyA'] || keys['ArrowLeft']) inputStrafe -= 1;
    }

    // Horizontal forward & right vectors derived from yaw
    tmpForward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    tmpRight.set(Math.cos(yaw), 0, -Math.sin(yaw));

    tmpVecC.set(0, 0, 0);
    if (inputForward !== 0) tmpVecC.addScaledVector(tmpForward, inputForward);
    if (inputStrafe !== 0) tmpVecC.addScaledVector(tmpRight, inputStrafe);
    if (tmpVecC.lengthSq() > 1) tmpVecC.normalize();

    var accel = carrying ? 11.0 : 18.0;
    var targetVx = tmpVecC.x * moveCap;
    var targetVz = tmpVecC.z * moveCap;
    var lerpFactor = 1 - Math.exp(-accel * clampedDt);
    velocity.x += (targetVx - velocity.x) * lerpFactor;
    velocity.z += (targetVz - velocity.z) * lerpFactor;

    if (enabled && isGrounded && (keys['Space'] || touchJumpQueued)) {
      velocity.y = carrying ? JUMP_SPEED_CARRIED : JUMP_SPEED_NORMAL;
      isGrounded = false;
    }
    touchJumpQueued = false;

    velocity.y -= GRAVITY * clampedDt;

    position.x += velocity.x * clampedDt;
    position.z += velocity.z * clampedDt;
    position.y += velocity.y * clampedDt;

    if (world && typeof world.resolveHorizontalCollision === 'function') {
      world.resolveHorizontalCollision(position, PLAYER_RADIUS);
    }

    var targetFloorY = getGroundHeightAt(position.x, position.z);
    floorY += (targetFloorY - floorY) * Math.min(1, clampedDt * 14.0);
    var minEyeY = floorY + EYE_HEIGHT;

    if (position.y <= minEyeY) {
      position.y = minEyeY;
      velocity.y = 0;
      isGrounded = true;
    } else if (position.y > minEyeY + 0.08) {
      isGrounded = false;
    }

    lastTimeSec = time || 0;

    // Camera bob & heavy footsteps
    var horizSpeed = Math.hypot(velocity.x, velocity.z);
    var movingOnGround = isGrounded && horizSpeed > 0.45;
    var targetBobAmt = movingOnGround ? Math.min(1, horizSpeed / moveCap) : 0;
    bobAmount += (targetBobAmt - bobAmount) * Math.min(1, clampedDt * 10);

    var targetMoveAmt = moveCap > 0.001 ? Math.min(1, horizSpeed / moveCap) : 0;
    if (targetMoveAmt < 0.01) targetMoveAmt = 0;
    starkMoveAmount += (targetMoveAmt - starkMoveAmount) * Math.min(1, clampedDt * 12);
    if (starkMoveAmount < 0.005 && targetMoveAmt === 0) starkMoveAmount = 0;

    var bobOffsetX = 0;
    var bobOffsetY = 0;
    var bobRoll = 0;

    if (bobAmount > 0.02) {
      var freq = carrying ? 6.4 : (sprinting ? 13.0 : 9.6);
      bobPhase += clampedDt * freq * (0.45 + 0.55 * bobAmount);

      var ampY = carrying ? 0.085 : (sprinting ? 0.058 : 0.042);
      var ampX = carrying ? 0.045 : 0.024;
      bobOffsetY = Math.sin(bobPhase) * ampY * bobAmount;
      bobOffsetX = Math.cos(bobPhase * 0.5) * ampX * bobAmount;
      bobRoll = carrying ? Math.cos(bobPhase * 0.5) * 0.022 * bobAmount : 0;

      // Footstep trigger on every downward footfall trough
      var halfCycle = Math.floor((bobPhase + Math.PI * 0.5) / (Math.PI * 2));
      if (movingOnGround && halfCycle !== lastStepHalfCycle) {
        lastStepHalfCycle = halfCycle;
        if (audio && typeof audio.playStep === 'function') {
          audio.playStep(carrying);
        }
      }
    }

    updateCarryAndSway(clampedDt);
    syncRigVisibility();
    updateStarkAvatar(lastTimeSec);
    if (!cinematic) {
      applyCameraTransform(bobOffsetX, bobOffsetY, bobRoll, false, clampedDt);
    }
    updateArmPose(lastTimeSec, clampedDt);
    syncCarriedPieceTransform();
    updateLookTarget(activeCanInteract, activeBoard);
  }

  function init(cam, dom, worldRef, audioRef, cbs) {
    camera = cam;
    domElement = dom;
    world = worldRef;
    audio = audioRef;
    callbacks = cbs || {};

    if (starkAvatar && starkAvatar.root && starkAvatar.root.parent) {
      starkAvatar.root.parent.remove(starkAvatar.root);
    }
    starkAvatar = null;

    computeGridBounds();
    buildFirstPersonArms();
    ensureThirdPersonAvatar();
    bindEvents();
    bindTouchControls();
    resetPose();
  }

  function setWorldData(data) {
    worldData = data || null;
    computeGridBounds();
  }

  function setCallbacks(cbs) {
    callbacks = cbs || {};
  }

  window.HW06.Player = {
    init: init,
    setWorldData: setWorldData,
    setCallbacks: setCallbacks,
    resetPose: resetPose,
    setEnabled: setEnabled,
    disableInteraction: disableInteraction,
    getViewMode: getViewMode,
    toggleView: toggleView,
    setCinematic: setCinematic,
    usesTouchControls: usesTouchControls,
    requestPointerLock: requestPointerLock,
    isPointerLocked: isPointerLocked,
    getCarryingPiece: getCarryingPiece,
    dropCarriedPiece: function () { return dropCarriedPiece(false); },
    getSpeedInfo: getSpeedInfo,
    getLookTarget: getLookTarget,
    update: update
  };
})();
