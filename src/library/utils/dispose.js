/**
 * Recursive WebGL resource disposal utilities to prevent GPU memory leaks.
 */

/**
 * Disposes a single Three.js material and all of its textures.
 * @param {import('three').Material} material
 */
export function disposeMaterial(material) {
  if (!material) return;
  const mapKeys = [
    'map',
    'normalMap',
    'roughnessMap',
    'metalnessMap',
    'aoMap',
    'emissiveMap',
    'displacementMap',
    'alphaMap',
    'envMap',
    'lightMap',
    'bumpMap',
    'specularMap',
    'clearcoatMap',
    'clearcoatNormalMap',
    'clearcoatRoughnessMap',
    'transmissionMap',
    'thicknessMap',
    'sheenColorMap',
    'sheenRoughnessMap',
  ];

  for (const key of mapKeys) {
    if (material[key] && typeof material[key].dispose === 'function') {
      material[key].dispose();
    }
  }
  if (typeof material.dispose === 'function') {
    material.dispose();
  }
}

/**
 * Recursively disposes all geometries, materials, and textures in an Object3D subtree.
 * @param {import('three').Object3D} root
 */
export function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry && typeof obj.geometry.dispose === 'function') {
      obj.geometry.dispose();
    }
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(obj.material);
      }
    }
    if (obj.dispose && typeof obj.dispose === 'function' && obj !== root) {
      // Avoid calling non-Three dispose unexpectedly; InstancedMesh.dispose exists in newer Three
      if (obj.isInstancedMesh) {
        obj.dispose();
      }
    }
  });
}
