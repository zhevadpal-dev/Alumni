const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const requestLogger = require('./middlewares/logger');
const { sessionMiddleware } = require('./middlewares/session');
const { attachCurrentUser } = require('./middlewares/authMiddleware');
const { navMiddleware } = require('./middlewares/navMiddleware');
const guardian404 = require('./middlewares/guardian404');
const guardian5xx = require('./middlewares/guardian5xx');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust first reverse proxy (Render.com HTTPS load balancer) so req.protocol & Secure cookies work accurately
app.set('trust proxy', 1);

// Global request logger middleware (intercepts every incoming request)
app.use(requestLogger);

// Static assets (serves public directory for css, images, favicon; index: false lets '/' render dynamic Home)
app.use(express.static(path.join(__dirname, '../public'), { index: false }));
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// Essential middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddleware);
app.use(attachCurrentUser);
app.use(navMiddleware);

// Lightweight parser for multipart/form-data text fields in Postman/dev environments
// Skip routes handled by multer (PDF resume uploads on /jobs/:id/apply and /applications)
app.use((req, res, next) => {
  const contentType = req.headers['content-type'] || '';
  const isMulterRoute =
    /^\/jobs\/\d+\/apply\/?$/.test(req.path) || /^\/applications\/?$/.test(req.path);
  if (contentType.includes('multipart/form-data') && !isMulterRoute) {
    if (!req.body) req.body = {};
    let rawBody = '';
    req.on('data', chunk => { rawBody += chunk.toString(); });
    req.on('end', () => {
      const matchBoundary = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
      if (matchBoundary) {
        const boundary = matchBoundary[1] || matchBoundary[2];
        const parts = rawBody.split(`--${boundary}`);
        for (const part of parts) {
          const matchName = part.match(/name="([^"]+)"/);
          if (matchName) {
            const fieldName = matchName[1];
            const content = part.split(/\r?\n\r?\n/)[1];
            if (content !== undefined) {
              req.body[fieldName] = content.replace(/\r?\n$/, '').trim();
            }
          }
        }
      }
      next();
    });
  } else {
    next();
  }
});

// Mount routes (includes /, /hello, /sum, /about, /api/health, /api/users)
app.use('/', routes);

// 404 Guardian Middleware: catches unmatched routes (JSON for /api/*, HTML page for web requests)
app.use(guardian404);

// 5xx Guardian Middleware: Global error handler catching unhandled exceptions
app.use(guardian5xx);

// Modularity: Start server if executed directly, export app for testing
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
