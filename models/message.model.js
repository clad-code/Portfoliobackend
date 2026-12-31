
const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({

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

  message: {
    type: [String],
    required: true,
    default: []
  },

  status: {
    type: String,
    enum: ["read", "unread"],
    default: "unread"
  },

  date: {
    type: Date,
    default: Date.now
  },

}, {
  timestamps: true
});

// Prevent duplicate conversations
conversationSchema.index(
  { email: 1 },
  { unique: true }
);

const Conversation = mongoose.model(
  "Conversation",
  conversationSchema
);

module.exports = Conversation;