const Conversation = require('../models/message.model');
const User = require('../models/user.model');


const getMessages = async (req,res) =>{
  try{
    const conversations = await Conversation.find({})
    res.status(200).json({
      success : true,
      data : conversations
    })
  }catch(err){
    res.status(500).json({
      message : err.message
    })
  }
  
}


// GET SINGLE CONVERSATION
const getSingleMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await Conversation.findById(id);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.status(200).json({
      success: true,
      data: conversation
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


const filterMessage = async (req, res) => {
  try {
    const { status } = req.body;

    const conversations = await Conversation.find({ status });

    res.status(200).json({
      success: true,
      data: conversations
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// CREATE MESSAGE
const createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email
      });
    }

    // Find existing conversation
    let conversation = await Conversation.findOne({ email });

    if (conversation) {
      conversation.message.push(message);
      conversation.status = 'unread';
      conversation.date = new Date();

      await conversation.save();

    } else {
      conversation = await Conversation.create({
        name,
        email,
        message: [message],
        status: 'unread',
        date: new Date()
      });
    }

    res.status(201).json({
      success: true,
      message: 'Message sent',
      data: conversation
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: users
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await Conversation.findByIdAndDelete(id);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Message not found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Message has been deleted'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const markRead = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['read', 'unread'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const conversation = await Conversation.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Message not found!'
      });
    }

    res.status(200).json({
      success: true,
      message: `Message is ${status}`,
      data: conversation
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const viewMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const conversation = await Conversation.findByIdAndUpdate(
      id,
      { status: 'read' },
      { new: true }
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Message not found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Message viewed',
      data: conversation
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = {
  getMessages,
  getSingleMessage,
  filterMessage,
  createMessage,
  getUsers,
  deleteMessage,
  markRead,
  viewMessage,
  deleteUser
};
