const express = require('express');
const router = express.Router();
const controller = require('./personalRecord.controller');
const { protect } = require('../../middleware/authMiddleware');

router.get('/', protect, controller.getMyRecords);
router.post('/', protect, controller.createRecord);
router.delete('/:id', protect, controller.deleteRecord);

module.exports = router;
