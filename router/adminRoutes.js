const express = require('express');
const {
    getContactMessage,
    getSingleMessage,
    updateContactMessage,
    deleteContactMessage,
    getUnreadCount,
    markAllAsRead
} = require('../controller/adminController');
const { adminProtected } = require('../middleware/authmiddleware');
const router = express.Router();

// ==================== ADMIN PROTECTED ROUTES ====================

// Get all contact messages
router.get('/messages', adminProtected, getContactMessage);

// Get single message by ID
router.get('/messages/:id', adminProtected, getSingleMessage);

// Update message (mark as read)
router.put('/messages/:id', adminProtected, updateContactMessage);

// Delete message
router.delete('/messages/:id', adminProtected, deleteContactMessage);

// Get unread messages count
router.get('/unread-count', adminProtected, getUnreadCount);

// Mark all messages as read
router.put('/mark-all-read', adminProtected, markAllAsRead);

module.exports = router;