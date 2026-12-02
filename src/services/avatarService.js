/**
 * Dynamic Avatar Service (Service Layer)
 *
 * Produces deterministic, modern SVG avatar URLs for Alumly users (Students,
 * Alumni, Faculty, Teachers, and Admins) by delegating external URL generation
 * to src/providers/avatarProvider.js with safe fallback handling.
 *
 * Architecture: Controller / Middleware -> Service (avatarService) -> Provider (avatarProvider)
 */

const avatarProvider = require('../providers/avatarProvider');

/**
 * Resolve a deterministic SVG avatar URL for a given user object.
 * Never throws into calling middleware, controllers, or views.
 *
 * @param {Object|null|undefined} user - User object ({ email, full_name, name, id })
 * @param {Object} [options={}] - Optional provider overrides (e.g. { size: 96 })
 * @returns {string|null} SVG avatar URL or null if user is invalid
 */
function getUserAvatar(user, options = {}) {
  try {
    if (!user || typeof user !== 'object') {
      return null;
    }

    const seed =
      (user.email && String(user.email).trim().toLowerCase()) ||
      (user.full_name && String(user.full_name).trim()) ||
      (user.name && String(user.name).trim()) ||
      (user.id ? `alumly-user-${user.id}` : 'alumly-member');

    return avatarProvider.generateAvatarUrl(seed, options);
  } catch (err) {
    console.error('[AvatarService] Failed to generate user avatar URL:', err.message);
    return null;
  }
}

module.exports = {
  getUserAvatar
};
