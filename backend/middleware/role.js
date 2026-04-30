/**
 * Role Middleware
 * Handles role-based access control (RBAC)
 */

const Project = require('../models/Project');

// Middleware to check if user is admin
const isAdmin = async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin role required.',
    });
  }
  next();
};

// Middleware to check if user is project admin
const isProjectAdmin = async (req, res, next) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user is the owner or has admin role in the project
    const isOwner = project.owner.toString() === req.user._id.toString();
    const isProjectMemberAdmin = project.members.some(
      (member) =>
        member.user.toString() === req.user._id.toString() && member.role === 'admin'
    );

    if (!isOwner && !isProjectMemberAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Project admin role required.',
      });
    }

    req.project = project;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// Middleware to check if user is member of project
const isProjectMember = async (req, res, next) => {
  const { projectId } = req.params;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user is the owner or is a member
    const isOwner = project.owner.toString() === req.user._id.toString();
    const isMember = project.members.some(
      (member) => member.user.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You are not a member of this project.',
      });
    }

    req.project = project;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

module.exports = { isAdmin, isProjectAdmin, isProjectMember };
