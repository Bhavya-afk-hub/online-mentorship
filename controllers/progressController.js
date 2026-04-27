const Progress = require('../models/Progress');

// Get progress by mentee ID
exports.getProgressByMentee = async (req, res) => {
  try {
    const progress = await Progress.findOne({ menteeId: req.params.menteeId }).populate('menteeId', 'name email');
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found for this mentee' });
    }
    res.json(progress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update progress
exports.updateProgress = async (req, res) => {
  try {
    const { tasks, status, remarks } = req.body;
    let progress = await Progress.findOne({ menteeId: req.params.menteeId });

    if (!progress) {
      // Create new progress if not exists
      progress = new Progress({
        menteeId: req.params.menteeId,
        tasks,
        status,
        remarks,
      });
    } else {
      // Update existing
      progress.tasks = tasks || progress.tasks;
      progress.status = status || progress.status;
      progress.remarks = remarks !== undefined ? remarks : progress.remarks;
    }

    const updatedProgress = await progress.save();
    res.json(updatedProgress);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};