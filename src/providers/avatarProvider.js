/**
 * Dynamic Character Avatar External Provider (Provider Layer — DiceBear API v9)
 *
 * Encapsulates external URL formatting for DiceBear's zero-key illustrated
 * character SVG avatar API (https://api.dicebear.com/9.x/<style>/svg).
 *
 * Strictly decoupled behind src/services/avatarService.js so swapping to another
 * avatar provider only requires editing this single provider file.
 */

const DICEBEAR_BASE_URL = 'https://api.dicebear.com/9.x';

const ALLOWED_STYLES = ['lorelei', 'notionists', 'avataaars', 'adventurer', 'micah'];
const DEFAULT_STYLE = 'lorelei';
const DEFAULT_BG = 'ffd5dc';

const PASTEL_SWATCHES = [
  { hex: 'ffd5dc', label: 'Soft Pink' },
  { hex: 'ffdfbf', label: 'Peach' },
  { hex: 'd1d4f9', label: 'Lavender' },
  { hex: 'c0aede', label: 'Lilac' },
  { hex: 'b6e3f4', label: 'Sky Blue' },
  { hex: 'ffffff', label: 'Crisp White' }
];

/**
 * Validate requested DiceBear character style against whitelist (fallback: 'lorelei').
 * @param {string} style
 * @returns {string}
 */
function normalizeStyle(style) {
  if (!style || typeof style !== 'string') return DEFAULT_STYLE;
  const cleaned = style.trim().toLowerCase();
  return ALLOWED_STYLES.includes(cleaned) ? cleaned : DEFAULT_STYLE;
}

/**
 * Sanitize pastel hex background color (strips leading '#', validates 6-char hex).
 * @param {string} backgroundColor
 * @returns {string}
 */
function normalizeBackgroundColor(backgroundColor) {
  if (!backgroundColor || typeof backgroundColor !== 'string') return DEFAULT_BG;
  const cleaned = backgroundColor.trim().replace(/^#/, '').toLowerCase();
  return /^[0-9a-f]{6}$/.test(cleaned) ? cleaned : DEFAULT_BG;
}

/**
 * Generate a DiceBear v9 illustrated character avatar SVG URL.
 *
 * @param {string} seed - Character seed (custom seed, full name, or email)
 * @param {Object} [options={}]
 * @param {string} [options.style='lorelei'] - Allowed DiceBear character style
 * @param {string} [options.backgroundColor='ffd5dc'] - 6-char hex background color (no '#')
 * @returns {string} Ready-to-render SVG avatar URL
 */
function generateAvatarUrl(seed, options = {}) {
  const cleanSeed = seed && String(seed).trim() ? String(seed).trim() : 'alumly-member';
  const validStyle = normalizeStyle(options.style);
  const validBg = normalizeBackgroundColor(options.backgroundColor);

  return `${DICEBEAR_BASE_URL}/${validStyle}/svg?seed=${encodeURIComponent(cleanSeed)}&backgroundColor=${validBg}`;
}

module.exports = {
  ALLOWED_STYLES,
  DEFAULT_STYLE,
  DEFAULT_BG,
  PASTEL_SWATCHES,
  normalizeStyle,
  normalizeBackgroundColor,
  generateAvatarUrl
};
