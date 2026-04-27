const Session = require('../models/Session');

// Get all sessions
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find()
      .populate('mentorId', 'name email')
      .populate('menteeId', 'name email');
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get session by ID
exports.getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id)
      .populate('mentorId', 'name email')
      .populate('menteeId', 'name email');
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Book a new session
exports.bookSession = async (req, res) => {
  const { mentorId, date, time } = req.body;
  const menteeId = req.user.userId;

  const session = new Session({
    mentorId,
    menteeId,
    date,
    time,
    status: 'scheduled',
  });

  try {
    const newSession = await session.save();
    const populatedSession = await Session.findById(newSession._id)
      .populate('mentorId', 'name email')
      .populate('menteeId', 'name email');
    res.status(201).json(populatedSession);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Create a new session (admin or general)
exports.createSession = async (req, res) => {
  const session = new Session({
    mentorId: req.body.mentorId,
    menteeId: req.body.menteeId,
    date: req.body.date,
    time: req.body.time,
    status: req.body.status,
  });

  try {
    const newSession = await session.save();
    res.status(201).json(newSession);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update session
exports.updateSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.date = req.body.date || session.date;
    session.time = req.body.time || session.time;
    session.status = req.body.status || session.status;

    const updatedSession = await session.save();
    res.json(updatedSession);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete session
exports.deleteSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    await session.remove();
    res.json({ message: 'Session deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};