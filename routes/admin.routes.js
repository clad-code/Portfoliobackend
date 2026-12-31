const express = require('express');
const router = express.Router();

const {
  loginAdmin,
  logoutAdmin,
  getAdmin,
  updateAdmin,
  changePassword,
  getAdminLogs,
  adminDetails
} = require('../controllers/admin.controllers');

const protectAdmin = require('../middlewares/adminAuth');

// Public route
router.get('/register',adminDetails)
router.post('/login', loginAdmin);

// Protected routes
router.post('/logout', protectAdmin, logoutAdmin);

router.get('/me', protectAdmin, getAdmin);

router.patch('/settings', protectAdmin, updateAdmin);

router.patch('/password', protectAdmin, changePassword);

router.get('/logs', protectAdmin, getAdminLogs);

module.exports = router;