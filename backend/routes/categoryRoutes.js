const express = require('express');
const controller = require('../controllers/categoryController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, controller.getCategories);

module.exports = router;
