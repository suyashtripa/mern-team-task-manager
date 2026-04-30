/**
 * Dashboard Controller
 * Handles dashboard statistics and analytics
 */

const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
exports.getStats = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all projects for the user
    const projects = await Project.find({
      $or: [{ owner: userId }, { 'members.user': userId }],
      isActive: true,
    });

    const projectIds = projects.map((p) => p._id);

    // Total tasks count
    const totalTasks = await Task.countDocuments({ project: { $in: projectIds } });

    // Tasks grouped by status
    const tasksByStatus = await Task.aggregate([
      { $match: { project: { $in: projectIds } } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Tasks grouped by priority
    const tasksByPriority = await Task.aggregate([
      { $match: { project: { $in: projectIds } } },
      { $group: { _id: '$priority', count: { $sum: 1 } } },
    ]);

    // Overdue tasks
    const overdueTasks = await Task.countDocuments({
      project: { $in: projectIds },
      dueDate: { $lt: new Date() },
      status: { $ne: 'done' },
    });

    // Tasks per user
    const tasksPerUser = await Task.aggregate([
      { $match: { project: { $in: projectIds } } },
      { $unwind: '$assignedTo' },
      { $group: { _id: '$assignedTo', count: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { _id: 1, count: 1, name: '$user.name', email: '$user.email' } },
    ]);

    // Recent tasks
    const recentTasks = await Task.find({ project: { $in: projectIds } })
      .populate('project', 'name')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    // Format tasks by status
    const formattedTasksByStatus = {
      todo: 0,
      'in-progress': 0,
      done: 0,
    };

    tasksByStatus.forEach((item) => {
      formattedTasksByStatus[item._id] = item.count;
    });

    // Format tasks by priority
    const formattedTasksByPriority = {
      low: 0,
      medium: 0,
      high: 0,
    };

    tasksByPriority.forEach((item) => {
      formattedTasksByPriority[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        tasksByStatus: formattedTasksByStatus,
        tasksByPriority: formattedTasksByPriority,
        overdueTasks,
        tasksPerUser,
        recentTasks,
        totalProjects: projects.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get project dashboard
// @route   GET /api/dashboard/project/:projectId
// @access  Private
exports.getProjectStats = async (req, res) => {
  try {
    const { projectId } = req.params;

    // Total tasks count
    const totalTasks = await Task.countDocuments({ project: projectId });

    // Tasks grouped by status
    const tasksByStatus = await Task.aggregate([
      { $match: { project: require('mongoose').Types.ObjectId(projectId) } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Tasks grouped by priority
    const tasksByPriority = await Task.aggregate([
      { $match: { project: require('mongoose').Types.ObjectId(projectId) } },
      { $group: { _id: '$priority', count: { $sum: 1 } } },
    ]);

    // Overdue tasks
    const overdueTasks = await Task.countDocuments({
      project: projectId,
      dueDate: { $lt: new Date() },
      status: { $ne: 'done' },
    });

    // Tasks per user
    const tasksPerUser = await Task.aggregate([
      { $match: { project: require('mongoose').Types.ObjectId(projectId) } },
      { $unwind: '$assignedTo' },
      { $group: { _id: '$assignedTo', count: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $project: { _id: 1, count: 1, name: '$user.name', email: '$user.email' } },
    ]);

    // Format tasks by status
    const formattedTasksByStatus = {
      todo: 0,
      'in-progress': 0,
      done: 0,
    };

    tasksByStatus.forEach((item) => {
      formattedTasksByStatus[item._id] = item.count;
    });

    // Format tasks by priority
    const formattedTasksByPriority = {
      low: 0,
      medium: 0,
      high: 0,
    };

    tasksByPriority.forEach((item) => {
      formattedTasksByPriority[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        tasksByStatus: formattedTasksByStatus,
        tasksByPriority: formattedTasksByPriority,
        overdueTasks,
        tasksPerUser,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get my tasks
// @route   GET /api/dashboard/my-tasks
// @access  Private
exports.getMyTasks = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all projects the user is in
    const projects = await Project.find({
      $or: [{ owner: userId }, { 'members.user': userId }],
      isActive: true,
    });

    const projectIds = projects.map((p) => p._id);

    // Get tasks assigned to the user
    const myTasks = await Task.find({
      project: { $in: projectIds },
      assignedTo: userId,
    })
      .populate('project', 'name')
      .sort({ dueDate: 1 });

    res.status(200).json({
      success: true,
      count: myTasks.length,
      data: myTasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
