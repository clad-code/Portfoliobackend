const express = require('express')
const Router = express.Router()
const {
  getMessages,getSingleMessage,filterMessage,createMessage,getUsers,deleteMessage,markRead,deleteUser,viewMessage
} = require('../controllers/messages.controllers')

Router.route('/messages').
  get(getMessages).
  post(createMessage)

Router.route('/message/:id').
  get(getSingleMessage).
  delete(deleteMessage).
  patch(markRead)
Router.route('/users').
  get(getUsers)
Router.route('/filter').
  get(filterMessage)
Router.route('/user/:id').
  delete(deleteUser)
Router.route('/messages/:id').
  patch(viewMessage)

module.exports = Router