/**
 * QR Code External Provider (Provider Layer — QuickChart QR API)
 *
 * Encapsulates all external URL/HTTP formatting details for QuickChart's
 * zero-key QR Code generation API (https://quickchart.io/qr).
 *
 * Strictly decoupled behind src/services/qrService.js so swapping to another
 * QR provider (e.g., GoQR, QRServer, or self-hosted SVG) only requires editing
 * this single provider file.
 */

const QUICKCHART_QR_BASE_URL = 'https://quickchart.io/qr';

/**
 * Normalize a hex color string (strips optional leading '#').
 * @param {string} hex
 * @param {string} fallback
 * @returns {string}
 */
function normalizeHex(hex, fallback) {
  if (!hex || typeof hex !== 'string') return fallback;
  const cleaned = hex.trim().replace(/^#/, '');
  return /^[0-9a-fA-F]{3,8}$/.test(cleaned) ? cleaned : fallback;
}

/**
 * Generate a high-contrast QR Code image URL via QuickChart QR API.
 *
 * @param {string} data - Text or URL to encode inside the QR code
 * @param {Object} [options={}]
 * @param {string} [options.dark='16191c'] - Foreground module hex color (Ink Black)
 * @param {string} [options.light='ffffff'] - Background hex color (Crisp White)
 * @param {number} [options.size=240] - Pixel dimensions (width & height)
 * @param {number} [options.margin=2] - Quiet-zone margin modules
 * @param {string} [options.format='png'] - Output image format ('png' or 'svg')
 * @returns {string|null} Ready-to-render QR code image URL, or null if data is empty
 */
function generateQrCodeUrl(data, options = {}) {
  if (!data || typeof data !== 'string' || !data.trim()) {
    return null;
  }

  const dark = normalizeHex(options.dark, '16191c');
  const light = normalizeHex(options.light, 'ffffff');
  const size = Number.isFinite(Number(options.size)) ? Math.max(80, Math.min(1000, Number(options.size))) : 240;
  const margin = Number.isFinite(Number(options.margin)) ? Math.max(0, Math.min(10, Number(options.margin))) : 2;
  const format = options.format === 'svg' ? 'svg' : 'png';

  const params = new URLSearchParams({
    text: data.trim(),
    dark,
    light,
    size: String(size),
    margin: String(margin),
    format
  });

  return `${QUICKCHART_QR_BASE_URL}?${params.toString()}`;
}

module.exports = {
  generateQrCodeUrl
};
