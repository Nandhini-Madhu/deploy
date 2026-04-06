const mongoose = require("mongoose");

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

const validateProjectPayload = (body) => {
  if (!isNonEmptyString(body.title)) {
    return "Project title is required.";
  }
  return null;
};

const validateTaskPayload = (body, partial = false) => {
  const allowedStatus = ["To Do", "In Progress", "Done"];
  const allowedPriority = ["Low", "Medium", "High"];

  if (!partial && !isNonEmptyString(body.title)) {
    return "Task title is required.";
  }

  if (!partial && !body.projectId) {
    return "projectId is required.";
  }

  if (body.projectId && !mongoose.Types.ObjectId.isValid(body.projectId)) {
    return "projectId must be a valid id.";
  }

  if (body.status && !allowedStatus.includes(body.status)) {
    return "status must be one of: To Do, In Progress, Done.";
  }

  if (body.priority && !allowedPriority.includes(body.priority)) {
    return "priority must be one of: Low, Medium, High.";
  }

  if (body.deadline && Number.isNaN(Date.parse(body.deadline))) {
    return "deadline must be a valid date.";
  }

  return null;
};

const validateCommentPayload = (body) => {
  if (!body.taskId || !mongoose.Types.ObjectId.isValid(body.taskId)) {
    return "taskId must be a valid id.";
  }
  if (!isNonEmptyString(body.authorName)) {
    return "authorName is required.";
  }
  if (!isNonEmptyString(body.comment)) {
    return "comment text is required.";
  }
  return null;
};

module.exports = {
  validateProjectPayload,
  validateTaskPayload,
  validateCommentPayload,
};
