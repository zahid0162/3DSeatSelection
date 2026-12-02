import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createCloudTexture } from '../utils/textures.js';
import { disposeObject3D } from '../utils/dispose.js';

const _dummy = new THREE.Object3D();

/**
 * Builds and animates the atmospheric sky dome, volumetric-looking cloud sea,
 * studio/sun lighting rig, and RoomEnvironment PMREM reflections.
 */
export class SkyEnvironmentBuilder {
  /**
   * @param {THREE.Scene} scene
   * @param {THREE.WebGLRenderer} renderer
   */
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.group = new THREE.Group();
    this.group.name = 'SkyEnvironment';
    this.cloudMesh = null;
    this.cloudData = [];
    this.skyMaterial = null;
    this.sunLight = null;
    this.hemiLight = null;
    this.rimLight = null;
    this.cabinLights = [];
    this.envTexture = null;
  }

  /**
   * Initializes the sky, clouds, lighting, fog, and environment map.
   * @param {Object} options
   * @param {string} [options.background='sky'] - 'sky' | 'sunset' | 'night' | 'studio'
   * @param {string} [options.theme='dark']
   * @param {number} [options.cloudCount=64]
   * @param {boolean} [options.enableClouds=true]
   * @param {boolean} [options.shadows=true]
   * @param {number} [options.shadowMapSize=1024]
   */
  build(options = {}) {
    this.dispose();

    const bgMode = options.background || 'sky';
    const enableClouds = options.enableClouds !== false;
    const cloudCount = options.cloudCount ?? 64;
    const shadows = Boolean(options.shadows);
    const shadowMapSize = options.shadowMapSize || 1024;

    // 1. Studio PMREM RoomEnvironment so metallic fuselage & seat trim reflect realistically
    if (!this.envTexture) {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      this.envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();
    }
    this.scene.environment = this.envTexture;

    // 2. Sky Palette
    const palettes = {
      sky: {
        zenith: new THREE.Color('#134e9c'),
        horizon: new THREE.Color('#9bd2f7'),
        nadir: new THREE.Color('#4d83ba'),
        fog: new THREE.Color('#8ec7f0'),
        sun: new THREE.Color('#fff5e0'),
        sunIntensity: 2.35,
        hemiSky: '#b8e1ff',
        hemiGround: '#547394',
        hemiIntensity: 1.05,
        cloudTint: new THREE.Color('#ffffff'),
      },
      sunset: {
        zenith: new THREE.Color('#1e2959'),
        horizon: new THREE.Color('#f7a278'),
        nadir: new THREE.Color('#513f6e'),
        fog: new THREE.Color('#d8947b'),
        sun: new THREE.Color('#ffbe78'),
        sunIntensity: 2.2,
        hemiSky: '#ffc49b',
        hemiGround: '#3d345c',
        hemiIntensity: 0.95,
        cloudTint: new THREE.Color('#ffe4d6'),
      },
      night: {
        zenith: new THREE.Color('#040a18'),
        horizon: new THREE.Color('#13294b'),
        nadir: new THREE.Color('#060c1a'),
        fog: new THREE.Color('#0e1f3a'),
        sun: new THREE.Color('#b8d4ff'),
        sunIntensity: 1.25,
        hemiSky: '#4a77b5',
        hemiGround: '#0d1526',
        hemiIntensity: 0.75,
        cloudTint: new THREE.Color('#546e91'),
      },
      studio: {
        zenith: new THREE.Color('#0f172a'),
        horizon: new THREE.Color('#1e293b'),
        nadir: new THREE.Color('#090d16'),
        fog: new THREE.Color('#162032'),
        sun: new THREE.Color('#fff8eb'),
        sunIntensity: 1.9,
        hemiSky: '#cbd5e1',
        hemiGround: '#1e293b',
        hemiIntensity: 1.0,
        cloudTint: new THREE.Color('#cbd5e1'),
      },
    };
    const pal = palettes[bgMode] || palettes.sky;

    this.scene.background = pal.fog;
    this.scene.fog = new THREE.FogExp2(pal.fog.getHex(), bgMode === 'studio' ? 0.0025 : 0.0034);

    // 3. Procedural Atmospheric Sky Dome
    const skyGeo = new THREE.SphereGeometry(240, 32, 20);
    this.skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uZenith: { value: pal.zenith },
        uHorizon: { value: pal.horizon },
        uNadir: { value: pal.nadir },
        uSunDir: { value: new THREE.Vector3(0.55, 0.36, -0.74).normalize() },
        uSunColor: { value: pal.sun },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uNadir;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = dir.y;
          vec3 col = h >= 0.0
            ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.58))
            : mix(uHorizon, uNadir, pow(clamp(-h, 0.0, 1.0), 0.65));

          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 18.0) * 0.28;
          col += uSunColor * smoothstep(0.996, 0.9994, sunDot) * 0.95;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyDome = new THREE.Mesh(skyGeo, this.skyMaterial);
    skyDome.renderOrder = -10;
    this.group.add(skyDome);

    // 4. Three-point balanced lighting rig (warm key, cool hemisphere, rim)
    this.hemiLight = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiIntensity);
    this.hemiLight.position.set(0, 60, 0);
    this.group.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(pal.sun, pal.sunIntensity);
    this.sunLight.position.set(42, 34, -36);
    if (shadows) {
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
      this.sunLight.shadow.camera.near = 1;
      this.sunLight.shadow.camera.far = 140;
      const d = 38;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.bias = -0.0005;
      this.sunLight.shadow.normalBias = 0.025;
    }
    this.group.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight('#bae6fd', 0.65);
    this.rimLight.position.set(-36, 12, 38);
    this.group.add(this.rimLight);

    // Warm interior cabin bounce lights (non-shadow-casting for fast FPS)
    const cabinFillForward = new THREE.PointLight('#fff6e8', 1.2, 42, 1.4);
    cabinFillForward.position.set(0, 1.4, -10);
    const cabinFillAft = new THREE.PointLight('#fff6e8', 1.2, 42, 1.4);
    cabinFillAft.position.set(0, 1.4, 10);
    this.cabinLights.push(cabinFillForward, cabinFillAft);
    this.group.add(cabinFillForward, cabinFillAft);

    // 5. Volumetric-looking Instanced Cloud Field surrounding the aircraft
    if (enableClouds && bgMode !== 'studio') {
      this._buildClouds(cloudCount, pal.cloudTint);
    }

    this.scene.add(this.group);
  }

  /**
   * Builds a multi-altitude cloud sea & passing cumulus puffs using InstancedMesh.
   * @param {number} count
   * @param {THREE.Color} tint
   */
  _buildClouds(count, tint) {
    const cloudTex = createCloudTexture();
    // Crossed double-card puff cluster per instance? Even better: slightly flattened sphere/billboard clusters
    // Using PlaneGeometry billboarded in update() or soft crossed planes so clouds look volumetric from every camera angle!
    const geo1 = new THREE.PlaneGeometry(1, 1);
    const geo2 = new THREE.PlaneGeometry(1, 1);
    geo2.rotateY(Math.PI / 2);

    // Merge two crossed planes into one volumetric-looking puff geometry
    const pos1 = geo1.attributes.position.array;
    const pos2 = geo2.attributes.position.array;
    const norm1 = geo1.attributes.normal.array;
    const norm2 = geo2.attributes.normal.array;
    const uv1 = geo1.attributes.uv.array;
    const uv2 = geo2.attributes.uv.array;
    const idx1 = geo1.index.array;
    const idx2 = geo2.index.array;

    const mergedGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(pos1.length + pos2.length);
    positions.set(pos1, 0);
    positions.set(pos2, pos1.length);

    const normals = new Float32Array(norm1.length + norm2.length);
    normals.set(norm1, 0);
    normals.set(norm2, norm1.length);

    const uvs = new Float32Array(uv1.length + uv2.length);
    uvs.set(uv1, 0);
    uvs.set(uv2, uv1.length);

    const indices = new Uint16Array(idx1.length + idx2.length);
    indices.set(idx1, 0);
    for (let i = 0; i < idx2.length; i++) {
      indices[idx1.length + i] = idx2[i] + 4;
    }

    mergedGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    mergedGeo.setIndex(new THREE.BufferAttribute(indices, 1));
    geo1.dispose();
    geo2.dispose();

    const cloudMat = new THREE.MeshLambertMaterial({
      map: cloudTex,
      color: tint,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      side: THREE.DoubleSide,
      emissive: tint,
      emissiveIntensity: 0.25,
    });

    // Each cloud cluster gets 3 sub-puffs -> total instances = count * 3
    const totalInstances = count * 3;
    this.cloudMesh = new THREE.InstancedMesh(mergedGeo, cloudMat, totalInstances);
    this.cloudMesh.frustumCulled = false;
    this.cloudMesh.renderOrder = -2;
    this.cloudData = [];

    let idx = 0;
    for (let i = 0; i < count; i++) {
      // Lower cloud deck (y: -26 to -10) and distant horizon/side clouds (outside aircraft wing clearance)
      const isHorizon = i % 3 === 0;
      const sideSign = i % 2 === 0 ? 1 : -1;
      const baseX = isHorizon
        ? sideSign * (24 + Math.random() * 95)
        : (Math.random() - 0.5) * 190;
      const baseY = isHorizon
        ? -8 + Math.random() * 24
        : -28 + Math.random() * 14;
      const baseZ = (Math.random() - 0.5) * 210;
      const baseScale = isHorizon ? 14 + Math.random() * 18 : 18 + Math.random() * 24;
      const speed = 1.1 + Math.random() * 1.4;

      for (let sub = 0; sub < 3; sub++) {
        const ox = (sub - 1) * baseScale * 0.36;
        const oy = (sub === 1 ? 0.16 : -0.05) * baseScale;
        const oz = ((sub % 2) - 0.5) * baseScale * 0.28;
        const sx = baseScale * (sub === 1 ? 1.15 : 0.85);
        const sy = baseScale * 0.58;
        const sz = sx;

        const record = {
          index: idx,
          x: baseX + ox,
          y: baseY + oy,
          z: baseZ + oz,
          sx,
          sy,
          sz,
          rotY: Math.random() * Math.PI,
          speed,
        };
        this.cloudData.push(record);

        _dummy.position.set(record.x, record.y, record.z);
        _dummy.rotation.set(0, record.rotY, 0);
        _dummy.scale.set(record.sx, record.sy, record.sz);
        _dummy.updateMatrix();
        this.cloudMesh.setMatrixAt(idx, _dummy.matrix);
        idx++;
      }
    }

    this.cloudMesh.instanceMatrix.needsUpdate = true;
    this.cloudMesh.computeBoundingSphere();
    this.group.add(this.cloudMesh);
  }

  /**
   * Gently drifts clouds past the airplane so flying through the sky feels alive.
   * Zero allocations in the render loop.
   * @param {number} delta
   */
  update(delta) {
    if (!this.cloudMesh || this.cloudData.length === 0) return;
    const clampedDelta = Math.min(delta, 0.05);
    for (let i = 0; i < this.cloudData.length; i++) {
      const c = this.cloudData[i];
      c.z += c.speed * clampedDelta;
      if (c.z > 115) {
        c.z = -115;
      }
      _dummy.position.set(c.x, c.y, c.z);
      _dummy.rotation.set(0, c.rotY, 0);
      _dummy.scale.set(c.sx, c.sy, c.sz);
      _dummy.updateMatrix();
      this.cloudMesh.setMatrixAt(c.index, _dummy.matrix);
    }
    this.cloudMesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Cleans up all sky and cloud resources.
   */
  dispose() {
    if (this.group.parent) {
      this.group.parent.remove(this.group);
    }
    disposeObject3D(this.group);
    this.group.clear();
    this.cloudMesh = null;
    this.cloudData = [];
    this.cabinLights = [];
  }

  /**
   * Full teardown including PMREM environment texture.
   */
  destroy() {
    this.dispose();
    if (this.envTexture) {
      this.envTexture.dispose();
      this.envTexture = null;
    }
  }
}
