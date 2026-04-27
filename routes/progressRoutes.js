const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');

// GET /api/progress/:menteeId
router.get('/:menteeId', progressController.getProgressByMentee);

// PUT /api/progress/:menteeId
router.put('/:menteeId', progressController.updateProgress);

module.exports = router;