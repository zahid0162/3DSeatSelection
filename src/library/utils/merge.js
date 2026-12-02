/**
 * General configuration, formatting, and validation helpers.
 */

export function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Deeply merges plain objects without mutating inputs.
 * Arrays are replaced rather than concatenated.
 * @param {Record<string, any>} target
 * @param {...Record<string, any>} sources
 * @returns {Record<string, any>}
 */
export function deepMerge(target, ...sources) {
  const output = isPlainObject(target) ? { ...target } : {};
  for (const source of sources) {
    if (!isPlainObject(source)) continue;
    for (const key of Object.keys(source)) {
      const srcVal = source[key];
      if (srcVal === undefined) continue;
      if (isPlainObject(srcVal) && isPlainObject(output[key])) {
        output[key] = deepMerge(output[key], srcVal);
      } else if (Array.isArray(srcVal)) {
        output[key] = srcVal.map((item) =>
          isPlainObject(item) ? deepMerge({}, item) : item
        );
      } else {
        output[key] = srcVal;
      }
    }
  }
  return output;
}

/**
 * Formats a monetary value safely using Intl.NumberFormat.
 * @param {number} amount
 * @param {string} [currency='USD']
 * @param {string} [locale='en-US']
 * @returns {string}
 */
export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  const numeric = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(numeric);
  } catch {
    return `$${numeric.toFixed(numeric % 1 === 0 ? 0 : 2)}`;
  }
}

/**
 * Resolves a DOM container from a selector string or HTMLElement.
 * @param {string|HTMLElement|null} container
 * @returns {HTMLElement|null}
 */
export function resolveContainer(container) {
  if (!container) return null;
  if (typeof container === 'string') {
    return document.querySelector(container);
  }
  if (container instanceof HTMLElement) {
    return container;
  }
  return null;
}

/**
 * Escapes HTML special characters to prevent injection when rendering developer strings.
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Generates default seat letters skipping 'I' when appropriate or standard A-K.
 * @param {number} count
 * @returns {string[]}
 */
export function generateSeatLetters(count) {
  const standard = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'];
  const letters = [];
  for (let i = 0; i < count; i++) {
    letters.push(standard[i] || String.fromCharCode(65 + i));
  }
  return letters;
}

/**
 * Detects whether the user prefers reduced motion.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
