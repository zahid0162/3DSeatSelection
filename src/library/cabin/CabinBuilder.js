import * as THREE from 'three';
import {
  createBulkheadSignTexture,
  createCarpetTexture,
  createExitSignTexture,
  createRowBadgeTexture,
} from '../utils/textures.js';
import { disposeObject3D } from '../utils/dispose.js';

const _dummy = new THREE.Object3D();

/**
 * Builds the 3D airplane exterior (nose, wings, engines, tail) and
 * detailed interior cabin (pierced window sidewalls, overhead bins,
 * aisle carpet, bulkheads, galleys, lavatories, and exit signs).
 */
export class CabinBuilder {
  /**
   * @param {THREE.Scene} scene
   * @param {number} [maxAnisotropy=4]
   */
  constructor(scene, maxAnisotropy = 4) {
    this.scene = scene;
    this.maxAnisotropy = maxAnisotropy;
    this.root = new THREE.Group();
    this.root.name = 'AircraftRoot';

    this.exteriorCrownGroup = new THREE.Group();
    this.interiorCeilingGroup = new THREE.Group();
    this.roofMaterials = [];
    this.ceilingMaterials = [];
    this.currentViewMode = 'overview';
    this.targetRoofOpacity = 0;
    this.currentRoofOpacity = 0;
  }

