const express = require('express');
const { addContactMessage } = require('../controller/contactController');
const router = express.Router();


router.post('/submit', addContactMessage);


module.exports = router;