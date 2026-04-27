const Mentor = require('../models/Mentor');

// Get all mentors
exports.getMentors = async (req, res) => {
  try {
    const mentors = await Mentor.find().populate('userId', 'name email role');
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get mentor by ID
exports.getMentorById = async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.id).populate('userId', 'name email role');
    if (!mentor) {
      return res.status(404).json({ message: 'Mentor not found' });
    }
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new mentor
exports.createMentor = async (req, res) => {
  const mentor = new Mentor({
    userId: req.body.userId,
    skills: req.body.skills,
    experience: req.body.experience,
    availability: req.body.availability,
  });

  try {
    const newMentor = await mentor.save();
    res.status(201).json(newMentor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update mentor
exports.updateMentor = async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.id);
    if (!mentor) {
      return res.status(404).json({ message: 'Mentor not found' });
    }

    mentor.skills = req.body.skills || mentor.skills;
    mentor.experience = req.body.experience || mentor.experience;
    mentor.availability = req.body.availability || mentor.availability;

    const updatedMentor = await mentor.save();
    res.json(updatedMentor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete mentor
exports.deleteMentor = async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.id);
    if (!mentor) {
      return res.status(404).json({ message: 'Mentor not found' });
    }

    await mentor.remove();
    res.json({ message: 'Mentor deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};