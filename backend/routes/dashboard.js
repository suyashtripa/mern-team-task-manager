/**
 * Dashboard Routes
 * Handles dashboard statistics and analytics endpoints
 */

const express = require('express');
const router = express.Router();

const {
  getStats,
  getProjectStats,
  getMyTasks,
} = require('../controllers/dashboardController');

const { protect } = require('../middleware/auth');

// @route   GET /api/dashboard/stats
// @access  Private
router.get('/stats', protect, getStats);

// @route   GET /api/dashboard/project/:projectId
// @access  Private
router.get('/project/:projectId', protect, getProjectStats);

// @route   GET /api/dashboard/my-tasks
// @access  Private
router.get('/my-tasks', protect, getMyTasks);

module.exports = router;
