const express = require('express');
const { registerAdmin, loginAdmin, logoutAdmin } = require('../controller/authController');
const { adminProtected } = require('../middleware/authmiddleware');
const router = express.Router();


// ==================== PUBLIC ROUTES ====================

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// ==================== PROTECTED ROUTES ====================

router.post('/logout', adminProtected, logoutAdmin);



module.exports = router;