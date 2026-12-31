const Admin = require('../models/admin.model');
const AdminLog = require('../models/adminLog.model');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REUSABLE ACTIVITY LOGGER
const saveLog = async (req, data) => {
  try {
    await AdminLog.create({
      adminId: data.adminId || null,
      email: data.email,
      action: data.action,
      success: data.success,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      details: data.details || ''
    });
  } catch (error) {
    console.error('Activity log failed:', error.message);
  }
};


// ADMIN LOGIN
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim()
    }).select('+password');

    if (!admin) {
      await saveLog(req, {
        email,
        action: 'LOGIN_FAILED',
        success: false,
        details: 'Invalid credentials'
      });

      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      await saveLog(req, {
        adminId: admin._id,
        email: admin.email,
        action: 'LOGIN_FAILED',
        success: false,
        details: 'Invalid credentials'
      });

      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    admin.lastLogin = new Date();
    await admin.save();

    res.cookie('adminToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });

    await saveLog(req, {
      adminId: admin._id,
      email: admin.email,
      action: 'LOGIN',
      success: true
    });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ADMIN LOGOUT
const logoutAdmin = async (req, res) => {
  await saveLog(req, {
    adminId: req.admin._id,
    email: req.admin.email,
    action: 'LOGOUT',
    success: true
  });

  res.clearCookie('adminToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
};


// GET ADMIN PROFILE
const getAdmin = async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLogin: req.admin.lastLogin
    }
  });
};


// UPDATE ADMIN SETTINGS
const updateAdmin = async (req, res) => {
  try {
    const { email, currentPassword } = req.body;

    if (!currentPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password is required'
      });
    }

    const admin = await Admin.findById(req.admin._id)
      .select('+password');

    const isMatch = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect current password'
      });
    }

    if (email) {
      const normalizedEmail = email.toLowerCase().trim();

      const exists = await Admin.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id }
      });

      if (exists) {
        return res.status(409).json({
          success: false,
          message: 'Email already in use'
        });
      }

      admin.email = normalizedEmail;
    }

    await admin.save();

    await saveLog(req, {
      adminId: admin._id,
      email: admin.email,
      action: 'PROFILE_UPDATED',
      success: true
    });

    res.status(200).json({
      success: true,
      message: 'Admin settings updated',
      data: {
        email: admin.email
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// CHANGE ADMIN PASSWORD
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Both passwords are required'
      });
    }

    if (newPassword.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 10 characters'
      });
    }

    const admin = await Admin.findById(req.admin._id)
      .select('+password');

    const isMatch = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    admin.password = await bcrypt.hash(newPassword, 12);

    await admin.save();

    await saveLog(req, {
      adminId: admin._id,
      email: admin.email,
      action: 'PASSWORD_CHANGED',
      success: true
    });

    // Invalidate the current session
    res.clearCookie('adminToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });

    res.status(200).json({
      success: true,
      message: 'Password changed. Please login again.'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ADMIN ACTIVITY LOGS
const getAdminLogs = async (req, res) => {
  try {
    const logs = await AdminLog.find({
      adminId: req.admin._id
    }).sort({ createdAt: -1 }).limit(100);

    res.status(200).json({
      success: true,
      data: logs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const adminDetails = async (req,res)=>{
  try{
    const admin = await Admin.find({})
    res.status(200).json({
      success : true,
      data : admin
    })
  }catch(err){
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
  
}

module.exports = {
  loginAdmin,
  logoutAdmin,
  getAdmin,
  updateAdmin,
  changePassword,
  getAdminLogs,
  adminDetails
};