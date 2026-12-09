/**
 * Web Announcement Routes
 * Maps web UI / management endpoints (/announcements) to AnnouncementController.
 */

const express = require('express');
const router = express.Router();
const AnnouncementController = require('../controllers/announcementController');
const asyncHandler = require('../middlewares/asyncHandler');
const { requireAuth, requireRole } = require('../middlewares/authMiddleware');

const adminOnly = [requireAuth, requireRole('admin')];

// 1. READ (Public read-only Announcements browsing)
router.get('/announcements', asyncHandler(AnnouncementController.list));

// 2. CREATE (Open to all authenticated users: Student, Alumni, Faculty, Teacher, Admin)
router.get('/announcements/new', requireAuth, asyncHandler(AnnouncementController.newForm));
router.post('/announcements', requireAuth, asyncHandler(AnnouncementController.create));

// 3. READ (Public read-only single announcement detail view)
router.get('/announcements/:id', asyncHandler(AnnouncementController.detail));

// 4. UPDATE (Admin role ONLY)
router.get('/announcements/:id/edit', ...adminOnly, asyncHandler(AnnouncementController.editForm));
router.post('/announcements/:id/edit', ...adminOnly, asyncHandler(AnnouncementController.update));
router.put('/announcements/:id', ...adminOnly, asyncHandler(AnnouncementController.update));
router.patch('/announcements/:id', ...adminOnly, asyncHandler(AnnouncementController.update));

// 5. DELETE (Admin role ONLY)
router.post('/announcements/:id/delete', ...adminOnly, asyncHandler(AnnouncementController.deleteAction));
router.delete('/announcements/:id', ...adminOnly, asyncHandler(AnnouncementController.deleteAction));

module.exports = router;
