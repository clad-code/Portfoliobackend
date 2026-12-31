const express = require('express')
const Router = express.Router()
const {
  getProjects,addProjects,updateProject,deleteProject,getProject
} = require('../controllers/projects.controllers')

Router.route('/projects').
  get(getProjects).
  post(addProjects)
Router.route('/project/:id').
  put(updateProject).
  delete(deleteProject).
  get(getProject)

module.exports = Router