/**
 * Task Controller
 * Handles task CRUD operations, status updates, assignments, and filtering
 */

const Task = require('../models/Task');
const Project = require('../models/Project');
const { validationResult } = require('express-validator');

// @desc    Get all tasks for a project
// @route   GET /api/projects/:projectId/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, priority, assignedTo, dueDate } = req.query;

    // Build filter object
    const filter = { project: projectId };

    if (status) {
      filter.status = status;
    }
    if (priority) {
      filter.priority = priority;
    }
    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }
    if (dueDate) {
      // Filter by due date (tasks due before the given date)
      filter.dueDate = { $lte: new Date(dueDate) };
    }

    const tasks = await Task.find(filter)
      .populate('project', 'name')
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project', 'name')
      .populate('assignedTo', 'name email avatar')
      .populate('createdBy', 'name email');

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new task
// @route   POST /api/projects/:projectId/tasks
// @access  Private (Project Admin/Member)
exports.createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { projectId } = req.params;
    const { title, description, assignedTo, priority, dueDate } = req.body;

    // Check if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Check if user is owner or member
    const isOwner = project.owner.toString() === req.user.id;
    const isMember = project.members.some(
      (member) => member.user.toString() === req.user.id
    );

    if (!isOwner && !isMember) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to create tasks in this project',
      });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignedTo: assignedTo || [],
      priority: priority || 'medium',
      dueDate,
      createdBy: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private (Project Admin or Assigned User)
exports.updateTask = async (req, res) => {
  try {
    const { title, description, assignedTo, priority, dueDate, status } =
      req.body;

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Get project to check authorization
    const project = await Project.findById(task.project);

    const isOwner = project.owner.toString() === req.user.id;
    const isProjectAdmin = project.members.some(
      (member) =>
        member.user.toString() === req.user.id && member.role === 'admin'
    );
    const isAssigned = task.assignedTo.some(
      (userId) => userId.toString() === req.user.id
    );

    // Only admin or assigned user can update
    if (!isOwner && !isProjectAdmin && !isAssigned) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task',
      });
    }

    // Non-admins can only update status
    if (!isOwner && !isProjectAdmin) {
      // Only allow status update for assigned users
      if (Object.keys(req.body).length > 1 || !status) {
        return res.status(403).json({
          success: false,
          message: 'You can only update task status',
        });
      }
    }

    // Update completedAt when status is done
    if (status === 'done' && task.status !== 'done') {
      task.completedAt = new Date();
    } else if (status !== 'done') {
      task.completedAt = null;
    }

    task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, assignedTo, priority, dueDate, status },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate('project', 'name')
      .populate('assignedTo', 'name email avatar');

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update task status
// @route   PATCH /api/tasks/:id/status
// @access  Private (Project Member)
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Update completedAt when status is done
    if (status === 'done' && task.status !== 'done') {
      task.completedAt = new Date();
    } else if (status !== 'done') {
      task.completedAt = null;
    }

    task.status = status;
    await task.save();

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private (Project Admin)
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Get project to check authorization
    const project = await Project.findById(task.project);

    const isOwner = project.owner.toString() === req.user.id;
    const isProjectAdmin = project.members.some(
      (member) =>
        member.user.toString() === req.user.id && member.role === 'admin'
    );

    if (!isOwner && !isProjectAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this task',
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Assign user to task
// @route   POST /api/tasks/:id/assign
// @access  Private (Project Admin)
exports.assignUser = async (req, res) => {
  try {
    const { userId } = req.body;

    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Check if user is already assigned
    if (task.assignedTo.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'User is already assigned to this task',
      });
    }

    task.assignedTo.push(userId);
    await task.save();

    task = await Task.findByIdAndUpdate(
      req.params.id,
      {},
      { new: true }
    ).populate('assignedTo', 'name email avatar');

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Remove user from task
// @route   DELETE /api/tasks/:id/assign/:userId
// @access  Private (Project Admin)
exports.removeUser = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    task.assignedTo = task.assignedTo.filter(
      (userId) => userId.toString() !== req.params.userId
    );
    await task.save();

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
