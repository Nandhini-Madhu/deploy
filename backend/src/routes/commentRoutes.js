const express = require("express");
const validateObjectId = require("../middleware/validateObjectId");
const { createComment, getCommentsByTaskId } = require("../controllers/commentController");

const router = express.Router();

router.post("/", createComment);
router.get("/:taskId", validateObjectId, getCommentsByTaskId);

module.exports = router;
