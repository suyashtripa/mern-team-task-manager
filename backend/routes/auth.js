/**
 * Auth Routes
 * Handles authentication endpoints: signup, login, get me
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  signup,
  login,
  getMe,
  updateProfile,
  updatePassword,
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');

// @route   POST /api/auth/signup
// @access  Public
router.post(
  '/signup',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  signup
);

// @route   POST /api/auth/login
// @access  Public
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  login
);

// @route   GET /api/auth/me
// @access  Private
router.get('/me', protect, getMe);

// @route   PUT /api/auth/profile
// @access  Private
router.put('/profile', protect, updateProfile);

// @route   PUT /api/auth/password
// @access  Private
router.put('/password', protect, updatePassword);

module.exports = router;
