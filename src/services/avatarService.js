/**
 * Dynamic Character Avatar Service (Service Layer)
 *
 * Resolves each Alumly member's customized illustrated character avatar URL
 * (style, custom seed, and pastel background) and delegates external URL
 * construction to src/providers/avatarProvider.js with safe fallback handling.
 *
 * Architecture: Controller / Middleware -> Service (avatarService) -> Provider (avatarProvider)
 */

const avatarProvider = require('../providers/avatarProvider');

/**
 * Resolve the effective avatar configuration for a user.
 *
 * @param {Object|null|undefined} user
 * @returns {{ style: string, seed: string, backgroundColor: string }}
 */
function getUserAvatarConfig(user) {
  const style = avatarProvider.normalizeStyle(
    user && (user.avatar_style || user.avatarStyle)
  );
  const backgroundColor = avatarProvider.normalizeBackgroundColor(
    user && (user.avatar_bg || user.avatarBg)
  );
  const rawSeed =
    (user && (user.avatar_seed || user.avatarSeed)) ||
    (user && (user.full_name || user.name)) ||
    (user && user.email) ||
    (user && user.id ? `alumly-user-${user.id}` : 'alumly-member');

  return {
    style,
    seed: String(rawSeed).trim() || 'alumly-member',
    backgroundColor
  };
}

/**
 * Generate a deterministic, customizable DiceBear character avatar SVG URL for a user.
 * Never throws into calling middleware, controllers, or views.
 *
 * @param {Object|null|undefined} user
 * @param {Object} [overrides={}]
 * @returns {string|null}
 */
function getUserAvatar(user, overrides = {}) {
  try {
    if (!user || typeof user !== 'object') {
      return null;
    }

    const cfg = getUserAvatarConfig(user);
    return avatarProvider.generateAvatarUrl(overrides.seed || cfg.seed, {
      style: overrides.style || cfg.style,
      backgroundColor: overrides.backgroundColor || cfg.backgroundColor
    });
  } catch (err) {
    console.error('[AvatarService] Failed to generate user avatar URL:', err.message);
    return null;
  }
}

module.exports = {
  getUserAvatar,
  getUserAvatarConfig,
  ALLOWED_STYLES: avatarProvider.ALLOWED_STYLES,
  PASTEL_SWATCHES: avatarProvider.PASTEL_SWATCHES,
  normalizeStyle: avatarProvider.normalizeStyle,
  normalizeBackgroundColor: avatarProvider.normalizeBackgroundColor
};
