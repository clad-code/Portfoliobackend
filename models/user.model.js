const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },

  messages: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Conversation"
  }],

  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  }
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;