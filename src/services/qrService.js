/**
 * QR Code Service (Service Layer — Digital Networking Card)
 *
 * Orchestrates Alumly's domain logic for generating shareable profile QR codes
 * and delegates external URL construction to src/providers/qrProvider.js.
 *
 * Architecture: Controller -> Service (qrService) -> Provider (qrProvider)
 */

const qrProvider = require('../providers/qrProvider');

/**
 * Build a user's canonical shareable Alumly profile URL and generate a
 * high-contrast scannable QR code image URL via qrProvider.
 *
 * Safe against errors: never throws into the calling profile controller.
 *
 * @param {Object} user - User entity ({ id, name, full_name })
 * @param {string} baseUrl - Base origin (e.g., "http://localhost:5001")
 * @returns {{ profileQrUrl: string|null, profileShareUrl: string|null }}
 */
function getProfileQrCode(user, baseUrl) {
  try {
    if (!user || !user.id) {
      return { profileQrUrl: null, profileShareUrl: null };
    }

    const cleanBase = String(baseUrl || 'http://localhost:5001').replace(/\/+$/, '');
    const profileShareUrl = `${cleanBase}/users/${user.id}`;
    const profileQrUrl = qrProvider.generateQrCodeUrl(profileShareUrl, {
      dark: '16191c',
      light: 'ffffff',
      size: 240,
      margin: 2
    });

    return {
      profileQrUrl,
      profileShareUrl
    };
  } catch (err) {
    console.error('[QrService] Failed to generate profile QR code:', err.message);
    return { profileQrUrl: null, profileShareUrl: null };
  }
}

module.exports = {
  getProfileQrCode
};
