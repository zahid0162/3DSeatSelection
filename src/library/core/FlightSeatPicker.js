import * as THREE from 'three';
import { AircraftConfigManager } from '../aircraft/AircraftConfigManager.js';
import { CabinBuilder } from '../cabin/CabinBuilder.js';
import { CameraController } from '../camera/CameraController.js';
import { SkyEnvironmentBuilder } from '../environment/SkyEnvironmentBuilder.js';
import { EventEmitter } from '../events/EventEmitter.js';
import { AIRCRAFT_PRESETS, listAircraftPresets } from '../presets/aircraftPresets.js';
import { SeatBuilder } from '../seats/SeatBuilder.js';
import { SeatStateManager } from '../seats/SeatStateManager.js';
import { PickerUI } from '../ui/PickerUI.js';
import { deepMerge, prefersReducedMotion, resolveContainer } from '../utils/merge.js';
import { detectSoftwareWebGL, getQualityProfile, isWebGLAvailable } from '../utils/webgl.js';

const DEFAULT_CONFIG = {
  container: null,
  mode: 'embedded', // 'embedded' | 'modal'
  useShadowDom: false,
  flight: {
    number: 'AV101',
    airline: 'AeroVista',
    airlineLogo: '',
    departure: 'JFK',
    arrival: 'LHR',
    departureAirport: 'John F. Kennedy Intl',
    arrivalAirport: 'London Heathrow',
    departureCity: 'New York',
    arrivalCity: 'London',
    date: '15 Dec 2026',
    departureTime: '19:40',
    arrivalTime: '07:35',
    duration: '6h 55m',
    aircraft: '',
    currency: 'USD',
  },
  aircraft: {
    preset: 'boeing-787',
    customConfiguration: null,
  },
  passengers: {
    count: 1,
    maxSeatsPerPassenger: 1,
  },
  cabinClasses: null,
  seats: [],
  appearance: {
    theme: 'dark',
    background: 'sky', // 'sky' | 'sunset' | 'night' | 'studio'
    quality: 'high', // 'low' | 'medium' | 'high'
    accentColor: '#0ea5e9',
    seatColors: {},
    enableAnimations: true,
    locale: 'en-US',
  },
  features: {
    enableCameraControls: true,
    enableSeatSelection: true,
    enableMultiSelection: true,
    enableWindowView: true,
    enableCloudEnvironment: true,
    enableSeatPricing: true,
    allowSelectUnavailable: false,
  },
  callbacks: {},
};

/**
 * Interactive 3D Airplane Seat Selection Library.
 * Framework-independent (Vanilla ES6+ & Three.js).
 */
export class FlightSeatPicker {
  /**
   * @param {Object} userConfig
   */
  constructor(userConfig = {}) {
    this.events = new EventEmitter();
    this.config = deepMerge(DEFAULT_CONFIG, userConfig);
    this._bindCallbackShortcuts(this.config.callbacks);

    this.hostContainer = resolveContainer(this.config.container);
    if (!this.hostContainer) {
      const err = new Error('FlightSeatPicker: Valid container selector or HTMLElement is required.');
      this.events.emit('error', { code: 'INVALID_CONTAINER', message: err.message });
      throw err;
    }

    this._destroyed = false;
    this._isOpen = this.config.mode !== 'modal';
    this._isSoftwareGl = detectSoftwareWebGL();
    this._reducedMotion = prefersReducedMotion();
    this._hoveredSeatId = null;
    this._frameId = 0;
    this._timerId = 0;
    this._lastHoverRaycast = 0;
    this._pointerDownPos = { x: 0, y: 0 };
    this._renderBusy = false;
    this._renderDirty = false;
    this._contextLost = false;

    // Optional Shadow DOM isolation
    let uiMountTarget = this.hostContainer;
    this._shadowRoot = null;
    if (this.config.useShadowDom && this.hostContainer.attachShadow) {
      this._shadowRoot = this.hostContainer.attachShadow({ mode: 'open' });
      this._mirrorLibraryStylesToShadow(this._shadowRoot);
      uiMountTarget = document.createElement('div');
      uiMountTarget.style.width = '100%';
      uiMountTarget.style.height = '100%';
      this._shadowRoot.appendChild(uiMountTarget);
    }

    // Core Managers (Business Logic)
    this.configManager = new AircraftConfigManager(this.config);
    this.stateManager = new SeatStateManager(this.config);

    // UI Layer
    this.ui = new PickerUI(uiMountTarget, {
      onThemeChange: (theme) => this.setTheme(theme),
      onQualityChange: (quality) => this.setQuality(quality),
      onFullscreenToggle: () => this._toggleFullscreen(),
      onClose: () => this.close(),
      onCameraMode: (mode) => this.setCameraMode(mode),
      onDolly: (step) => {
        this.cameraController?.dollyCabin(step);
        this._requestRender();
      },
      onSectionJump: (secId) => this.jumpToSection(secId),
      onToggleSeat: (seatId) => this._handleSeatActivation(seatId),
      onDeselectSeat: (seatId) => this.deselectSeat(seatId),
      onWindowViewSeat: (seatId) => this.lookOutWindow(seatId),
      onReset: () => this.resetSelection(),
      onConfirm: () => this._confirmSelection(),
    });

    this.ui.setAppearance(this.config.appearance, this.config.mode === 'modal');
    this.ui.setModalOpen(this._isOpen);

    // Three.js Scene Setup
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.raycaster.layers.set(1);
    this.pointerNdc = new THREE.Vector2();

    this.skyEnv = null;
    this.cabinBuilder = null;
    this.seatBuilder = null;
    this.cameraController = null;
    this.layout = null;

    this._resizeObserver = null;

    this._init();
  }

