/**
 * PDF Resume Upload Middleware (Multer — Memory Storage)
 *
 * Accepts a single optional PDF resume (`resume_pdf`) up to 5 MB in memory
 * so it can be base64-encoded and persisted safely in PostgreSQL (surviving
 * Render.com's ephemeral filesystem restarts).
 *
 * Gracefully handles invalid MIME types and file size limit errors without crashing.
 */

const path = require('path');
const multer = require('multer');

const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB

const storage = multer.memoryStorage();

function pdfFileFilter(req, file, cb) {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const isPdfMime = file.mimetype === 'application/pdf';
  const isPdfExt = ext === '.pdf';

  if (isPdfMime && isPdfExt) {
    return cb(null, true);
  }

  const err = new Error('Only PDF files (.pdf) are allowed for resume uploads.');
  err.code = 'INVALID_FILE_TYPE';
  return cb(err, false);
}

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_PDF_BYTES
  },
  fileFilter: pdfFileFilter
});

/**
 * Middleware factory wrapping `upload.single('resume_pdf')` with graceful
 * HTML redirect + JSON error handling.
 *
 * @param {(req: import('express').Request) => string} getRedirectBase
 */
function uploadResumePdf(getRedirectBase) {
  return (req, res, next) => {
    upload.single('resume_pdf')(req, res, (err) => {
      if (!err) {
        return next();
      }

      let message = 'Failed to upload resume PDF.';
      if (err.code === 'LIMIT_FILE_SIZE') {
        message = 'Resume PDF must be 5 MB or smaller.';
      } else if (err.code === 'INVALID_FILE_TYPE' || err.message) {
        message = err.message;
      }

      const acceptsJsonOnly =
        req.xhr ||
        (req.headers.accept &&
          req.headers.accept.includes('application/json') &&
          !req.headers.accept.includes('text/html'));

      if (acceptsJsonOnly) {
        return res.status(400).json({
          status: 'error',
          message
        });
      }

      const base =
        typeof getRedirectBase === 'function' ? getRedirectBase(req) : '/jobs';
      const separator = base.includes('?') ? '&' : '?';
      const [pathPart, hashPart] = base.split('#');
      const target = `${pathPart}${separator}error=${encodeURIComponent(message)}${
        hashPart ? `#${hashPart}` : ''
      }`;
      return res.redirect(target);
    });
  };
}

module.exports = {
  upload,
  uploadResumePdf,
  MAX_PDF_BYTES
};
