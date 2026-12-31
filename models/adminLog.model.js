
const mongoose = require('mongoose');

const adminLogSchema = new mongoose.Schema({

  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },

  email: {
    type: String,
    lowercase: true
  },

  action: {
    type: String,
    required: true
  },

  success: {
    type: Boolean,
    default: true
  },

  ipAddress: String,

  userAgent: String,

  details: String

}, { timestamps: true });

module.exports = mongoose.model('AdminLog', adminLogSchema);