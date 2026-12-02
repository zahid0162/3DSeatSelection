import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

/**
 * Manages OrbitControls, smooth exponential camera transitions,
 * cabin section navigation, seat inspection angles, and passenger window views.
 */
export class CameraController {
  /**
   * @param {THREE.PerspectiveCamera} camera
   * @param {HTMLElement} domElement
   * @param {Object} [options={}]
   */
  constructor(camera, domElement, options = {}) {
    this.camera = camera;
    this.domElement = domElement;
    this.isSoftwareGl = Boolean(options.isSoftwareGl);
    this.reducedMotion = Boolean(options.reducedMotion);
    this.enableControls = options.enableControls !== false;

    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = !this.isSoftwareGl && !this.reducedMotion;
    this.controls.dampingFactor = 0.07;
    this.controls.enableRotate = this.enableControls;
    this.controls.enableZoom = this.enableControls;
    this.controls.enablePan = this.enableControls;
    this.controls.minDistance = 0.25;
    this.controls.maxDistance = 85;
    this.controls.maxPolarAngle = Math.PI * 0.62;
    this.controls.screenSpacePanning = true;

    this.transitionActive = false;
    this.desiredPos = new THREE.Vector3();
    this.desiredTarget = new THREE.Vector3();
    this.currentMode = 'overview';
    this.layout = null;

    this._onUserStart = () => {
      // Never fight manual user orbit/pan/touch input
      this.transitionActive = false;
      if (this.onUserInteract) this.onUserInteract();
    };
    this.controls.addEventListener('start', this._onUserStart);
    this.onUserInteract = null;
  }

  /**
   * Binds the current aircraft layout so presets & cabin bounds scale automatically.
   * @param {Object} layout
   * @param {boolean} [snapToOverview=true]
   */
  setLayout(layout, snapToOverview = true) {
    this.layout = layout;
    const len = layout.dimensions.fuselageLengthM;
    this.controls.maxDistance = Math.max(70, len * 1.45);
    if (snapToOverview) {
      this.setMode('overview', true);
    }
  }

  /**
   * Enables or disables user camera controls.
   * @param {boolean} enabled
   */
  setEnabled(enabled) {
    this.enableControls = Boolean(enabled);
    this.controls.enabled = this.enableControls;
    this.controls.enableRotate = this.enableControls;
    this.controls.enableZoom = this.enableControls;
    this.controls.enablePan = this.enableControls;
  }

  /**
   * Transitions smoothly to a named camera view mode.
   * @param {'overview'|'exterior'|'walk'|'window'} mode
   * @param {boolean} [immediate=false]
   * @param {Object|null} [seat=null]
   */
  setMode(mode, immediate = false, seat = null) {
    if (!this.layout) return;
    this.currentMode = mode;

    const { cabinLengthM, fuselageLengthM, floorY, wingSpanM } = this.layout.dimensions;
    const aisleX = this.layout.aisleXPositions[0] || 0;

    if (mode === 'exterior') {
      this.controls.maxPolarAngle = Math.PI * 0.72;
      _targetPos.set(
        Math.max(18, wingSpanM * 0.42),
        Math.max(10, fuselageLengthM * 0.24),
        -Math.max(20, fuselageLengthM * 0.48)
      );
      _targetLook.set(0, 0, 0);
    } else if (mode === 'walk') {
      this.controls.maxPolarAngle = Math.PI * 0.72;
      const startZ = -cabinLengthM * 0.36;
      _targetPos.set(aisleX, floorY + 1.45, startZ);
      _targetLook.set(aisleX, floorY + 1.1, startZ + 4.5);
    } else if (mode === 'window') {
      const targetSeat = seat || this._findBestWindowSeat();
      if (targetSeat) {
        this.focusWindowView(targetSeat, immediate);
        return;
      }
      _targetPos.set(0, floorY + 1.15, 0);
      _targetLook.set(8, floorY + 0.8, 0);
    } else {
      // 'overview' (cutaway cabin exploration)
      this.controls.maxPolarAngle = Math.PI * 0.54;
      const dist = Math.max(13, cabinLengthM * 0.56);
      _targetPos.set(dist * 0.48, dist * 0.62, -cabinLengthM * 0.28);
      _targetLook.set(0, floorY + 0.4, -cabinLengthM * 0.05);
    }

    this._flyTo(_targetPos, _targetLook, immediate);
  }

  /**
   * Smoothly focuses on a specific seat to inspect legroom, neighbors, aisle, and window.
   * @param {Object} seat
   * @param {boolean} [immediate=false]
   */
  focusSeat(seat, immediate = false) {
    if (!seat || !this.layout) return;
    this.currentMode = 'seat';
    const floorY = this.layout.dimensions.floorY;

    // Position camera slightly toward aisle & forward so user sees legroom, seat cushion, and nearby window
    const primaryAisle = this.layout.aisleXPositions.reduce((closest, ax) =>
      Math.abs(ax - seat.x) < Math.abs(closest - seat.x) ? ax : closest
    , this.layout.aisleXPositions[0] || 0);

    const dirToAisle = Math.sign(primaryAisle - seat.x) || (seat.x >= 0 ? -1 : 1);
    const camX = seat.x + dirToAisle * 1.15;
    const camY = floorY + 1.75;
    const camZ = seat.z - 1.55;

    _targetPos.set(camX, camY, camZ);
    _targetLook.set(seat.x, floorY + 0.55, seat.z);
    this._flyTo(_targetPos, _targetLook, immediate);
  }

