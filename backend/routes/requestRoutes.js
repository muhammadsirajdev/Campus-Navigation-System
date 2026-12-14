const express = require('express');
const controller = require('../controllers/requestController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/stats/unresolved', authorize('Admin'), controller.getUnresolvedByCategory);

router.route('/')
  .get(controller.getAllRequests)
  .post(authorize('Student'), controller.createRequest);

router.route('/:id')
  .get(controller.getRequestById)
  .put(authorize('Admin'), controller.updateRequest)
  .delete(authorize('Admin'), controller.deleteRequest);

module.exports = router;
