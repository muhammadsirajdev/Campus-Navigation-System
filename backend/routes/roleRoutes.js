const express = require('express');
const controller = require('../controllers/roleController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate, authorize('Admin'));

router.route('/')
  .get(controller.getRoles)
  .post(controller.createRole);

module.exports = router;
