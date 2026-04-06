const Project = require("../models/Project");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");
const { validateProjectPayload } = require("../utils/validators");

const createProject = asyncHandler(async (req, res) => {
  const validationError = validateProjectPayload(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const project = await Project.create({
    title: req.body.title,
    description: req.body.description || "",
    teamMembers: req.body.teamMembers || [],
    createdBy: req.body.createdBy || "System",
  });

  res.status(201).json({ success: true, data: project });
});

const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json({ success: true, data: projects });
});

const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }

  const taskCounts = await Task.aggregate([
    { $match: { projectId: project._id } },
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const countMap = { "To Do": 0, "In Progress": 0, Done: 0 };
  taskCounts.forEach((item) => {
    countMap[item._id] = item.count;
  });
  const total = countMap["To Do"] + countMap["In Progress"] + countMap.Done;
  const progress = total === 0 ? 0 : Math.round((countMap.Done / total) * 100);

  res.json({
    success: true,
    data: {
      project,
      summary: {
        totalTasks: total,
        todo: countMap["To Do"],
        inProgress: countMap["In Progress"],
        done: countMap.Done,
        progress,
      },
    },
  });
});

const updateProject = asyncHandler(async (req, res) => {
  if (req.body.title !== undefined && !req.body.title.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Project title cannot be empty." });
  }

  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }

  res.json({ success: true, data: project });
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }

  await Task.deleteMany({ projectId: req.params.id });
  res.json({ success: true, message: "Project deleted successfully." });
});

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
