/**
 * WebGL capability detection & software renderer probe.
 */

/**
 * Checks whether WebGL (WebGL2 or WebGL1) is available in the current browser.
 * @returns {boolean}
 */
export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, softpipe, WARP)
 * solely for tuning rendering cost (pixel ratio, AA, shadows, frame pacing).
 * Never alters scene geometry, layout, or business logic.
 * @returns {boolean}
 */
export function detectSoftwareWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

/**
 * Quality preset configurations for Three.js rendering.
 * @param {'low'|'medium'|'high'} quality
 * @param {boolean} isSoftwareGl
 */
export function getQualityProfile(quality, isSoftwareGl) {
  if (isSoftwareGl) {
    return {
      pixelRatio: 1,
      antialias: false,
      shadows: false,
      shadowMapSize: 512,
      cloudCount: quality === 'low' ? 28 : 48,
      maxAnisotropy: 1,
      seatSegments: 8,
    };
  }

  switch (quality) {
    case 'low':
      return {
        pixelRatio: 1,
        antialias: false,
        shadows: false,
        shadowMapSize: 512,
        cloudCount: 36,
        maxAnisotropy: 2,
        seatSegments: 6,
      };
    case 'medium':
      return {
        pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
        antialias: true,
        shadows: true,
        shadowMapSize: 1024,
        cloudCount: 64,
        maxAnisotropy: 4,
        seatSegments: 10,
      };
    case 'high':
    default:
      return {
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        antialias: true,
        shadows: true,
        shadowMapSize: 2048,
        cloudCount: 96,
        maxAnisotropy: 8,
        seatSegments: 12,
      };
  }
}
