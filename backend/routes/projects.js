/**
 * Project Routes
 * Handles project endpoints: CRUD, members management
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  addMember,
  removeMember,
  getMembers,
} = require('../controllers/projectController');

const { protect } = require('../middleware/auth');
const { isProjectAdmin, isProjectMember } = require('../middleware/role');

// @route   GET /api/projects
// @access  Private
router.get('/', protect, getProjects);

// @route   GET /api/projects/:id
// @access  Private
router.get('/:id', protect, isProjectMember, getProject);

// @route   POST /api/projects
// @access  Private
router.post(
  '/',
  protect,
  [
    body('name').notEmpty().withMessage('Project name is required'),
  ],
  createProject
);

// @route   PUT /api/projects/:id
// @access  Private (Project Admin)
router.put('/:id', protect, isProjectAdmin, updateProject);

// @route   DELETE /api/projects/:id
// @access  Private (Project Owner)
router.delete('/:id', protect, isProjectAdmin, deleteProject);

// @route   GET /api/projects/:id/members
// @access  Private
router.get('/:id/members', protect, isProjectMember, getMembers);

// @route   POST /api/projects/:id/members
// @access  Private (Project Admin)
router.post(
  '/:id/members',
  protect,
  isProjectAdmin,
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
  ],
  addMember
);

// @route   DELETE /api/projects/:id/members/:userId
// @access  Private (Project Admin)
router.delete('/:id/members/:userId', protect, isProjectAdmin, removeMember);

module.exports = router;
