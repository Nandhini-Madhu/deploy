const mongoose = require("mongoose");

const validateObjectId = (req, res, next) => {
  const { id, taskId } = req.params;
  const target = id || taskId;

  if (!target || !mongoose.Types.ObjectId.isValid(target)) {
    return res.status(400).json({
      success: false,
      message: "Invalid resource id.",
    });
  }

  next();
};

module.exports = validateObjectId;
