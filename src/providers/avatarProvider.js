/**
 * Dynamic Avatar External Provider (Provider Layer — DiceBear API v9)
 *
 * Encapsulates external URL formatting for DiceBear's zero-key SVG avatar API
 * (https://api.dicebear.com/9.x/glass/svg), using the minimalist `glass` style
 * that complements Alumly's peach-to-pink iOS glassmorphism aesthetic.
 *
 * Strictly decoupled behind src/services/avatarService.js so swapping to another
 * avatar provider (e.g., UI Avatars, Gravatar, Boring Avatars) only requires
 * editing this single provider file.
 */

const DICEBEAR_BASE_URL = 'https://api.dicebear.com/9.x';
const DEFAULT_STYLE = 'glass';

/**
 * Generate a deterministic, URL-encoded SVG avatar URL via DiceBear API v9.
 *
 * @param {string} seed - Deterministic seed (e.g. email or full name)
 * @param {Object} [options={}]
 * @param {string} [options.style='glass'] - DiceBear avatar style
 * @param {number} [options.size=128] - SVG output size
 * @param {number} [options.radius=50] - Border radius percentage (50 = circular)
 * @returns {string} Ready-to-render SVG avatar URL
 */
function generateAvatarUrl(seed, options = {}) {
  const cleanSeed = seed && String(seed).trim() ? String(seed).trim() : 'alumly-member';
  const style = options.style && /^[a-z0-9-]+$/i.test(options.style) ? options.style : DEFAULT_STYLE;
  const size = Number.isFinite(Number(options.size)) ? Math.max(32, Math.min(512, Number(options.size))) : 128;
  const radius = Number.isFinite(Number(options.radius)) ? Math.max(0, Math.min(50, Number(options.radius))) : 50;

  const params = new URLSearchParams({
    seed: cleanSeed,
    size: String(size),
    radius: String(radius)
  });

  return `${DICEBEAR_BASE_URL}/${encodeURIComponent(style)}/svg?${params.toString()}`;
}

module.exports = {
  generateAvatarUrl
};
