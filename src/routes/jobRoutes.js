/**
 * Web Job Posting Routes
 * 
 * Maps web UI / management endpoints (/jobs) to JobController.
 */

const express = require('express');
const router = express.Router();
const JobController = require('../controllers/jobController');
const asyncHandler = require('../middlewares/asyncHandler');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');
const { uploadResumePdf } = require('../middlewares/uploadMiddleware');

const JOB_PUBLISHER_ROLES = ['alumni', 'faculty', 'teacher', 'admin'];
const adminOnly = [requireAuth, requireRole('admin')];

// 1. READ (Public read-only Job Board browsing)
router.get('/jobs', asyncHandler(JobController.list));

// 2. CREATE (Role-restricted: Alumni, Faculty, Teacher, Admin)
router.get('/jobs/new', requireAuth, requireRole(...JOB_PUBLISHER_ROLES), asyncHandler(JobController.newForm));
router.post('/jobs', requireAuth, requireRole(...JOB_PUBLISHER_ROLES), asyncHandler(JobController.create));

// 3. READ (Public read-only single job detail view)
router.get('/jobs/:id', asyncHandler(JobController.detail));

// 4. UPDATE (Admin role ONLY — centralized via Admin Panel)
router.get('/jobs/:id/edit', ...adminOnly, asyncHandler(JobController.editForm));
router.post('/jobs/:id/edit', ...adminOnly, asyncHandler(JobController.update));
router.put('/jobs/:id', ...adminOnly, asyncHandler(JobController.update));
router.patch('/jobs/:id', ...adminOnly, asyncHandler(JobController.update));

// 5. DELETE (Admin role ONLY — centralized via Admin Panel)
router.post('/jobs/:id/delete', ...adminOnly, asyncHandler(JobController.deleteAction));
router.delete('/jobs/:id', ...adminOnly, asyncHandler(JobController.deleteAction));

// 6. APPLY (Any authenticated user can submit an application with optional PDF resume)
router.post(
  '/jobs/:id/apply',
  requireAuth,
  uploadResumePdf((req) => `/jobs/${req.params.id}#apply-form`),
  asyncHandler(JobController.apply)
);

module.exports = router;
