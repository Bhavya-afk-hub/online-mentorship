const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/sessions
router.get('/', sessionController.getSessions);

// GET /api/sessions/:id
router.get('/:id', sessionController.getSessionById);

// POST /api/sessions/book (protected)
router.post('/book', authMiddleware, sessionController.bookSession);

// POST /api/sessions
router.post('/', sessionController.createSession);

// PUT /api/sessions/:id
router.put('/:id', sessionController.updateSession);

// DELETE /api/sessions/:id
router.delete('/:id', sessionController.deleteSession);

module.exports = router;