  _bindCallbackShortcuts(callbacks = {}) {
    const map = {
      onSeatSelect: 'seat:select',
      onSeatDeselect: 'seat:deselect',
      onSelectionChange: 'selection:change',
      onSeatStatusChange: 'seat:statusChange',
      onConfirm: 'confirm',
      onCancel: 'cancel',
      onError: 'error',
      onReady: 'ready',
    };
    for (const [cbKey, eventName] of Object.entries(map)) {
      if (typeof callbacks[cbKey] === 'function') {
        this.events.on(eventName, callbacks[cbKey]);
      }
    }
  }

  _mirrorLibraryStylesToShadow(shadowRoot) {
    const styleEl = document.createElement('style');
    let cssText = '';
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          if (rule.cssText && rule.cssText.includes('.fsp-')) {
            cssText += rule.cssText + '\n';
          }
        }
      } catch {
        // Cross-origin stylesheet; ignore safely
      }
    }
    styleEl.textContent = cssText;
    shadowRoot.appendChild(styleEl);
  }

  _init() {
    if (!isWebGLAvailable()) {
      const msg = 'WebGL is disabled or unsupported in this browser.';
      this.ui.showError('3D Cabin Unavailable', msg);
      this.events.emit('error', { code: 'WEBGL_UNAVAILABLE', message: msg });
      return;
    }

    try {
      this._initThree();
      this._rebuildScene(true);
      this._bindCanvasEvents();
      this._observeResize();

      this.ui.setLoading(false);
      this.events.emit('ready', { layout: this.layout });

      if (this._isOpen) {
        this._startLoop();
      }
    } catch (err) {
      this.ui.showError('3D Initialization Failed', err?.message || 'Unexpected WebGL error.');
      this.events.emit('error', {
        code: 'INIT_FAILED',
        message: err?.message || 'Failed to initialize 3D scene',
        cause: err,
      });
    }
  }

  _initThree() {
    const mount = this.ui.canvasMount;
    const width = Math.max(1, mount.clientWidth || this.hostContainer.clientWidth || 800);
    const height = Math.max(1, mount.clientHeight || this.hostContainer.clientHeight || 560);
    const quality = getQualityProfile(this.config.appearance.quality, this._isSoftwareGl);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 450);

    this.renderer = new THREE.WebGLRenderer({
      antialias: quality.antialias,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(quality.pixelRatio);
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = quality.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.innerHTML = '';
    mount.appendChild(this.renderer.domElement);

    this.skyEnv = new SkyEnvironmentBuilder(this.scene, this.renderer);
    this.cabinBuilder = new CabinBuilder(this.scene, quality.maxAnisotropy);
    this.seatBuilder = new SeatBuilder(this.scene);
    this.cameraController = new CameraController(this.camera, this.renderer.domElement, {
      isSoftwareGl: this._isSoftwareGl,
      reducedMotion: this._reducedMotion,
      enableControls: this.config.features.enableCameraControls !== false,
    });
    this.cameraController.onUserInteract = () => this._requestRender();
  }

  _rebuildScene(snapCamera = false) {
    if (!this.scene || this._destroyed) return;
    const quality = getQualityProfile(this.config.appearance.quality, this._isSoftwareGl);

    // 1. Build layout from AircraftConfigManager
    this.layout = this.configManager.buildLayout(this.config);
    this.stateManager.configure(this.config);
    this.stateManager.loadSeats(this.layout.seats);

    // 2. Build Sky & Lighting
    this.skyEnv.build({
      background: this.config.appearance.background,
      theme: this.config.appearance.theme,
      cloudCount: quality.cloudCount,
      enableClouds: this.config.features.enableCloudEnvironment !== false,
      shadows: quality.shadows,
      shadowMapSize: quality.shadowMapSize,
    });

    // 3. Build 3D Aircraft & Cabin
    this.cabinBuilder.build(this.layout, {
      theme: this.config.appearance.theme,
      accentColor: this.config.appearance.accentColor,
    });

    // 4. Build Instanced 3D Seats
    this.seatBuilder.build(this.layout, this.stateManager);

    // 5. Camera Bounds & Initial Framing
    this.cameraController.setLayout(this.layout, snapCamera);

    // 6. Update UI Header, Legend, Summary
    this.ui.updateFlight(this.config.flight, this.layout.aircraft);
    this.ui.updateLayoutControls(this.layout, this.stateManager.statusColors);
    this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== false);

    if (!this._isSoftwareGl && this.renderer) {
      this.renderer.compile(this.scene, this.camera);
    }
    this._requestRender();
  }

  _bindCanvasEvents() {
    const canvas = this.renderer.domElement;

    this._onPointerDown = (e) => {
      this._pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    this._onPointerMove = (e) => {
      if (this._destroyed || this._contextLost) return;
      const now = performance.now();
      if (now - this._lastHoverRaycast < 40) return;
      this._lastHoverRaycast = now;

      const seat = this._raycastSeat(e.clientX, e.clientY);
      if (seat) {
        const serialized = this.stateManager.getSeat(seat.id);
        if (this._hoveredSeatId !== seat.id) {
          this._hoveredSeatId = seat.id;
          this.seatBuilder.setHoveredSeat(seat.id, this.stateManager);
          this.events.emit('seat:hover', serialized);
          this._requestRender();
        }
        this.ui.showTooltip(
          serialized,
          e.clientX,
          e.clientY,
          this.stateManager,
          this.config.features.enableSeatPricing !== false
        );
      } else if (this._hoveredSeatId !== null) {
        this._hoveredSeatId = null;
        this.seatBuilder.setHoveredSeat(null, this.stateManager);
        this.ui.hideTooltip();
        this.events.emit('seat:hover', null);
        this._requestRender();
      }
    };

    this._onPointerUp = (e) => {
      if (this._destroyed || this._contextLost) return;
      const dx = e.clientX - this._pointerDownPos.x;
      const dy = e.clientY - this._pointerDownPos.y;
      if (Math.hypot(dx, dy) > 7) {
        // User was orbiting/panning camera, not clicking a seat
        return;
      }
      const hitSeat = this._raycastSeat(e.clientX, e.clientY);
      if (hitSeat) {
        this._handleSeatClick(hitSeat.id);
      }
    };

    this._onPointerLeave = () => {
      if (this._hoveredSeatId !== null) {
        this._hoveredSeatId = null;
        this.seatBuilder.setHoveredSeat(null, this.stateManager);
        this.ui.hideTooltip();
        this._requestRender();
      }
    };

    this._onContextLost = (e) => {
      e.preventDefault();
      this._contextLost = true;
      this._stopLoop();
      this.ui.showError('WebGL Context Lost', 'Graphics driver reset. Attempting automatic recovery.');
      this.events.emit('error', { code: 'WEBGL_CONTEXT_LOST', message: 'WebGL context lost' });
    };

    this._onContextRestored = () => {
      this._contextLost = false;
      this.ui.hideError();
      this._rebuildScene(false);
      this._startLoop();
    };

    canvas.addEventListener('pointerdown', this._onPointerDown);
    canvas.addEventListener('pointermove', this._onPointerMove);
    canvas.addEventListener('pointerup', this._onPointerUp);
    canvas.addEventListener('pointerleave', this._onPointerLeave);
    canvas.addEventListener('webglcontextlost', this._onContextLost);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored);
  }

  _raycastSeat(clientX, clientY) {
    if (!this.seatBuilder || this.seatBuilder.raycastTargets.length === 0) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.seatBuilder.raycastTargets, false);
    if (hits.length === 0) return null;
    return this.seatBuilder.resolveHit(hits[0]);
  }

  _handleSeatClick(seatId) {
    const rawSeat = this.stateManager.getRawSeat(seatId);
    const serialized = this.stateManager.getSeat(seatId);
    if (!rawSeat || !serialized) return;

    // Smoothly focus camera on clicked seat for inspection
    this.cameraController.focusSeat(rawSeat, false);
    this.cabinBuilder.setViewMode('seat');
    this.ui.setActiveCameraMode('overview');
    this.ui.showInspector(
      serialized,
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );

    if (this.config.features.enableSeatSelection !== false) {
      this._handleSeatActivation(seatId);
    }
    this._requestRender();
  }

  _handleSeatActivation(seatId) {
    const res = this.stateManager.toggle(seatId);
    if (!res.ok) {
      if (res.reason) {
        this.ui.showToast(res.reason, 'error');
      }
      return;
    }

    if (res.replacedSeat) {
      this.seatBuilder.updateSeatVisual(res.replacedSeat.id, this.stateManager);
      this.events.emit('seat:deselect', res.replacedSeat);
    }

    this.seatBuilder.updateSeatVisual(seatId, this.stateManager);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );

    if (res.action === 'select') {
      this.events.emit('seat:select', res.seat);
    } else {
      this.events.emit('seat:deselect', res.seat);
    }
    this.events.emit('selection:change', this.stateManager.getSelectedSeats());
    this._requestRender();
  }

  _observeResize() {
    this._onResize = () => {
      if (!this.renderer || !this.camera || this._destroyed) return;
      const mount = this.ui.canvasMount;
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
      this._requestRender();
    };

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this._onResize());
      this._resizeObserver.observe(this.ui.canvasMount);
    }
    window.addEventListener('resize', this._onResize);
  }

  _toggleFullscreen() {
    const el = this.ui.root;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  _confirmSelection() {
    const selectedSeats = this.stateManager.getSelectedSeats();
    const payload = {
      flight: { ...this.config.flight },
      aircraft: { ...this.layout.aircraft },
      selectedSeats,
      totalPrice: this.stateManager.getTotalPrice(),
      currency: this.stateManager.currency,
      timestamp: new Date().toISOString(),
    };
    this.events.emit('confirm', payload);
    this.ui.showToast(
      `Confirmed ${selectedSeats.length} seat${selectedSeats.length === 1 ? '' : 's'}: ${selectedSeats.map((s) => s.id).join(', ')}`
    );
  }

  // ==================== RENDERING & SOFTWARE WEBGL PACING ====================

  _shouldContinuouslyAnimate() {
    const animEnabled = this.config.appearance.enableAnimations !== false && !this._reducedMotion;
    const cloudsActive = this.config.features.enableCloudEnvironment !== false;
    return animEnabled && cloudsActive && this.config.appearance.background !== 'studio';
  }

  _startLoop() {
    this._stopLoop();
    if (this._destroyed || !this._isOpen || this._contextLost || !this.renderer) return;

    this.clock.getDelta();
    if (this._shouldContinuouslyAnimate()) {
      const tick = () => {
        if (this._destroyed || !this._isOpen || this._contextLost) return;
        const delta = this.clock.getDelta();
        this.skyEnv?.update(delta);
        this.cabinBuilder?.update(delta);
        this.cameraController?.update(delta);
        this.renderer.render(this.scene, this.camera);

        if (this._isSoftwareGl) {
          this._afterDraw(tick);
        } else {
          this._frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    } else {
      this._requestRender();
    }
  }

  _stopLoop() {
    if (this._frameId) {
      cancelAnimationFrame(this._frameId);
      this._frameId = 0;
    }
    if (this._timerId) {
      clearTimeout(this._timerId);
      this._timerId = 0;
    }
  }

  _requestRender() {
    if (this._destroyed || !this._isOpen || this._contextLost || !this.renderer) return;
    if (this._shouldContinuouslyAnimate() && (this._frameId || this._timerId)) return;

    if (this._renderBusy) {
      this._renderDirty = true;
      return;
    }
    this._renderBusy = true;

    this._frameId = requestAnimationFrame(() => {
      this._renderDirty = false;
      const delta = this.clock.getDelta();
      const cabinMoving = this.cabinBuilder?.update(delta);
      const camMoving = this.cameraController?.update(delta);
      this.renderer.render(this.scene, this.camera);

      const done = () => {
        this._renderBusy = false;
        if (this._renderDirty || cabinMoving || camMoving) {
          this._requestRender();
        }
      };

      if (this._isSoftwareGl) {
        this._afterDraw(done);
      } else {
        done();
      }
    });
  }

  _afterDraw(cb) {
    try {
      const gl = this.renderer.getContext();
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (this._destroyed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            this._timerId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            this._timerId = window.setTimeout(cb, 80);
          }
        };
        this._timerId = window.setTimeout(poll, 5);
        return;
      }
    } catch {
      // Fallback if WebGL1 context without fenceSync
    }
    this._timerId = window.setTimeout(cb, 80);
  }

  // ==================== PUBLIC DEVELOPER API METHODS ====================

  /**
   * Opens the 3D seat picker (useful in modal mode or after close()).
   */
  open() {
    if (this._destroyed) return;
    this._isOpen = true;
    this.ui.setModalOpen(true);
    this._onResize?.();
    this._startLoop();
    this.events.emit('open', {});
  }

  /**
   * Closes the 3D seat picker without destroying resources.
   */
  close() {
    if (this._destroyed) return;
    this._isOpen = false;
    this._stopLoop();
    this.ui.setModalOpen(false);
    this.events.emit('close', {});
    this.events.emit('cancel', { selectedSeats: this.getSelectedSeats() });
  }

  /**
   * Replaces the seat availability/override dataset dynamically without rebuilding aircraft geometry.
   * @param {Array<Object>} seats
   */
  setSeats(seats = []) {
    this.config.seats = Array.isArray(seats) ? seats : [];
    const overrideMap = new Map();
    for (const s of this.config.seats) {
      const id = s?.id || (s?.row != null && s?.column ? `${s.row}${s.column}` : null);
      if (id) overrideMap.set(String(id).toUpperCase(), s);
    }

    for (const seat of this.layout.seats) {
      const ov = overrideMap.get(seat.id);
      if (ov) {
        if (ov.status) seat.status = String(ov.status).toLowerCase();
        if (ov.price !== undefined) seat.price = Number(ov.price);
        if (ov.metadata) seat.metadata = { ...ov.metadata };
      }
    }

    this.stateManager.loadSeats(this.layout.seats);
    this.seatBuilder.refreshColors(this.stateManager, this._hoveredSeatId);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    this._requestRender();
  }

  /**
   * Updates an individual seat's status dynamically without rebuilding the scene.
   * @param {string} seatId
   * @param {string} status
   * @param {Object} [extra={}]
   */
  updateSeatStatus(seatId, status, extra = {}) {
    const res = this.stateManager.updateStatus(seatId, status, extra);
    if (!res.ok) return false;
    this.seatBuilder.updateSeatVisual(seatId, this.stateManager);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    this.events.emit('seat:statusChange', res.seat);
    if (res.deselected) {
      this.events.emit('seat:deselect', res.seat);
      this.events.emit('selection:change', this.stateManager.getSelectedSeats());
    }
    this._requestRender();
    return true;
  }

  /**
   * Programmatically selects a seat.
   * @param {string} seatId
   * @returns {boolean}
   */
  selectSeat(seatId) {
    const res = this.stateManager.select(seatId);
    if (!res.ok) {
      if (res.reason) this.ui.showToast(res.reason, 'error');
      return false;
    }
    if (res.replacedSeat) {
      this.seatBuilder.updateSeatVisual(res.replacedSeat.id, this.stateManager);
      this.events.emit('seat:deselect', res.replacedSeat);
    }
    this.seatBuilder.updateSeatVisual(seatId, this.stateManager);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    if (!res.alreadySelected) {
      this.events.emit('seat:select', res.seat);
      this.events.emit('selection:change', this.stateManager.getSelectedSeats());
    }
    this._requestRender();
    return true;
  }

  /**
   * Programmatically deselects a seat.
   * @param {string} seatId
   * @returns {boolean}
   */
  deselectSeat(seatId) {
    const res = this.stateManager.deselect(seatId);
    if (!res.ok) return false;
    this.seatBuilder.updateSeatVisual(seatId, this.stateManager);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    this.events.emit('seat:deselect', res.seat);
    this.events.emit('selection:change', this.stateManager.getSelectedSeats());
    this._requestRender();
    return true;
  }

  /**
   * Returns all currently selected seats in structured JSON format.
   * @returns {Array<Object>}
   */
  getSelectedSeats() {
    return this.stateManager.getSelectedSeats();
  }

  /**
   * Clears all selected seats.
   */
  resetSelection() {
    const prev = this.stateManager.resetSelection();
    if (prev.length === 0) return;
    this.seatBuilder.refreshColors(this.stateManager, this._hoveredSeatId);
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    for (const s of prev) {
      this.events.emit('seat:deselect', s);
    }
    this.events.emit('selection:change', []);
    this._requestRender();
  }

  /**
   * Smoothly focuses the camera on a specific seat and opens its details card.
   * @param {string} seatId
   */
  focusSeat(seatId) {
    const raw = this.stateManager.getRawSeat(seatId);
    const serialized = this.stateManager.getSeat(seatId);
    if (!raw || !serialized) return false;
    this.cameraController.focusSeat(raw, false);
    this.cabinBuilder.setViewMode('seat');
    this.ui.setActiveCameraMode('overview');
    this.ui.showInspector(
      serialized,
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    this._requestRender();
    return true;
  }

  /**
   * Moves the camera to passenger eye level looking out the nearest airplane window.
   * @param {string} [seatId]
   */
  lookOutWindow(seatId) {
    if (this.config.features.enableWindowView === false) return false;
    const raw = seatId ? this.stateManager.getRawSeat(seatId) : null;
    this.cameraController.focusWindowView(raw, false);
    this.cabinBuilder.setViewMode('window');
    this.ui.setActiveCameraMode('window');
    this._requestRender();
    return true;
  }

  /**
   * Switches camera perspective ('overview' | 'walk' | 'exterior' | 'window').
   * @param {'overview'|'walk'|'exterior'|'window'} mode
   */
  setCameraMode(mode) {
    this.cameraController?.setMode(mode, false);
    this.cabinBuilder?.setViewMode(mode === 'exterior' ? 'exterior' : mode === 'walk' || mode === 'window' ? mode : 'overview');
    this.ui.setActiveCameraMode(mode);
    this.events.emit('camera:change', { mode });
    this._requestRender();
  }

  /**
   * Flies smoothly to a cabin section by class ID (e.g. 'business', 'economy').
   * @param {string} sectionId
   */
  jumpToSection(sectionId) {
    const sec = this.layout?.sections.find((s) => s.id === sectionId);
    if (!sec) return false;
    this.cabinBuilder.setViewMode('overview');
    this.cameraController.jumpToSection(sec, false);
    this._requestRender();
    return true;
  }

  /**
   * Updates flight metadata without recreating the 3D scene.
   * @param {Object} flightInformation
   */
  updateFlight(flightInformation = {}) {
    this.config.flight = deepMerge(this.config.flight, flightInformation);
    if (flightInformation.currency) {
      this.stateManager.currency = flightInformation.currency;
    }
    this.ui.updateFlight(this.config.flight, this.layout?.aircraft || {});
    this.ui.updateSelectionSummary(
      this.stateManager,
      this.config.features.enableSeatPricing !== false
    );
    this.events.emit('flight:update', { ...this.config.flight });
  }

  /**
   * Dynamically switches aircraft preset or custom configuration.
   * @param {Object|string} aircraftConfiguration
   */
  changeAircraft(aircraftConfiguration) {
    if (typeof aircraftConfiguration === 'string') {
      this.config.aircraft = { preset: aircraftConfiguration, customConfiguration: null };
    } else if (aircraftConfiguration) {
      this.config.aircraft = deepMerge(
        { preset: this.config.aircraft.preset, customConfiguration: null },
        aircraftConfiguration
      );
    }
    this.ui.hideInspector();
    this._rebuildScene(true);
    this.events.emit('aircraft:change', { aircraft: this.layout.aircraft });
  }

  /**
   * Applies partial or full configuration updates dynamically.
   * @param {Object} configuration
   */
  updateConfiguration(configuration = {}) {
    const needsRebuild = Boolean(
      configuration.aircraft ||
        configuration.cabinClasses ||
        configuration.appearance?.background ||
        configuration.appearance?.quality ||
        configuration.features?.enableCloudEnvironment !== undefined
    );

    this.config = deepMerge(this.config, configuration);
    if (configuration.callbacks) {
      this._bindCallbackShortcuts(configuration.callbacks);
    }

    this.ui.setAppearance(this.config.appearance, this.config.mode === 'modal');
    this.stateManager.configure(this.config);
    this.cameraController?.setEnabled(this.config.features.enableCameraControls !== false);

    if (needsRebuild) {
      this._rebuildScene(Boolean(configuration.aircraft || configuration.cabinClasses));
      this._startLoop();
    } else {
      this.ui.updateFlight(this.config.flight, this.layout?.aircraft || {});
      this.seatBuilder?.refreshColors(this.stateManager, this._hoveredSeatId);
      this.ui.updateSelectionSummary(
        this.stateManager,
        this.config.features.enableSeatPricing !== false
      );
      this._requestRender();
    }

    this.events.emit('config:update', { config: this.config });
  }

  /**
   * Updates color theme ('dark' | 'light') dynamically.
   * @param {'dark'|'light'} theme
   */
  setTheme(theme) {
    this.config.appearance.theme = theme === 'light' ? 'light' : 'dark';
    this.ui.setAppearance(this.config.appearance, this.config.mode === 'modal');
    this._rebuildScene(false);
  }

  /**
   * Updates 3D rendering quality ('low' | 'medium' | 'high').
   * @param {'low'|'medium'|'high'} quality
   */
  setQuality(quality) {
    this.config.appearance.quality = quality;
    const profile = getQualityProfile(quality, this._isSoftwareGl);
    if (this.renderer) {
      this.renderer.setPixelRatio(profile.pixelRatio);
      this.renderer.shadowMap.enabled = profile.shadows;
    }
    this._rebuildScene(false);
  }

  /**
   * Subscribes to library events.
   * @param {string} event
   * @param {Function} handler
   * @returns {() => void}
   */
  on(event, handler) {
    return this.events.on(event, handler);
  }

  /**
   * Unsubscribes from library events.
   * @param {string} event
   * @param {Function} handler
   */
  off(event, handler) {
    this.events.off(event, handler);
  }

  /**
   * Completely destroys the picker, cleans up listeners, and disposes all WebGL resources.
   */
  destroy() {
    if (this._destroyed) return;
    this._destroyed = true;
    this._stopLoop();

    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this._onResize) {
      window.removeEventListener('resize', this._onResize);
    }

    const canvas = this.renderer?.domElement;
    if (canvas) {
      canvas.removeEventListener('pointerdown', this._onPointerDown);
      canvas.removeEventListener('pointermove', this._onPointerMove);
      canvas.removeEventListener('pointerup', this._onPointerUp);
      canvas.removeEventListener('pointerleave', this._onPointerLeave);
      canvas.removeEventListener('webglcontextlost', this._onContextLost);
      canvas.removeEventListener('webglcontextrestored', this._onContextRestored);
    }

    this.cameraController?.dispose();
    this.seatBuilder?.dispose();
    this.cabinBuilder?.dispose();
    this.skyEnv?.destroy();

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }

    this.ui?.dispose();
    this.events.emit('destroy', {});
    this.events.clear();
  }
}

FlightSeatPicker.AIRCRAFT_PRESETS = AIRCRAFT_PRESETS;
FlightSeatPicker.listPresets = listAircraftPresets;

export default FlightSeatPicker;
