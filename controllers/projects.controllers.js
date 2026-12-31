const Project = require('../models/projects.model');

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();

    res.status(200).json({
      success: true,
      data: projects
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const addProjects = async (req, res) => {
  try {
    const { title, softwares, desc, link } = req.body;

    const isMatch = await Project.findOne({
      title: { $regex: `^${title}$`, $options: 'i' }
    });

    if (isMatch) {
      return res.status(409).json({
        success: false,
        message: "Project with the same title exists"
      });
    }

    const newProject = await Project.create({
      title,
      softwares,
      desc,
      link
    });

    res.status(201).json({
      success: true,
      message: "Project added successfully",
      data: newProject
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE PROJECT
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, softwares, desc, link } = req.body;

    const project = await Project.findByIdAndUpdate(
      id,
      { title, softwares, desc, link },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE PROJECT
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Project deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE PROJECT
const getProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    res.status(200).json({
      success: true,
      data: project
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getProjects,
  addProjects,
  updateProject,
  deleteProject,
  getProject,
};