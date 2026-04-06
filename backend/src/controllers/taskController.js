const Task = require("../models/Task");
const Project = require("../models/Project");
const Comment = require("../models/Comment");
const asyncHandler = require("../utils/asyncHandler");
const { validateTaskPayload } = require("../utils/validators");

const createTask = asyncHandler(async (req, res) => {
  const validationError = validateTaskPayload(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const project = await Project.findById(req.body.projectId);
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }

  const task = await Task.create(req.body);
  res.status(201).json({ success: true, data: task });
});

const getTasks = asyncHandler(async (req, res) => {
  const { projectId, status, priority, assignedTo, search, limit } = req.query;
  const query = {};

  if (projectId) query.projectId = projectId;
  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (assignedTo) query.assignedTo = { $regex: assignedTo, $options: "i" };
  if (search) query.title = { $regex: search, $options: "i" };

  const normalizedLimit = Number(limit) > 0 ? Number(limit) : 0;
  const tasksQuery = Task.find(query).sort({ updatedAt: -1, createdAt: -1 });
  if (normalizedLimit) {
    tasksQuery.limit(normalizedLimit);
  }
  const tasks = await tasksQuery;
  res.json({ success: true, data: tasks });
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }
  res.json({ success: true, data: task });
});

const updateTask = asyncHandler(async (req, res) => {
  const validationError = validateTaskPayload(req.body, true);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.json({ success: true, data: task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  await Comment.deleteMany({ taskId: req.params.id });
  res.json({ success: true, message: "Task deleted successfully." });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
