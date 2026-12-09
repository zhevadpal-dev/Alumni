/**
 * Web Application Tracking Routes
 * 
 * Maps web UI / management endpoints (/applications) to ApplicationController.
 */

const express = require('express');
const router = express.Router();
const ApplicationController = require('../controllers/applicationController');
const asyncHandler = require('../middlewares/asyncHandler');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const { uploadResumePdf } = require('../middlewares/uploadMiddleware');

const adminOnly = [requireAuth, requireRole('admin')];

// 1. READ (Authenticated applications dashboard)
router.get('/applications', requireAuth, asyncHandler(ApplicationController.list));

// 2. CREATE (Authenticated application submission with required PDF resume)
router.post(
  '/applications',
  requireAuth,
  uploadResumePdf(() => '/applications'),
  asyncHandler(ApplicationController.create)
);

// 2b. SERVE UPLOADED PDF RESUME (Authenticated)
router.get('/applications/:id/resume', requireAuth, asyncHandler(ApplicationController.serveResumePdf));

// 3. READ (Authenticated single application dossier view)
router.get('/applications/:id', requireAuth, asyncHandler(ApplicationController.detail));

// 4. UPDATE (Advance application review status & reviewer notes — Admin role ONLY)
router.post('/applications/:id/status', ...adminOnly, asyncHandler(ApplicationController.updateStatus));
router.put('/applications/:id/status', ...adminOnly, asyncHandler(ApplicationController.updateStatus));

// 5. DELETE (Remove application record — Admin role ONLY)
router.post('/applications/:id/delete', ...adminOnly, asyncHandler(ApplicationController.deleteAction));
router.delete('/applications/:id', ...adminOnly, asyncHandler(ApplicationController.deleteAction));

module.exports = router;