  /**
   * Constructs the entire aircraft and cabin from a normalized AircraftConfigManager layout.
   * @param {Object} layout
   * @param {Object} [options={}]
   */
  build(layout, options = {}) {
    this.dispose();

    this.root = new THREE.Group();
    this.root.name = 'AircraftRoot';
    this.exteriorCrownGroup = new THREE.Group();
    this.interiorCeilingGroup = new THREE.Group();
    this.roofMaterials = [];
    this.ceilingMaterials = [];

    const { dimensions, windows, sections, aisleXPositions, bulkheads, serviceZones, exits, seats } = layout;
    const {
      cabinWidthM,
      cabinHeightM,
      cabinLengthM,
      fuselageLengthM,
      fuselageRadiusM,
      wingSpanM,
      wingSweepDeg,
      floorY,
    } = dimensions;

    const accentHex = options.accentColor || '#0284c7';
    const isDarkTheme = options.theme !== 'light';

    // Shared PBR materials (minimizes draw calls & avoids allocation bloat)
    const fuselageMat = new THREE.MeshPhysicalMaterial({
      color: '#f1f5f9',
      roughness: 0.24,
      metalness: 0.18,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    });

    const liveryAccentMat = new THREE.MeshPhysicalMaterial({
      color: accentHex,
      roughness: 0.3,
      metalness: 0.25,
      clearcoat: 0.5,
    });

    const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#0f172a',
      roughness: 0.08,
      metalness: 0.35,
      clearcoat: 1.0,
    });

    const wingMat = new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      roughness: 0.35,
      metalness: 0.45,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      roughness: 0.16,
      metalness: 0.92,
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      roughness: 0.45,
      metalness: 0.65,
    });

    const cabinWallMat = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? '#d8dee9' : '#eef2f6',
      roughness: 0.68,
      metalness: 0.05,
    });

    const cabinTrimMat = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? '#334155' : '#94a3b8',
      roughness: 0.48,
      metalness: 0.22,
    });

    const windowFrameMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      roughness: 0.42,
      metalness: 0.12,
    });

    const windowPaneMat = new THREE.MeshPhysicalMaterial({
      color: '#bae6fd',
      roughness: 0.05,
      metalness: 0.0,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const halfCabinZ = cabinLengthM / 2 + 1.0;

    // 1. EXTERIOR FUSELAGE: Lower Belly Hull + Nose Cone + Tail Cone
    this._buildNoseAndTail(
      fuselageRadiusM,
      halfCabinZ,
      fuselageLengthM,
      fuselageMat,
      liveryAccentMat,
      cockpitGlassMat,
      darkMetalMat
    );

    // Lower fuselage belly (wraps bottom 170° around cabin floor)
    const bellyLen = halfCabinZ * 2;
    const bellyGeo = new THREE.CylinderGeometry(
      fuselageRadiusM,
      fuselageRadiusM,
      bellyLen,
      36,
      1,
      true,
      Math.PI * 0.52,
      Math.PI * 0.96
    );
    bellyGeo.rotateX(Math.PI / 2);
    const bellyMesh = new THREE.Mesh(bellyGeo, fuselageMat);
    bellyMesh.position.set(0, 0, 0);
    bellyMesh.receiveShadow = true;
    this.root.add(bellyMesh);

    // Exterior upper crown shell (toggled smoothly by camera mode)
    const crownGeo = new THREE.CylinderGeometry(
      fuselageRadiusM + 0.02,
      fuselageRadiusM + 0.02,
      bellyLen,
      36,
      1,
      true,
      -Math.PI * 0.48,
      Math.PI * 0.96
    );
    crownGeo.rotateX(Math.PI / 2);
    const crownMat = fuselageMat.clone();
    crownMat.transparent = true;
    crownMat.opacity = 1;
    crownMat.side = THREE.DoubleSide;
    this.roofMaterials.push(crownMat);

    const crownMesh = new THREE.Mesh(crownGeo, crownMat);
    this.exteriorCrownGroup.add(crownMesh);

    // Livery cheatline stripes along outer flanks
    const stripeGeo = new THREE.BoxGeometry(0.05, 0.18, bellyLen);
    for (const side of [-1, 1]) {
      const stripe = new THREE.Mesh(stripeGeo, liveryAccentMat);
      stripe.position.set(side * (fuselageRadiusM - 0.03), floorY + 0.48, 0);
      this.root.add(stripe);
    }

    this.root.add(this.exteriorCrownGroup);

    // 2. SWEPT WINGS, WINGLETS & TWIN TURBOFAN ENGINES
    this._buildWingsAndEngines(
      fuselageRadiusM,
      wingSpanM,
      wingSweepDeg,
      floorY,
      wingMat,
      liveryAccentMat,
      chromeMat,
      darkMetalMat
    );

    // 3. CABIN FLOOR & CARPETED AISLES
    this._buildFloorAndAisles(
      cabinWidthM,
      halfCabinZ * 2,
      floorY,
      aisleXPositions,
      seats,
      isDarkTheme
    );

    // 4. PIERCED CABIN SIDEWALLS WITH REAL WINDOWS
    this._buildPiercedWindowWalls(
      cabinWidthM,
      cabinHeightM,
      floorY,
      halfCabinZ,
      windows,
      cabinWallMat,
      cabinTrimMat,
      windowFrameMat,
      windowPaneMat
    );

    // 5. INTERIOR OVERHEAD BINS & LED COVE CEILING
    this._buildOverheadBinsAndCeiling(
      cabinWidthM,
      cabinHeightM,
      floorY,
      halfCabinZ,
      aisleXPositions,
      cabinWallMat,
      cabinTrimMat
    );
    this.root.add(this.interiorCeilingGroup);

    // 6. CLASS BULKHEADS, GALLEYS, LAVATORIES & EXIT SIGNS
    this._buildInteriorZones(
      cabinWidthM,
      cabinHeightM,
      floorY,
      aisleXPositions,
      sections,
      bulkheads,
      serviceZones,
      exits,
      cabinWallMat,
      cabinTrimMat,
      darkMetalMat
    );

    this.scene.add(this.root);
    this.setViewMode(this.currentViewMode, true);
  }

  _buildNoseAndTail(
    radius,
    halfCabinZ,
    fuselageLengthM,
    fuselageMat,
    accentMat,
    cockpitGlassMat,
    darkMetalMat
  ) {
    const noseLen = Math.max(4.6, (fuselageLengthM - halfCabinZ * 2) * 0.46);
    const tailLen = Math.max(5.8, (fuselageLengthM - halfCabinZ * 2) * 0.54);

    // Nose cone via LatheGeometry (points in XY, rotated to -Z)
    const nosePoints = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = radius * Math.pow(Math.sin((t * Math.PI) / 2), 0.72);
      const y = (1 - t) * noseLen;
      nosePoints.push(new THREE.Vector2(r, y));
    }
    const noseGeo = new THREE.LatheGeometry(nosePoints, 32);
    noseGeo.rotateX(-Math.PI / 2);
    const noseMesh = new THREE.Mesh(noseGeo, fuselageMat);
    noseMesh.position.set(0, 0, -halfCabinZ);
    noseMesh.castShadow = true;
    noseMesh.receiveShadow = true;
    this.root.add(noseMesh);

    // Cockpit wrap-around windshield
    const windshieldGeo = new THREE.CylinderGeometry(
      radius * 0.72,
      radius * 0.84,
      0.7,
      18,
      1,
      false,
      -Math.PI * 0.36,
      Math.PI * 0.72
    );
    const windshield = new THREE.Mesh(windshieldGeo, cockpitGlassMat);
    windshield.rotation.x = Math.PI * 0.34;
    windshield.position.set(0, radius * 0.36, -halfCabinZ - noseLen * 0.42);
    this.root.add(windshield);

    // Tail cone via LatheGeometry
    const tailPoints = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = radius * (1 - Math.pow(t, 1.35)) * 0.98 + 0.14 * (1 - t * 0.4);
      const y = t * tailLen;
      tailPoints.push(new THREE.Vector2(Math.max(0.08, r), y));
    }
    const tailGeo = new THREE.LatheGeometry(tailPoints, 32);
    tailGeo.rotateX(Math.PI / 2);
    const tailMesh = new THREE.Mesh(tailGeo, fuselageMat);
    tailMesh.position.set(0, 0, halfCabinZ);
    tailMesh.castShadow = true;
    this.root.add(tailMesh);

    // Vertical Tail Fin (ExtrudeGeometry)
    const finH = radius * 2.15;
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(tailLen * 0.65, 0);
    finShape.lineTo(tailLen * 0.92, finH);
    finShape.lineTo(tailLen * 0.56, finH);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      bevelSegments: 2,
    });
    finGeo.translate(0, 0, -0.09);
    finGeo.rotateY(-Math.PI / 2);

    const finMesh = new THREE.Mesh(finGeo, accentMat);
    finMesh.position.set(0, radius * 0.52, halfCabinZ + tailLen * 0.25);
    finMesh.castShadow = true;
    this.root.add(finMesh);

    // Horizontal Tailplanes
    const hStabSpan = radius * 2.7;
    const hShape = new THREE.Shape();
    hShape.moveTo(0, 0);
    hShape.lineTo(hStabSpan, -1.6);
    hShape.lineTo(hStabSpan, -2.5);
    hShape.lineTo(0, -2.3);
    hShape.closePath();
    const hGeo = new THREE.ExtrudeGeometry(hShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 2,
    });
    hGeo.rotateX(Math.PI / 2);

    const hRight = new THREE.Mesh(hGeo, fuselageMat);
    hRight.position.set(radius * 0.15, radius * 0.22, halfCabinZ + tailLen * 0.72);
    const hLeft = hRight.clone();
    hLeft.scale.x = -1;
    hLeft.position.x = -radius * 0.15;
    this.root.add(hRight, hLeft);

    // APU exhaust nozzle
    const apuGeo = new THREE.CylinderGeometry(0.14, 0.2, 0.5, 16);
    apuGeo.rotateX(Math.PI / 2);
    const apu = new THREE.Mesh(apuGeo, darkMetalMat);
    apu.position.set(0, radius * 0.1, halfCabinZ + tailLen + 0.1);
    this.root.add(apu);
  }

  _buildWingsAndEngines(
    fuselageRadiusM,
    wingSpanM,
    wingSweepDeg,
    floorY,
    wingMat,
    accentMat,
    chromeMat,
    darkMetalMat
  ) {
    const halfSpan = wingSpanM * 0.44;
    const sweepRad = THREE.MathUtils.degToRad(wingSweepDeg || 28);
    const sweepZ = Math.tan(sweepRad) * halfSpan * 0.55;
    const rootChord = Math.max(4.5, fuselageRadiusM * 2.4);
    const tipChord = rootChord * 0.34;

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(halfSpan, sweepZ);
    wingShape.lineTo(halfSpan, sweepZ + tipChord);
    wingShape.lineTo(0, rootChord);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      bevelSegments: 2,
    });
    wingGeo.rotateX(Math.PI / 2);

    const wingY = floorY - 0.18;
    const wingZ = -rootChord * 0.32;

    for (const side of [-1, 1]) {
      const wingGroup = new THREE.Group();

      const wing = new THREE.Mesh(wingGeo, wingMat);
      wing.scale.x = side;
      wing.position.set(side * (fuselageRadiusM * 0.72), wingY, wingZ);
      wing.rotation.z = side * 0.055; // Slight upward dihedral
      wing.castShadow = true;
      wing.receiveShadow = true;
      wingGroup.add(wing);

      // Wingtip Sharklet / Winglet
      const wingletGeo = new THREE.BoxGeometry(0.08, 1.35, tipChord * 0.9);
      const winglet = new THREE.Mesh(wingletGeo, accentMat);
      winglet.position.set(
        side * (fuselageRadiusM * 0.72 + halfSpan),
        wingY + halfSpan * 0.055 + 0.62,
        wingZ + sweepZ + tipChord * 0.48
      );
      winglet.rotation.z = -side * 0.22;
      wingGroup.add(winglet);

      // Underwing Turbofan Engine (composite 4-part assembly)
      const engX = side * (fuselageRadiusM + halfSpan * 0.28);
      const engY = wingY - 0.65;
      const engZ = wingZ + sweepZ * 0.18 + 0.1;

      const engineGroup = new THREE.Group();
      engineGroup.position.set(engX, engY, engZ);

      const nacelleR = Math.max(0.75, fuselageRadiusM * 0.36);
      const nacelleLen = nacelleR * 3.1;

      const nacelleGeo = new THREE.CylinderGeometry(nacelleR, nacelleR * 0.88, nacelleLen, 24, 1, true);
      nacelleGeo.rotateX(Math.PI / 2);
      const nacelle = new THREE.Mesh(nacelleGeo, wingMat);
      nacelle.castShadow = true;

      const intakeGeo = new THREE.TorusGeometry(nacelleR * 0.96, nacelleR * 0.12, 12, 24);
      const intake = new THREE.Mesh(intakeGeo, chromeMat);
      intake.position.z = -nacelleLen / 2;

      const coreGeo = new THREE.CylinderGeometry(nacelleR * 0.65, nacelleR * 0.45, nacelleLen * 0.9, 18);
      coreGeo.rotateX(Math.PI / 2);
      const core = new THREE.Mesh(coreGeo, darkMetalMat);

      const spinnerGeo = new THREE.ConeGeometry(nacelleR * 0.28, nacelleR * 0.65, 16);
      spinnerGeo.rotateX(-Math.PI / 2);
      const spinner = new THREE.Mesh(spinnerGeo, darkMetalMat);
      spinner.position.z = -nacelleLen * 0.42;

      const pylonGeo = new THREE.BoxGeometry(0.24, 0.8, nacelleLen * 0.75);
      const pylon = new THREE.Mesh(pylonGeo, wingMat);
      pylon.position.set(0, nacelleR * 0.85, 0.3);

      engineGroup.add(nacelle, intake, core, spinner, pylon);
      wingGroup.add(engineGroup);

      this.root.add(wingGroup);
    }
  }

  _buildFloorAndAisles(cabinWidthM, totalLenM, floorY, aisleXPositions, seats, isDarkTheme) {
    const carpetTex = createCarpetTexture(
      isDarkTheme ? '#182235' : '#334155',
      isDarkTheme ? '#1e293b' : '#475569',
      this.maxAnisotropy
    );
    const floorMat = new THREE.MeshStandardMaterial({
      map: carpetTex,
      roughness: 0.88,
      metalness: 0.04,
    });

    const floorGeo = new THREE.BoxGeometry(cabinWidthM, 0.1, totalLenM);
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.set(0, floorY - 0.05, 0);
    floorMesh.receiveShadow = true;
    this.root.add(floorMesh);

    // Subtle recessed aisle strips & photoluminescent floor path markings
    const aisleMat = new THREE.MeshStandardMaterial({
      color: isDarkTheme ? '#0f172a' : '#1e293b',
      roughness: 0.82,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const stripMat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#0ea5e9',
      emissiveIntensity: 0.55,
      roughness: 0.3,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });

    for (const ax of aisleXPositions) {
      const runnerGeo = new THREE.PlaneGeometry(0.46, totalLenM - 0.6);
      runnerGeo.rotateX(-Math.PI / 2);
      const runner = new THREE.Mesh(runnerGeo, aisleMat);
      runner.position.set(ax, floorY + 0.004, 0);
      runner.receiveShadow = true;
      this.root.add(runner);

      for (const edge of [-0.21, 0.21]) {
        const lineGeo = new THREE.PlaneGeometry(0.018, totalLenM - 0.8);
        lineGeo.rotateX(-Math.PI / 2);
        const line = new THREE.Mesh(lineGeo, stripMat);
        line.position.set(ax + edge, floorY + 0.008, 0);
        this.root.add(line);
      }
    }

    // Row number decals along primary aisle
    const seenRows = new Set();
    const primaryAisleX = aisleXPositions[0] ?? 0;
    const badgeGeo = new THREE.PlaneGeometry(0.22, 0.22);
    badgeGeo.rotateX(-Math.PI / 2);

    for (const seat of seats) {
      if (seenRows.has(seat.row)) continue;
      seenRows.add(seat.row);

      const tex = createRowBadgeTexture(seat.row, this.maxAnisotropy);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      });
      const badge = new THREE.Mesh(badgeGeo, mat);
      badge.position.set(primaryAisleX, floorY + 0.012, seat.z);
      this.root.add(badge);
    }
  }

  /**
   * Builds left & right cabin walls with real pierced window openings so the sky,
   * wings, and clouds are genuinely visible when looking out from inside the cabin.
   */
  _buildPiercedWindowWalls(
    cabinWidthM,
    cabinHeightM,
    floorY,
    halfCabinZ,
    windows,
    wallMat,
    trimMat,
    frameMat,
    paneMat
  ) {
    const totalLen = halfCabinZ * 2;
    const wallX = cabinWidthM / 2 + 0.04;
    const sillY = floorY + windows.sillOffsetM;
    const winH = windows.heightM;
    const winW = windows.widthM;
    const spacing = windows.spacingM;
    const winTopY = sillY + winH;
    const wallTopY = floorY + cabinHeightM * 0.72;

    // Lower solid dado wall (floorY to sillY)
    const lowerH = Math.max(0.2, sillY - floorY);
    const lowerGeo = new THREE.BoxGeometry(0.1, lowerH, totalLen);

    // Upper shoulder wall (winTopY to wallTopY)
    const upperH = Math.max(0.18, wallTopY - winTopY);
    const upperGeo = new THREE.BoxGeometry(0.1, upperH, totalLen);

    for (const side of [-1, 1]) {
      const lowerWall = new THREE.Mesh(lowerGeo, wallMat);
      lowerWall.position.set(side * wallX, floorY + lowerH / 2, 0);
      lowerWall.receiveShadow = true;

      const upperWall = new THREE.Mesh(upperGeo, wallMat);
      upperWall.position.set(side * wallX, winTopY + upperH / 2, 0);

      // Decorative window sill ledge
      const ledgeGeo = new THREE.BoxGeometry(0.14, 0.04, totalLen);
      const ledge = new THREE.Mesh(ledgeGeo, trimMat);
      ledge.position.set(side * (wallX - 0.02), sillY, 0);

      this.root.add(lowerWall, upperWall, ledge);
    }

    // Window mullions + beveled frames + clear acrylic panes via InstancedMesh
    const usableLen = totalLen - 2.4;
    const numWindowsPerSide = Math.max(4, Math.floor(usableLen / spacing));
    const totalWindows = numWindowsPerSide * 2;

    const pillarW = Math.max(0.08, spacing - winW);
    const pillarGeo = new THREE.BoxGeometry(0.1, winH, pillarW);
    const pillarMesh = new THREE.InstancedMesh(pillarGeo, wallMat, totalWindows + 2);

    // Rounded-ish window frame ring (top/bottom/left/right molded bezel)
    const frameShape = new THREE.Shape();
    const fw = winW * 0.56;
    const fh = winH * 0.55;
    const r = Math.min(fw, fh) * 0.35;
    frameShape.moveTo(-fw + r, -fh);
    frameShape.lineTo(fw - r, -fh);
    frameShape.quadraticCurveTo(fw, -fh, fw, -fh + r);
    frameShape.lineTo(fw, fh - r);
    frameShape.quadraticCurveTo(fw, fh, fw - r, fh);
    frameShape.lineTo(-fw + r, fh);
    frameShape.quadraticCurveTo(-fw, fh, -fw, fh - r);
    frameShape.lineTo(-fw, -fh + r);
    frameShape.quadraticCurveTo(-fw, -fh, -fw + r, -fh);

    const hole = new THREE.Path();
    const iw = winW * 0.45;
    const ih = winH * 0.44;
    const ir = Math.min(iw, ih) * 0.35;
    hole.moveTo(-iw + ir, -ih);
    hole.lineTo(iw - ir, -ih);
    hole.quadraticCurveTo(iw, -ih, iw, -ih + ir);
    hole.lineTo(iw, ih - ir);
    hole.quadraticCurveTo(iw, ih, iw - ir, ih);
    hole.lineTo(-iw + ir, ih);
    hole.quadraticCurveTo(-iw, ih, -iw, ih - ir);
    hole.lineTo(-iw, -ih + ir);
    hole.quadraticCurveTo(-iw, -ih, -iw + ir, -ih);
    frameShape.holes.push(hole);

    const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      bevelSegments: 2,
    });
    frameGeo.translate(0, 0, -0.04);
    frameGeo.rotateY(Math.PI / 2);

    const frameMesh = new THREE.InstancedMesh(frameGeo, frameMat, totalWindows);

    const paneGeo = new THREE.PlaneGeometry(winW * 0.94, winH * 0.92);
    paneGeo.rotateY(Math.PI / 2);
    const paneMesh = new THREE.InstancedMesh(paneGeo, paneMat, totalWindows);
    paneMesh.renderOrder = 4;

    const startZ = -((numWindowsPerSide - 1) * spacing) / 2;
    const winCenterY = sillY + winH / 2;

    let idx = 0;
    let pIdx = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < numWindowsPerSide; i++) {
        const z = startZ + i * spacing;

        _dummy.position.set(side * wallX, winCenterY, z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix();
        frameMesh.setMatrixAt(idx, _dummy.matrix);
        paneMesh.setMatrixAt(idx, _dummy.matrix);

        // Mullion between this window and next
        _dummy.position.set(side * wallX, winCenterY, z + spacing / 2);
        _dummy.updateMatrix();
        pillarMesh.setMatrixAt(pIdx++, _dummy.matrix);

        idx++;
      }
    }

    frameMesh.instanceMatrix.needsUpdate = true;
    paneMesh.instanceMatrix.needsUpdate = true;
    pillarMesh.count = pIdx;
    pillarMesh.instanceMatrix.needsUpdate = true;

    frameMesh.computeBoundingSphere();
    paneMesh.computeBoundingSphere();
    pillarMesh.computeBoundingSphere();

    this.root.add(pillarMesh, frameMesh, paneMesh);
  }

  _buildOverheadBinsAndCeiling(
    cabinWidthM,
    cabinHeightM,
    floorY,
    halfCabinZ,
    aisleXPositions,
    wallMat,
    trimMat
  ) {
    const totalLen = halfCabinZ * 2 - 1.2;
    const binY = floorY + cabinHeightM * 0.78;
    const ceilingY = floorY + cabinHeightM * 0.94;

    const ceilingMat = wallMat.clone();
    ceilingMat.transparent = true;
    ceilingMat.opacity = 1;
    this.ceilingMaterials.push(ceilingMat);

    const coveMat = new THREE.MeshStandardMaterial({
      color: '#fff7ed',
      emissive: '#fef3c7',
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 1,
    });
    this.ceilingMaterials.push(coveMat);

    // Side overhead luggage bins
    const sideBinW = Math.min(0.85, cabinWidthM * 0.21);
    const sideBinGeo = new THREE.BoxGeometry(sideBinW, 0.42, totalLen);
    const ledGeo = new THREE.BoxGeometry(0.05, 0.04, totalLen - 0.4);

    for (const side of [-1, 1]) {
      const bin = new THREE.Mesh(sideBinGeo, ceilingMat);
      bin.position.set(side * (cabinWidthM / 2 - sideBinW / 2 - 0.05), binY, 0);
      this.interiorCeilingGroup.add(bin);

      const cove = new THREE.Mesh(ledGeo, coveMat);
      cove.position.set(side * (cabinWidthM / 2 - sideBinW - 0.06), binY + 0.16, 0);
      this.interiorCeilingGroup.add(cove);
    }

    // Center overhead bins on twin-aisle widebodies
    if (aisleXPositions.length > 1) {
      const centerSpan = Math.abs(aisleXPositions[1] - aisleXPositions[0]) - 0.56;
      if (centerSpan > 0.4) {
        const centerBinGeo = new THREE.BoxGeometry(centerSpan, 0.4, totalLen);
        const centerBin = new THREE.Mesh(centerBinGeo, ceilingMat);
        centerBin.position.set(0, binY + 0.06, 0);
        this.interiorCeilingGroup.add(centerBin);
      }
    }

    // Center arched cabin ceiling panel
    const centerCeilGeo = new THREE.BoxGeometry(cabinWidthM * 0.62, 0.08, totalLen);
    const centerCeil = new THREE.Mesh(centerCeilGeo, ceilingMat);
    centerCeil.position.set(0, ceilingY, 0);
    this.interiorCeilingGroup.add(centerCeil);

    // Ribbed dividers along overhead bins
    const ribMat = trimMat.clone();
    ribMat.transparent = true;
    ribMat.opacity = 1;
    this.ceilingMaterials.push(ribMat);
  }

  _buildInteriorZones(
    cabinWidthM,
    cabinHeightM,
    floorY,
    aisleXPositions,
    sections,
    bulkheads,
    serviceZones,
    exits,
    wallMat,
    trimMat,
    darkMetalMat
  ) {
    const wallHeight = cabinHeightM * 0.72;

    // Class Bulkhead Partitions (with open aisle gaps)
    for (const bh of bulkheads) {
      const sec = sections.find((s) => s.id === bh.sectionId);
      const segments = this._computeAisleSplitSpans(cabinWidthM, aisleXPositions, 0.64);
      const signTex = createBulkheadSignTexture(
        bh.sectionName,
        sec?.color || '#38bdf8',
        this.maxAnisotropy
      );
      const signMat = new THREE.MeshBasicMaterial({ map: signTex });

      segments.forEach((span, idx) => {
        const partGeo = new THREE.BoxGeometry(span.width, wallHeight, 0.08);
        const part = new THREE.Mesh(partGeo, wallMat);
        part.position.set(span.centerX, floorY + wallHeight / 2, bh.z);
        part.castShadow = true;
        part.receiveShadow = true;
        this.root.add(part);

        if (idx === 0 && span.width > 0.65) {
          const plaqueGeo = new THREE.PlaneGeometry(Math.min(0.95, span.width * 0.78), 0.24);
          const plaque = new THREE.Mesh(plaqueGeo, signMat);
          plaque.position.set(span.centerX, floorY + wallHeight * 0.72, bh.z + 0.045);
          this.root.add(plaque);
        }
      });
    }

    // Galleys & Lavatory modules at front/mid/aft
    const counterMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      roughness: 0.35,
      metalness: 0.4,
    });

    for (const zone of serviceZones) {
      const depth = Math.min(1.15, (zone.zEnd - zone.zStart) * 0.78);
      const spans = this._computeAisleSplitSpans(cabinWidthM, aisleXPositions, 0.68);
      for (const span of spans) {
        if (span.width < 0.35) continue;
        const unitGeo = new THREE.BoxGeometry(span.width * 0.9, wallHeight * 0.92, depth);
        const unit = new THREE.Mesh(unitGeo, trimMat);
        unit.position.set(span.centerX, floorY + (wallHeight * 0.92) / 2, zone.zCenter);
        unit.castShadow = true;
        this.root.add(unit);

        const counterGeo = new THREE.BoxGeometry(span.width * 0.92, 0.06, depth + 0.04);
        const counter = new THREE.Mesh(counterGeo, counterMat);
        counter.position.set(span.centerX, floorY + 0.92, zone.zCenter);
        this.root.add(counter);
      }
    }

    // Emergency Exit Doors & Illuminated EXIT Signs
    const exitTex = createExitSignTexture(this.maxAnisotropy);
    const exitSignMat = new THREE.MeshBasicMaterial({ map: exitTex });
    const doorGeo = new THREE.BoxGeometry(0.11, wallHeight * 0.88, 0.74);
    const signGeo = new THREE.BoxGeometry(0.06, 0.14, 0.36);

    for (const ex of exits) {
      const sides = ex.side === 'left' ? [-1] : ex.side === 'right' ? [1] : [-1, 1];
      for (const side of sides) {
        const door = new THREE.Mesh(doorGeo, darkMetalMat);
        door.position.set(side * (cabinWidthM / 2 + 0.06), floorY + (wallHeight * 0.88) / 2, ex.z);
        this.root.add(door);

        const sign = new THREE.Mesh(signGeo, exitSignMat);
        sign.position.set(side * (cabinWidthM / 2 - 0.04), floorY + wallHeight * 0.9, ex.z);
        this.root.add(sign);
      }
    }
  }

  _computeAisleSplitSpans(cabinWidthM, aisleXPositions, aisleGap = 0.62) {
    const sorted = [...aisleXPositions].sort((a, b) => a - b);
    const spans = [];
    let cursor = -cabinWidthM / 2;

    for (const ax of sorted) {
      const end = ax - aisleGap / 2;
      if (end > cursor + 0.15) {
        spans.push({ centerX: (cursor + end) / 2, width: end - cursor });
      }
      cursor = ax + aisleGap / 2;
    }
    const rightEnd = cabinWidthM / 2;
    if (rightEnd > cursor + 0.15) {
      spans.push({ centerX: (cursor + rightEnd) / 2, width: rightEnd - cursor });
    }
    return spans;
  }

  /**
   * Switches cutaway visibility smoothly depending on camera mode:
   * - 'exterior': full exterior shell + interior ceiling visible
   * - 'overview': cutaway open top for crystal-clear full-cabin inspection
   * - 'walk' | 'seat' | 'window': interior overhead bins visible, exterior crown open
   * @param {'exterior'|'overview'|'walk'|'seat'|'window'} mode
   * @param {boolean} [immediate=false]
   */
  setViewMode(mode, immediate = false) {
    this.currentViewMode = mode;
    const showExteriorCrown = mode === 'exterior';
    const showInteriorCeiling = mode === 'exterior' || mode === 'walk' || mode === 'window';

    this.targetRoofOpacity = showExteriorCrown ? 1 : 0;
    this.targetCeilingOpacity = showInteriorCeiling ? 1 : 0;

    if (immediate) {
      this.currentRoofOpacity = this.targetRoofOpacity;
      this.currentCeilingOpacity = this.targetCeilingOpacity;
      this._applyVisibility();
    }
  }

  update(delta) {
    const speed = 7.5;
    let changed = false;
    if (Math.abs(this.currentRoofOpacity - this.targetRoofOpacity) > 0.01) {
      this.currentRoofOpacity = THREE.MathUtils.damp(
        this.currentRoofOpacity,
        this.targetRoofOpacity,
        speed,
        delta
      );
      changed = true;
    }
    if (Math.abs(this.currentCeilingOpacity - this.targetCeilingOpacity) > 0.01) {
      this.currentCeilingOpacity = THREE.MathUtils.damp(
        this.currentCeilingOpacity,
        this.targetCeilingOpacity,
        speed,
        delta
      );
      changed = true;
    }
    if (changed) {
      this._applyVisibility();
    }
    return changed;
  }

  _applyVisibility() {
    this.exteriorCrownGroup.visible = this.currentRoofOpacity > 0.04;
    for (const m of this.roofMaterials) {
      m.opacity = this.currentRoofOpacity;
    }

    this.interiorCeilingGroup.visible = this.currentCeilingOpacity > 0.04;
    for (const m of this.ceilingMaterials) {
      m.opacity = this.currentCeilingOpacity;
    }
  }

  dispose() {
    if (this.root.parent) {
      this.root.parent.remove(this.root);
    }
    disposeObject3D(this.root);
    this.root.clear();
    this.roofMaterials = [];
    this.ceilingMaterials = [];
  }
}
