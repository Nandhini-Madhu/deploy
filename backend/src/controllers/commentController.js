const Comment = require("../models/Comment");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const { validateCommentPayload } = require("../utils/validators");

const createComment = asyncHandler(async (req, res) => {
  const validationError = validateCommentPayload(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const task = await Task.findById(req.body.taskId);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  const comment = await Comment.create(req.body);
  res.status(201).json({ success: true, data: comment });
});

const getCommentsByTaskId = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ taskId: req.params.taskId }).sort({ createdAt: -1 });
  res.json({ success: true, data: comments });
});

module.exports = {
  createComment,
  getCommentsByTaskId,
};
