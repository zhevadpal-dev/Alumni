/**
 * Health Routes
 * Maps system health telemetry endpoints to HealthController.
 */

const express = require('express');
const router = express.Router();
const HealthController = require('../controllers/healthController');
const asyncHandler = require('../middlewares/asyncHandler');

// Health check endpoints (publicly accessible, no auth required)
router.get(['/api/health', '/health'], asyncHandler(HealthController.getHealth));

module.exports = router;
