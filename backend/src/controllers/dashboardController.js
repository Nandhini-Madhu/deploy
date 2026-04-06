const Project = require("../models/Project");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

const getDashboardSummary = asyncHandler(async (req, res) => {
  const [projectCount, taskCount, groupedStatus, groupedPriority, dueSoonCount, overdueCount, recentTasks] =
    await Promise.all([
    Project.countDocuments(),
    Task.countDocuments(),
    Task.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Task.aggregate([{ $group: { _id: "$priority", count: { $sum: 1 } } }]),
    Task.countDocuments({
      deadline: {
        $gte: new Date(),
        $lte: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      },
      status: { $ne: "Done" },
    }),
    Task.countDocuments({
      deadline: { $lt: new Date() },
      status: { $ne: "Done" },
    }),
    Task.find()
      .sort({ updatedAt: -1 })
      .limit(8)
      .select("title status priority deadline assignedTo projectId updatedAt")
      .lean(),
  ]);

  const status = { "To Do": 0, "In Progress": 0, Done: 0 };
  groupedStatus.forEach((item) => {
    status[item._id] = item.count;
  });
  const priority = { Low: 0, Medium: 0, High: 0 };
  groupedPriority.forEach((item) => {
    priority[item._id] = item.count;
  });

  const projects = await Project.find().select("title").lean();
  const projectTitleMap = projects.reduce((acc, project) => {
    acc[String(project._id)] = project.title;
    return acc;
  }, {});

  const recentActivity = recentTasks.map((task) => ({
    ...task,
    projectTitle: projectTitleMap[String(task.projectId)] || "Unknown Project",
  }));

  const projectProgress = await Project.aggregate([
    {
      $lookup: {
        from: "tasks",
        localField: "_id",
        foreignField: "projectId",
        as: "tasks",
      },
    },
    {
      $project: {
        title: 1,
        totalTasks: { $size: "$tasks" },
        doneTasks: {
          $size: {
            $filter: {
              input: "$tasks",
              as: "task",
              cond: { $eq: ["$$task.status", "Done"] },
            },
          },
        },
      },
    },
    {
      $project: {
        title: 1,
        totalTasks: 1,
        progress: {
          $cond: [
            { $eq: ["$totalTasks", 0] },
            0,
            {
              $round: [
                { $multiply: [{ $divide: ["$doneTasks", "$totalTasks"] }, 100] },
                0,
              ],
            },
          ],
        },
      },
    },
    { $sort: { title: 1 } },
  ]);

  res.json({
    success: true,
    data: {
      totalProjects: projectCount,
      totalTasks: taskCount,
      statusSummary: status,
      prioritySummary: priority,
      deadlines: {
        dueSoon: dueSoonCount,
        overdue: overdueCount,
      },
      projectProgress,
      recentActivity,
    },
  });
});

module.exports = { getDashboardSummary };
