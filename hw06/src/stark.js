(function () {
  'use strict';

  var HW06 = (window.HW06 = window.HW06 || {});

  function createAvatar() {
    var root = new THREE.Group();
    root.name = 'StarkAvatar';
    var body = new THREE.Group();
    root.add(body);

    var textures = HW06.Textures;
    var coatTex = textures ? textures.getFabricTexture('#e5a5a0', '#c8857e') : null;
    var pantsTex = textures ? textures.getFabricTexture('#e5e1e1', '#c3b9ba') : null;

    function material(color, map) {
      return new THREE.MeshStandardMaterial({ color: color, map: map || null, roughness: 0.8, flatShading: true });
    }

    var sleeveMat = material(0xa93228, coatTex);
    var coatMat = material(0xa93228, coatTex);
    var coatEdgeMat = material(0x76241f);
    var cuffMat = material(0x3a2628);
    var skinMat = material(0xe9ad86);
    var earMat = material(0xb9735f);
    var pantsMat = material(0x25242b, pantsTex);
    var shirtMat = material(0x201e24);
    var bootMat = material(0x332725);
    var soleMat = material(0x231b1a);
    var linenMat = material(0xeadac5);
    var linenShadowMat = material(0xbbab9b);
    var darkHairMat = material(0x241417);
    var hairBaseMat = material(0x751b16);
    var hairMat = material(0xa22615);
    var hairHighlightMat = material(0xc34521);
    var lashMat = material(0x3d221e);
    var irisMat = material(0x8d4834);
    var whiteMat = material(0xfff0e0);
    var scarMat = material(0x9f5246);

    function mesh(parent, geometry, mat, x, y, z) {
      var part = new THREE.Mesh(geometry, mat);
      part.position.set(x, y, z);
      part.castShadow = true;
      parent.add(part);
      return part;
    }

    function relief(parent, outline, depth, mat, z) {
      var shape = new THREE.Shape();
      shape.moveTo(outline[0][0], outline[0][1]);
      for (var i = 1; i < outline.length; i++) shape.lineTo(outline[i][0], outline[i][1]);
      shape.closePath();
      return mesh(parent, new THREE.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false }), mat, 0, 0, z);
    }

    mesh(body, new THREE.BoxGeometry(0.441, 0.23, 0.302), pantsMat, 0, 0.888, 0);
    mesh(body, new THREE.BoxGeometry(0.475, 0.466, 0.313), shirtMat, 0, 1.191, 0);
    mesh(body, new THREE.BoxGeometry(0.359, 0.149, 0.32), linenMat, 0, 0.999, 0.008);
    mesh(body, new THREE.BoxGeometry(0.357, 0.025, 0.018), linenShadowMat, 0, 0.989, 0.171).rotation.z = 0.105;
    mesh(body, new THREE.BoxGeometry(0.034, 0.381, 0.019), linenMat, 0, 1.23, 0.161);
    for (var fastener = 0; fastener < 4; fastener++) {
      mesh(body, new THREE.BoxGeometry(0.13, 0.014, 0.022), linenMat, 0, 1.124 + fastener * 0.076, 0.169);
    }

    // The open coat wraps the back and flares out below the waist.
    var coat = mesh(body, new THREE.CylinderGeometry(0.268, 0.323, 0.692, 10, 1, true, 0.41, Math.PI * 2 - 0.82), coatMat, 0, 1.1, -0.035);
    coat.material.side = THREE.DoubleSide;
    coat.scale.z = 0.71;
    for (var side = -1; side <= 1; side += 2) {
      relief(body, [[side * 0.118, 1.448], [side * 0.278, 1.413], [side * 0.257, 0.776],
        [side * 0.093, 0.764], [side * 0.092, 0.999], [side * 0.132, 1.247]], 0.085, coatMat, 0.092);
      mesh(body, new THREE.BoxGeometry(0.159, 0.024, 0.012), coatEdgeMat, side * 0.173, 0.798, 0.177);
      relief(body, [[side * 0.111, 1.47], [side * 0.214, 1.446], [side * 0.264, 1.372],
        [side * 0.186, 1.396], [side * 0.143, 1.317]], 0.025, linenMat, 0.169);
    }
    mesh(body, new THREE.CylinderGeometry(0.126, 0.148, 0.086, 8), shirtMat, 0, 1.45, 0.01);
    mesh(body, new THREE.CylinderGeometry(0.113, 0.126, 0.125, 8), skinMat, 0, 1.507, 0.011);
    mesh(body, new THREE.CylinderGeometry(0.128, 0.134, 0.02, 8), linenMat, 0, 1.493, 0.011);

    var head = new THREE.Group();
    head.position.set(0, 1.636, 0.014);
    body.add(head);
    relief(head, [[-0.215, 0.248], [-0.157, 0.3], [0.154, 0.3], [0.222, 0.249], [0.215, 0.066],
      [0.156, -0.037], [0.062, -0.106], [-0.045, -0.107], [-0.156, -0.05], [-0.217, 0.064]], 0.377, skinMat, -0.174);
    var hairCap = mesh(head, new THREE.SphereGeometry(1, 12, 8), hairBaseMat, 0, 0.182, -0.048);
    hairCap.scale.set(0.261, 0.24, 0.239);
    var hairUp = new THREE.Vector3(0, 1, 0);
    var napeLocks = [
      [-0.17, 0.28, -0.151, -0.23, 0.058, -0.142, hairBaseMat],
      [-0.111, 0.304, -0.222, -0.151, 0.01, -0.185, hairMat],
      [-0.031, 0.336, -0.231, -0.05, -0.022, -0.209, hairBaseMat],
      [0.054, 0.326, -0.23, 0.075, 0.015, -0.202, hairMat],
      [0.133, 0.302, -0.207, 0.171, 0.041, -0.181, hairBaseMat],
      [0.185, 0.258, -0.14, 0.237, 0.074, -0.132, hairMat]
    ];
    for (var nape = 0; nape < napeLocks.length; nape++) {
      var strand = napeLocks[nape];
      var start = new THREE.Vector3(strand[0], strand[1], strand[2]);
      var end = new THREE.Vector3(strand[3], strand[4], strand[5]);
      var center = start.clone().lerp(end, 0.5);
      var taper = mesh(head, new THREE.ConeGeometry(0.067, start.distanceTo(end), 5), strand[6], center.x, center.y, center.z);
      taper.quaternion.setFromUnitVectors(hairUp, end.sub(start).normalize());
    }
    var eyes = [];
    for (var faceSide = -1; faceSide <= 1; faceSide += 2) {
      var ear = mesh(head, new THREE.IcosahedronGeometry(0.063, 1), skinMat, faceSide * 0.225, 0.092, -0.005);
      ear.scale.set(0.69, 1.13, 0.67);
      mesh(head, new THREE.IcosahedronGeometry(0.031), earMat, faceSide * 0.242, 0.092, 0.028).scale.set(0.48, 1.08, 0.43);
      var eye = new THREE.Group();
      eye.position.set(faceSide * 0.105, 0.108, 0.205);
      eyes.push(eye);
      head.add(eye);
      mesh(eye, new THREE.BoxGeometry(0.093, 0.06, 0.012), whiteMat, 0, 0, 0);
      mesh(eye, new THREE.BoxGeometry(0.041, 0.059, 0.01), irisMat, -faceSide * 0.008, 0, 0.008);
      mesh(eye, new THREE.BoxGeometry(0.022, 0.039, 0.01), lashMat, -faceSide * 0.008, 0, 0.013);
      mesh(eye, new THREE.BoxGeometry(0.011, 0.015, 0.009), whiteMat, 0.003 - faceSide * 0.008, 0.013, 0.019);
      mesh(eye, new THREE.BoxGeometry(0.104, 0.014, 0.019), lashMat, 0, 0.032, 0.004).rotation.z = faceSide * 0.089;
      mesh(head, new THREE.BoxGeometry(0.086, 0.016, 0.013), darkHairMat, faceSide * 0.108, 0.169, 0.208).rotation.z = faceSide * 0.155;

      var backSpike = mesh(head, new THREE.ConeGeometry(0.079, 0.27, 5), hairMat, faceSide * 0.227, 0.213, -0.052);
      backSpike.rotation.z = -faceSide * 2.36;
      var sideburn = mesh(head, new THREE.ConeGeometry(0.062, 0.207, 5), hairBaseMat, faceSide * 0.214, 0.177, 0.101);
      sideburn.rotation.z = faceSide * 2.94;
    }
    mesh(head, new THREE.IcosahedronGeometry(0.03), skinMat, 0, 0.055, 0.215).scale.set(0.72, 1, 0.58);
    relief(head, [[-0.049, -0.025], [-0.01, -0.037], [0.029, -0.032], [0.056, -0.012],
      [0.027, -0.048], [-0.017, -0.053]], 0.006, scarMat, 0.204);

    // Offset, tapered locks break up the cap and leave a gap over the forehead scar.
    var fringe = [
      [[[-0.033, 0.391], [-0.143, 0.353], [-0.242, 0.253], [-0.271, 0.13], [-0.208, 0.182]], hairBaseMat],
      [[[-0.038, 0.393], [-0.118, 0.358], [-0.2, 0.265], [-0.187, 0.138], [-0.13, 0.232]], hairMat],
      [[[-0.029, 0.403], [-0.093, 0.318], [-0.114, 0.221], [-0.069, 0.166], [-0.047, 0.271]], hairHighlightMat],
      [[[0.003, 0.411], [-0.045, 0.337], [-0.023, 0.22], [0.025, 0.157], [0.017, 0.293]], hairMat],
      [[[0.031, 0.402], [0.068, 0.322], [0.116, 0.24], [0.169, 0.158], [0.15, 0.283]], hairHighlightMat],
      [[[0.037, 0.389], [0.163, 0.355], [0.247, 0.255], [0.271, 0.135], [0.196, 0.197], [0.134, 0.309]], hairMat],
      [[[-0.005, 0.409], [-0.028, 0.355], [0.015, 0.278], [0.035, 0.305], [0.028, 0.372]], darkHairMat]
    ];
    for (var lock = 0; lock < fringe.length; lock++) {
      relief(head, fringe[lock][0], 0.209 + lock * 0.004, fringe[lock][1], -0.005);
    }
    var cowlick = mesh(head, new THREE.ConeGeometry(0.061, 0.193, 5), darkHairMat, 0.018, 0.389, -0.026);
    cowlick.rotation.set(-0.55, 0, -0.58);
    relief(head, [[0.058, 0.247], [0.073, 0.241], [0.059, 0.208], [0.068, 0.202], [0.049, 0.176],
      [0.045, 0.196], [0.052, 0.21], [0.045, 0.216]], 0.007, scarMat, 0.203);

    var carrySlot = new THREE.Object3D();
    carrySlot.name = 'StarkCarrySlot';
    body.add(carrySlot);

    function buildLimb(parent, x, y, z, upperLength, lowerLength) {
      var upper = new THREE.Group();
      var lower = new THREE.Group();
      var end = new THREE.Group();
      upper.position.set(x, y, z);
      parent.add(upper, lower, end);
      return { upper: upper, lower: lower, end: end, upperLength: upperLength, lowerLength: lowerLength };
    }

    function buildArm(side) {
      var arm = buildLimb(body, side * 0.306, 1.407, 0.008, 0.312, 0.327);
      mesh(arm.upper, new THREE.SphereGeometry(0.109, 8, 6), sleeveMat, 0, -0.009, 0);
      mesh(arm.upper, new THREE.CylinderGeometry(0.109, 0.083, 0.326, 8), sleeveMat, 0, -0.153, 0);
      mesh(arm.lower, new THREE.SphereGeometry(0.083, 8, 6), sleeveMat, 0, 0, 0);
      mesh(arm.lower, new THREE.CylinderGeometry(0.084, 0.068, 0.264, 8), sleeveMat, 0, -0.128, 0);
      mesh(arm.lower, new THREE.CylinderGeometry(0.081, 0.074, 0.064, 8), cuffMat, 0, -0.252, 0);
      arm.end.name = side < 0 ? 'LeftHand' : 'RightHand';
      mesh(arm.end, new THREE.BoxGeometry(0.113, 0.12, 0.083), skinMat, 0, 0, 0);
      var thumb = mesh(arm.end, new THREE.BoxGeometry(0.043, 0.069, 0.05), skinMat, -side * 0.052, 0.021, 0.031);
      thumb.rotation.z = side * 0.22;
      // Contacts on the two lower diagonals of the wooden X at 52 percent scale.
      arm.grip = new THREE.Vector3(side * 0.235, -0.085, 0.226);
      arm.gripRotation = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, side * Math.PI / 4, side * 0.21));
      return arm;
    }

    function buildLeg(side) {
      var leg = buildLimb(root, side * 0.141, 0.89, 0, 0.412, 0.405);
      mesh(leg.upper, new THREE.CylinderGeometry(0.125, 0.097, 0.421, 8), pantsMat, 0, -0.198, 0).scale.z = 0.9;
      mesh(leg.lower, new THREE.CylinderGeometry(0.102, 0.088, 0.203, 8), pantsMat, 0, -0.093, 0).scale.z = 0.92;
      mesh(leg.lower, new THREE.CylinderGeometry(0.095, 0.079, 0.254, 8), bootMat, 0, -0.28, 0);
      mesh(leg.lower, new THREE.CylinderGeometry(0.101, 0.096, 0.039, 8), cuffMat, 0, -0.166, 0);
      for (var lace = 0; lace < 4; lace++) {
        mesh(leg.lower, new THREE.BoxGeometry(0.059, 0.009, 0.009), linenShadowMat, 0, -0.213 - lace * 0.037, 0.088 - lace * 0.002).rotation.z = lace % 2 ? -0.39 : 0.39;
      }
      mesh(leg.end, new THREE.BoxGeometry(0.182, 0.112, 0.253), bootMat, 0, -0.026, 0.062);
      mesh(leg.end, new THREE.BoxGeometry(0.191, 0.025, 0.273), soleMat, 0, -0.0905, 0.07);
      return leg;
    }

    var arms = [buildArm(-1), buildArm(1)];
    var legs = [buildLeg(-1), buildLeg(1)];
    var down = new THREE.Vector3(0, -1, 0);
    var wrist = new THREE.Vector3();
    var grip = new THREE.Vector3();
    var ankle = new THREE.Vector3();
    var pole = new THREE.Vector3();
    var direction = new THREE.Vector3();
    var bend = new THREE.Vector3();
    var boneDirection = new THREE.Vector3();
    var carryGrip = new THREE.Quaternion();

    function bendLimb(limb, target, toward) {
      var start = limb.upper.position;
      direction.subVectors(target, start);
      var distance = direction.length();
      direction.multiplyScalar(1 / distance);
      var upper = limb.upperLength;
      var lower = limb.lowerLength;
      var reach = Math.min(distance, upper + lower - 0.0001);
      var along = (upper * upper - lower * lower + reach * reach) / (2 * reach);
      var out = Math.sqrt(Math.max(0, upper * upper - along * along));
      bend.copy(toward).addScaledVector(direction, -toward.dot(direction)).normalize();

      limb.end.position.copy(start).addScaledVector(direction, reach);
      limb.lower.position.copy(start).addScaledVector(direction, along).addScaledVector(bend, out);
      limb.upper.quaternion.setFromUnitVectors(down, boneDirection.subVectors(limb.lower.position, start).normalize());
      limb.lower.quaternion.setFromUnitVectors(down, boneDirection.subVectors(limb.end.position, limb.lower.position).normalize());
    }

    function updatePose(time, walkPhase, moveAmount, grounded, carryBlend) {
      var movement = THREE.MathUtils.clamp(moveAmount, 0, 1);
      var carry = THREE.MathUtils.clamp(carryBlend, 0, 1);
      var step = grounded ? movement : 0;
      var air = grounded ? 0 : 1;
      var swing = Math.sin(walkPhase);
      var bounce = Math.abs(Math.cos(walkPhase)) * step * 0.034;
      var breath = Math.sin(time * 2.65) * 0.013;

      body.position.y = bounce + breath;
      body.rotation.set(movement * 0.061 + air * 0.078 + carry * 0.027, swing * step * 0.078 * (1 - carry), swing * step * 0.029);
      head.rotation.set(-movement * 0.046 - air * 0.056, Math.sin(time * 1.46) * 0.044, -swing * step * 0.035);
      var blink = time % 3.6 > 3.48 ? 0.12 : 1;
      eyes[0].scale.y = blink;
      eyes[1].scale.y = blink;

      carrySlot.position.set(0, 1.285, 0.413);
      carrySlot.rotation.set(0.98 + swing * step * 0.024, 0, swing * step * 0.033);
      for (var i = 0; i < arms.length; i++) {
        var side = i * 2 - 1;
        var arm = arms[i];
        var armSwing = side * swing * step * 0.49 - air * 0.36 + breath * 2;
        wrist.copy(arm.upper.position);
        wrist.x += side * (0.054 + air * 0.046);
        wrist.y -= Math.cos(armSwing) * 0.627;
        wrist.z -= Math.sin(armSwing) * 0.627;
        grip.copy(arm.grip).applyQuaternion(carrySlot.quaternion).add(carrySlot.position);
        wrist.lerp(grip, carry);
        pole.set(side * 0.52, -carry, -0.33);
        bendLimb(arm, wrist, pole);
        carryGrip.copy(carrySlot.quaternion).multiply(arm.gripRotation);
        arm.end.quaternion.copy(arm.lower.quaternion).slerp(carryGrip, carry);

        var leg = legs[i];
        var lift = Math.max(0, side * Math.cos(walkPhase)) * step;
        leg.upper.position.y = 0.89 + bounce;
        ankle.set(side * 0.146, 0.103 + lift * 0.14 + air * (i === 0 ? 0.17 : 0.1), side * swing * step * 0.225 - air * (i === 0 ? -0.08 : 0.17));
        pole.set(side * 0.12, 0, 1);
        bendLimb(leg, ankle, pole);
        leg.end.rotation.set(-lift * 0.26 + air * 0.21, side * 0.066, 0);
      }
    }

    updatePose(0, 0, 0, true, 0);
    return { root: root, carrySlot: carrySlot, updatePose: updatePose };
  }

  HW06.Stark = { createAvatar: createAvatar };
})();
