const mongoose = require("mongoose");
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  softwares: {
    type: String,
    trim: true
  },

  desc: {
    type: String,
    required: true,
    trim: true
  },

  presentation: {
    type: String,
    default: ""
  },

  link: {
    type: String,
    default: "",
    trim: true
  }

}, {
  timestamps: true
});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;