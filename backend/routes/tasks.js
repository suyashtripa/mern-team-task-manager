/**
 * Task Routes
 * Handles task endpoints: CRUD, assignments, status updates
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  assignUser,
  removeUser,
} = require('../controllers/taskController');

const { protect } = require('../middleware/auth');
const { isProjectMember } = require('../middleware/role');

// @route   GET /api/projects/:projectId/tasks
// @access  Private
router.get('/project/:projectId', protect, isProjectMember, getTasks);

// @route   GET /api/tasks/:id
// @access  Private
router.get('/:id', protect, getTask);

// @route   POST /api/projects/:projectId/tasks
// @access  Private
router.post(
  '/project/:projectId',
  protect,
  isProjectMember,
  [
    body('title').notEmpty().withMessage('Task title is required'),
  ],
  createTask
);

// @route   PUT /api/tasks/:id
// @access  Private
router.put('/:id', protect, updateTask);

// @route   PATCH /api/tasks/:id/status
// @access  Private
router.patch('/:id/status', protect, updateTaskStatus);

// @route   DELETE /api/tasks/:id
// @access  Private
router.delete('/:id', protect, deleteTask);

// @route   POST /api/tasks/:id/assign
// @access  Private
router.post('/:id/assign', protect, assignUser);

// @route   DELETE /api/tasks/:id/assign/:userId
// @access  Private
router.delete('/:id/assign/:userId', protect, removeUser);

module.exports = router;
