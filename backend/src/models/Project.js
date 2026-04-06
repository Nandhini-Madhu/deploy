const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    teamMembers: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: String,
      trim: true,
      default: "System",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
