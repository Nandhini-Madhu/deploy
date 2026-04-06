const express = require("express");
const validateObjectId = require("../middleware/validateObjectId");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.route("/").post(createTask).get(getTasks);
router.route("/:id").get(validateObjectId, getTaskById).put(validateObjectId, updateTask).delete(validateObjectId, deleteTask);

module.exports = router;
