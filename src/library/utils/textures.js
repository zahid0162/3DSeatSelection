import * as THREE from 'three';

/**
 * Generates procedural CanvasTextures with proper SRGBColorSpace and anisotropy.
 * Zero external image dependencies.
 */

/**
 * Soft radial puff texture for volumetric-looking 3D clouds.
 * @returns {THREE.CanvasTexture}
 */
export function createCloudTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);

  // Layered off-center radial gradients for organic cumulus silhouette
  const puffs = [
    { x: 128, y: 128, r: 112, a: 0.72 },
    { x: 96, y: 118, r: 78, a: 0.55 },
    { x: 162, y: 120, r: 74, a: 0.52 },
    { x: 128, y: 95, r: 70, a: 0.58 },
    { x: 112, y: 148, r: 66, a: 0.42 },
  ];

  for (const p of puffs) {
    const grad = ctx.createRadialGradient(p.x, p.y, p.r * 0.1, p.x, p.y, p.r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${p.a})`);
    grad.addColorStop(0.55, `rgba(246, 250, 255, ${p.a * 0.45})`);
    grad.addColorStop(1, 'rgba(235, 244, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Woven airline cabin carpet texture with subtle longitudinal weave.
 * @param {string} [baseHex='#1e293b']
 * @param {string} [accentHex='#334155']
 * @param {number} [anisotropy=4]
 * @returns {THREE.CanvasTexture}
 */
export function createCarpetTexture(baseHex = '#1e293b', accentHex = '#293548', anisotropy = 4) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle woven ribs
  ctx.fillStyle = accentHex;
  for (let y = 0; y < size; y += 8) {
    ctx.fillRect(0, y, size, 2);
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let x = 0; x < size; x += 6) {
    ctx.fillRect(x, 0, 1, size);
  }

  // Fine textile fleck
  for (let i = 0; i < 600; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 24);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp illuminated EXIT sign CanvasTexture.
 * @param {number} [anisotropy=4]
 * @returns {THREE.CanvasTexture}
 */
export function createExitSignTexture(anisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#064e3b';
  ctx.fillRect(0, 0, 256, 96);

  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 248, 88);

  ctx.fillStyle = '#ecfdf5';
  ctx.font = 'bold 46px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT', 128, 50);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a cabin bulkhead signage plaque texture (e.g., "BUSINESS CLASS").
 * @param {string} title
 * @param {string} [accentColor='#38bdf8']
 * @param {number} [anisotropy=4]
 * @returns {THREE.CanvasTexture}
 */
export function createBulkheadSignTexture(title, accentColor = '#38bdf8', anisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = accentColor;
  ctx.fillRect(28, 34, 6, 60);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 34px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(title || '').toUpperCase().slice(0, 24), 52, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a clean row number marker texture for the cabin floor/overhead trim.
 * @param {number|string} rowNumber
 * @param {number} [anisotropy=4]
 * @returns {THREE.CanvasTexture}
 */
export function createRowBadgeTexture(rowNumber, anisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 116, 116);

  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 58px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(rowNumber), 64, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}
