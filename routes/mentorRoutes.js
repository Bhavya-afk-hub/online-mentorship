const express = require('express');
const router = express.Router();
const mentorController = require('../controllers/mentorController');

// GET /api/mentors
router.get('/', mentorController.getMentors);

// GET /api/mentors/:id
router.get('/:id', mentorController.getMentorById);

// POST /api/mentors
router.post('/', mentorController.createMentor);

// PUT /api/mentors/:id
router.put('/:id', mentorController.updateMentor);

// DELETE /api/mentors/:id
router.delete('/:id', mentorController.deleteMentor);

module.exports = router;