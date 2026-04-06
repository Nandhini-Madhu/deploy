const express = require("express");
const validateObjectId = require("../middleware/validateObjectId");
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const router = express.Router();

router.route("/").post(createProject).get(getProjects);
router.route("/:id").get(validateObjectId, getProjectById).put(validateObjectId, updateProject).delete(validateObjectId, deleteProject);

module.exports = router;