  /**
   * Moves the camera to passenger eye level looking directly out the nearest airplane window
   * to view the wing, clouds, and sky outside.
   * @param {Object} seat
   * @param {boolean} [immediate=false]
   */
  focusWindowView(seat, immediate = false) {
    if (!this.layout) return;
    const targetSeat = seat || this._findBestWindowSeat();
    if (!targetSeat) return;

    this.currentMode = 'window';
    this.controls.maxPolarAngle = Math.PI * 0.72;
    const { floorY, cabinWidthM } = this.layout.dimensions;
    const { sillOffsetM, heightM } = this.layout.windows;
    const side = targetSeat.x >= 0 ? 1 : -1;
    const eyeY = floorY + sillOffsetM + heightM * 0.48;

    // Place camera just inboard of the seat looking outward through the window frame
    const camX = side * Math.min(Math.abs(targetSeat.x) - 0.12, cabinWidthM * 0.36);
    _targetPos.set(camX, eyeY, targetSeat.z + 0.08);
    _targetLook.set(side * 16, eyeY - 1.2, targetSeat.z + 1.8);
    this._flyTo(_targetPos, _targetLook, immediate);
  }

  /**
   * Smoothly flies the camera to a cabin class section.
   * @param {Object} section
   * @param {boolean} [immediate=false]
   */
  jumpToSection(section, immediate = false) {
    if (!section || !this.layout) return;
    this.currentMode = 'overview';
    const { floorY, cabinWidthM } = this.layout.dimensions;
    const spanZ = Math.max(4, section.zEnd - section.zStart);
    const dist = Math.max(7.5, Math.min(18, spanZ * 0.95));

    _targetPos.set(cabinWidthM * 0.95, floorY + dist * 0.72, section.zCenter - dist * 0.55);
    _targetLook.set(0, floorY + 0.45, section.zCenter);
    this._flyTo(_targetPos, _targetLook, immediate);
  }

  /**
   * Moves the camera forward or backward along the cabin longitudinal Z-axis.
   * @param {number} stepMeters - Negative moves toward cockpit, positive moves toward tail
   */
  dollyCabin(stepMeters = 2.5) {
    if (!this.layout) return;
    const halfLen = this.layout.dimensions.cabinLengthM * 0.55;
    const nextTargetZ = THREE.MathUtils.clamp(
      this.controls.target.z + stepMeters,
      -halfLen,
      halfLen
    );
    const dz = nextTargetZ - this.controls.target.z;
    _targetPos.copy(this.camera.position);
    _targetPos.z += dz;
    _targetLook.copy(this.controls.target);
    _targetLook.z = nextTargetZ;
    this._flyTo(_targetPos, _targetLook, false);
  }

  _findBestWindowSeat() {
    if (!this.layout) return null;
    const midZ = 0;
    const windowSeats = this.layout.seats.filter((s) => s.position === 'window');
    if (windowSeats.length === 0) return this.layout.seats[0] || null;
    return windowSeats.reduce((best, s) =>
      Math.abs(s.z - midZ) < Math.abs(best.z - midZ) ? s : best
    );
  }

  _flyTo(pos, look, immediate) {
    if (immediate || this.reducedMotion) {
      this.camera.position.copy(pos);
      this.controls.target.copy(look);
      this.controls.update();
      this.transitionActive = false;
      return;
    }
    this.desiredPos.copy(pos);
    this.desiredTarget.copy(look);
    this.transitionActive = true;
  }

  /**
   * Updates damped transitions and OrbitControls per frame.
   * @param {number} delta
   * @returns {boolean} True if camera moved this frame
   */
  update(delta) {
    const dt = Math.min(delta, 0.05);
    let moving = false;

    if (this.transitionActive) {
      const lambda = 6.5;
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, this.desiredPos.x, lambda, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, this.desiredPos.y, lambda, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, this.desiredPos.z, lambda, dt);

      this.controls.target.x = THREE.MathUtils.damp(this.controls.target.x, this.desiredTarget.x, lambda, dt);
      this.controls.target.y = THREE.MathUtils.damp(this.controls.target.y, this.desiredTarget.y, lambda, dt);
      this.controls.target.z = THREE.MathUtils.damp(this.controls.target.z, this.desiredTarget.z, lambda, dt);

      const posDist = this.camera.position.distanceToSquared(this.desiredPos);
      const tgtDist = this.controls.target.distanceToSquared(this.desiredTarget);
      if (posDist < 0.0008 && tgtDist < 0.0008) {
        this.camera.position.copy(this.desiredPos);
        this.controls.target.copy(this.desiredTarget);
        this.transitionActive = false;
      }
      moving = true;
    }

    const controlsChanged = this.controls.update();
    return moving || controlsChanged;
  }

  dispose() {
    this.controls.removeEventListener('start', this._onUserStart);
    this.controls.dispose();
  }
}
