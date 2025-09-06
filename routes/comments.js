const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addComment } = require('../controllers/commentController');

router.post('/', auth, addComment); // protected

module.exports = router;
