import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { disposeObject3D } from '../utils/dispose.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

/**
 * Builds composite multi-part 3D airplane seats grouped by seatType
 * ('suite', 'lie-flat', 'recliner', 'standard') using InstancedMesh
 * for high-FPS rendering across large widebody configurations (400+ seats),
 * plus dedicated raycasting proxy meshes and hover/selection beacons.
 */
export class SeatBuilder {
  /**
   * @param {THREE.Scene} scene
   */
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'SeatsGroup';

    /** @type {Map<string, { type: string, mesh: THREE.InstancedMesh, index: number, seat: Object }>} */
    this.seatIndexMap = new Map();
    /** @type {Array<THREE.InstancedMesh>} */
    this.raycastTargets = [];
    /** @type {Map<THREE.InstancedMesh, Array<Object>>} */
    this.proxyToSeats = new Map();

    this.hoverRing = null;
    this.selectedBeaconGroup = new THREE.Group();
    this.selectedRings = [];
    this.ringGeo = null;
    this.ringMat = null;
    this.beaconMat = null;
    this.floorY = 0;
  }

  /**
   * Generates all 3D seat instances from layout.seats and SeatStateManager.
   * @param {Object} layout
   * @param {import('./SeatStateManager.js').SeatStateManager} stateManager
   */
  build(layout, stateManager) {
    this.dispose();

    this.group = new THREE.Group();
    this.group.name = 'SeatsGroup';
    this.selectedBeaconGroup = new THREE.Group();
    this.seatIndexMap.clear();
    this.raycastTargets = [];
    this.proxyToSeats.clear();

    this.floorY = layout.dimensions.floorY;

    // Group seats by seatType so First/Business/Premium/Economy each get distinct multi-part geometry
    /** @type {Map<string, Array<Object>>} */
    const byType = new Map();
    for (const seat of layout.seats) {
      const type = seat.seatType || 'standard';
      if (!byType.has(type)) byType.set(type, []);
      byType.get(type).push(seat);
    }

    const frameMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.38,
      metalness: 0.62,
    });

    const cushionMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff', // Multiplied by per-instance color
      roughness: 0.65,
      metalness: 0.04,
      sheen: 0.35,
      sheenRoughness: 0.6,
    });

    const detailMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      roughness: 0.32,
      metalness: 0.52,
    });

    const proxyMat = new THREE.MeshBasicMaterial({
      visible: false,
    });

    for (const [seatType, list] of byType.entries()) {
      const { frameGeo, cushionGeo, detailGeo, proxyGeo } = this._createSeatGeometries(seatType);
      const count = list.length;

      const frameMesh = new THREE.InstancedMesh(frameGeo, frameMat, count);
      frameMesh.castShadow = true;
      frameMesh.receiveShadow = true;

      const cushionMesh = new THREE.InstancedMesh(cushionGeo, cushionMat, count);
      cushionMesh.castShadow = true;
      cushionMesh.receiveShadow = true;
      cushionMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);

      const detailMesh = new THREE.InstancedMesh(detailGeo, detailMat, count);

      const proxyMesh = new THREE.InstancedMesh(proxyGeo, proxyMat, count);
      proxyMesh.layers.set(1); // Dedicated raycasting layer
      proxyMesh.userData.seatType = seatType;

      list.forEach((seat, idx) => {
        // Normalize seat dimensions relative to unit 1m template
        const sx = seat.widthM / 0.45;
        const sy = seat.heightM / 0.92;
        const sz = seat.depthM / 0.52;

        _dummy.position.set(seat.x, this.floorY, seat.z);
        _dummy.rotation.set(0, THREE.MathUtils.degToRad(seat.orientation || 0), 0);
        _dummy.scale.set(sx, sy, sz);
        _dummy.updateMatrix();

        frameMesh.setMatrixAt(idx, _dummy.matrix);
        cushionMesh.setMatrixAt(idx, _dummy.matrix);
        detailMesh.setMatrixAt(idx, _dummy.matrix);
        proxyMesh.setMatrixAt(idx, _dummy.matrix);

        const hex = stateManager.getSeatColor(seat.id);
        _color.set(hex);
        cushionMesh.setColorAt(idx, _color);

        this.seatIndexMap.set(seat.id, {
          type: seatType,
          cushionMesh,
          frameMesh,
          detailMesh,
          index: idx,
          seat,
          scale: { sx, sy, sz },
        });
      });

      frameMesh.instanceMatrix.needsUpdate = true;
      cushionMesh.instanceMatrix.needsUpdate = true;
      cushionMesh.instanceColor.needsUpdate = true;
      detailMesh.instanceMatrix.needsUpdate = true;
      proxyMesh.instanceMatrix.needsUpdate = true;

      frameMesh.computeBoundingSphere();
      cushionMesh.computeBoundingSphere();
      detailMesh.computeBoundingSphere();
      proxyMesh.computeBoundingSphere();

      this.group.add(frameMesh, cushionMesh, detailMesh, proxyMesh);
      this.raycastTargets.push(proxyMesh);
      this.proxyToSeats.set(proxyMesh, list);
    }

    // Hover ring highlight (subtle luminous ring around seat base)
    this.ringGeo = new THREE.RingGeometry(0.28, 0.34, 28);
    this.ringGeo.rotateX(-Math.PI / 2);
    this.ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.hoverRing = new THREE.Mesh(this.ringGeo, this.ringMat);
    this.hoverRing.visible = false;
    this.group.add(this.hoverRing);

    this.beaconMat = new THREE.MeshBasicMaterial({
      color: '#60a5fa',
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.group.add(this.selectedBeaconGroup);

    this.scene.add(this.group);
    this.refreshSelectionMarkers(stateManager);
  }

  /**
   * Creates composite multi-part geometries (6–9 parts merged by material group)
   * pivoted cleanly at bottom-center (y = 0) facing forward (-Z).
   * @param {'suite'|'lie-flat'|'recliner'|'standard'} seatType
   */
  _createSeatGeometries(seatType) {
    const isSuite = seatType === 'suite';
    const isLieFlat = seatType === 'lie-flat';
    const isRecliner = seatType === 'recliner';

    const frameParts = [];
    const cushionParts = [];
    const detailParts = [];

    // 1. Frame Parts: Pedestal legs, seat pan chassis, privacy shell (for First/Business)
    const legL = new THREE.BoxGeometry(0.035, 0.24, 0.32);
    legL.translate(-0.15, 0.12, 0.02);
    const legR = new THREE.BoxGeometry(0.035, 0.24, 0.32);
    legR.translate(0.15, 0.12, 0.02);
    const chassis = new THREE.BoxGeometry(0.4, 0.04, 0.42);
    chassis.translate(0, 0.24, 0.02);
    frameParts.push(legL, legR, chassis);

    if (isSuite || isLieFlat) {
      // Curved / wraparound suite privacy shell behind and to the side
      const shellBack = new THREE.BoxGeometry(0.46, 0.98, 0.045);
      shellBack.translate(0, 0.49, 0.26);
      const shellSideL = new THREE.BoxGeometry(0.04, 0.78, 0.56);
      shellSideL.translate(-0.23, 0.39, 0.0);
      frameParts.push(shellBack, shellSideL);

      if (isSuite) {
        const shellSideR = new THREE.BoxGeometry(0.04, 0.78, 0.42);
        shellSideR.translate(0.23, 0.39, 0.07);
        const ottoman = new THREE.BoxGeometry(0.32, 0.26, 0.22);
        ottoman.translate(0, 0.13, -0.34);
        frameParts.push(shellSideR, ottoman);
      }
    }

    // 2. Cushion Parts (receive per-instance status color): Seat cushion, angled backrest, headrest
    const seatPan = new THREE.BoxGeometry(0.39, 0.11, 0.43);
    seatPan.translate(0, 0.31, -0.01);
    cushionParts.push(seatPan);

    const reclineTilt = isSuite ? 0.32 : isLieFlat ? 0.28 : isRecliner ? 0.2 : 0.14;
    const backHeight = isSuite ? 0.62 : isLieFlat ? 0.58 : 0.54;
    const backrest = new THREE.BoxGeometry(0.37, backHeight, 0.09);
    backrest.rotateX(reclineTilt);
    backrest.translate(0, 0.33 + backHeight * 0.46, 0.17);
    cushionParts.push(backrest);

    // Winged headrest
    const headrest = new THREE.BoxGeometry(0.27, 0.16, 0.09);
    headrest.rotateX(reclineTilt * 0.7);
    headrest.translate(0, 0.33 + backHeight + 0.06, 0.21);
    cushionParts.push(headrest);

    if (isSuite || isLieFlat) {
      const ottomanPad = new THREE.BoxGeometry(0.32, 0.07, 0.22);
      ottomanPad.translate(0, 0.29, -0.34);
      cushionParts.push(ottomanPad);
    }

    // 3. Detail Parts: Armrests, seat belt strap + metallic buckle, seatback screen bezel
    const armL = new THREE.BoxGeometry(0.045, 0.045, 0.34);
    armL.translate(-0.2, 0.45, 0.02);
    const armR = new THREE.BoxGeometry(0.045, 0.045, 0.34);
    armR.translate(0.2, 0.45, 0.02);
    const beltStrap = new THREE.BoxGeometry(0.32, 0.025, 0.05);
    beltStrap.translate(0, 0.375, 0.04);
    const buckle = new THREE.BoxGeometry(0.06, 0.032, 0.06);
    buckle.translate(0, 0.38, 0.04);
    const ifeBezel = new THREE.BoxGeometry(0.24, 0.15, 0.018);
    ifeBezel.rotateX(reclineTilt);
    ifeBezel.translate(0, 0.68, 0.23);
    detailParts.push(armL, armR, beltStrap, buckle, ifeBezel);

    // Legrest for Premium Economy
    if (isRecliner) {
      const legrest = new THREE.BoxGeometry(0.34, 0.05, 0.22);
      legrest.rotateX(-0.65);
      legrest.translate(0, 0.24, -0.25);
      detailParts.push(legrest);
    }

    const frameGeo = mergeGeometries(frameParts);
    const cushionGeo = mergeGeometries(cushionParts);
    const detailGeo = mergeGeometries(detailParts);

    frameParts.forEach((g) => g.dispose());
    cushionParts.forEach((g) => g.dispose());
    detailParts.forEach((g) => g.dispose());

    const proxyGeo = new THREE.BoxGeometry(0.46, 0.98, 0.56);
    proxyGeo.translate(0, 0.49, 0.0);

    return { frameGeo, cushionGeo, detailGeo, proxyGeo };
  }

  /**
   * Updates per-instance seat colors dynamically without rebuilding geometry.
   * @param {import('./SeatStateManager.js').SeatStateManager} stateManager
   * @param {string|null} [hoveredSeatId=null]
   */
  refreshColors(stateManager, hoveredSeatId = null) {
    for (const [id, entry] of this.seatIndexMap.entries()) {
      const hex = stateManager.getSeatColor(id);
      _color.set(hex);
      if (hoveredSeatId === id) {
        _color.offsetHSL(0, 0.05, 0.14);
      }
      entry.cushionMesh.setColorAt(entry.index, _color);
    }
    for (const entry of this.seatIndexMap.values()) {
      entry.cushionMesh.instanceColor.needsUpdate = true;
    }
    this.refreshSelectionMarkers(stateManager);
  }

  /**
   * Updates the single seat's color and selection markers (fast partial update).
   * @param {string} seatId
   * @param {import('./SeatStateManager.js').SeatStateManager} stateManager
   */
  updateSeatVisual(seatId, stateManager) {
    const id = String(seatId).toUpperCase();
    const entry = this.seatIndexMap.get(id);
    if (!entry) return;
    _color.set(stateManager.getSeatColor(id));
    entry.cushionMesh.setColorAt(entry.index, _color);
    entry.cushionMesh.instanceColor.needsUpdate = true;
    this.refreshSelectionMarkers(stateManager);
  }

  /**
   * Places glowing ground rings around all currently selected seats.
   * @param {import('./SeatStateManager.js').SeatStateManager} stateManager
   */
  refreshSelectionMarkers(stateManager) {
    while (this.selectedBeaconGroup.children.length > 0) {
      this.selectedBeaconGroup.remove(this.selectedBeaconGroup.children[0]);
    }
    for (const id of stateManager.selectedIds) {
      const entry = this.seatIndexMap.get(id);
      if (!entry) continue;
      const ring = new THREE.Mesh(this.ringGeo, this.beaconMat);
      ring.position.set(entry.seat.x, this.floorY + 0.02, entry.seat.z);
      ring.scale.set(entry.scale.sx * 0.95, 1, entry.scale.sz * 1.05);
      this.selectedBeaconGroup.add(ring);
    }
  }

  /**
   * Moves hover ring to hovered seat, or hides it.
   * @param {string|null} seatId
   * @param {import('./SeatStateManager.js').SeatStateManager} stateManager
   */
  setHoveredSeat(seatId, stateManager) {
    if (!this.hoverRing) return;
    if (!seatId) {
      this.hoverRing.visible = false;
      this.refreshColors(stateManager, null);
      return;
    }
    const id = String(seatId).toUpperCase();
    const entry = this.seatIndexMap.get(id);
    if (!entry) {
      this.hoverRing.visible = false;
      return;
    }
    this.hoverRing.position.set(entry.seat.x, this.floorY + 0.025, entry.seat.z);
    this.hoverRing.scale.set(entry.scale.sx, 1, entry.scale.sz);
    this.hoverRing.visible = true;
    this.refreshColors(stateManager, id);
  }

  /**
   * Resolves a raycast intersection hit back to a seat record.
   * @param {THREE.Intersection} hit
   * @returns {Object|null}
   */
  resolveHit(hit) {
    if (!hit || !hit.object || hit.instanceId == null) return null;
    const list = this.proxyToSeats.get(hit.object);
    if (!list) return null;
    return list[hit.instanceId] || null;
  }

  dispose() {
    if (this.group.parent) {
      this.group.parent.remove(this.group);
    }
    disposeObject3D(this.group);
    this.group.clear();
    this.seatIndexMap.clear();
    this.raycastTargets = [];
    this.proxyToSeats.clear();
    this.hoverRing = null;
  }
}
