const PersonalRecord = require('./personalRecord.model');

const toNum = (v) => (v === undefined || v === null || v === '' ? undefined : Number(v));

// @desc    Get the logged-in user's personal records (newest first)
// @route   GET /api/prs
// @access  Private
const getMyRecords = async (req, res) => {
    try {
        const records = await PersonalRecord.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a personal record
// @route   POST /api/prs
// @access  Private
const createRecord = async (req, res) => {
    try {
        const { category, name, value, unit, reps, sets, durationSec, date } = req.body;
        if (!name || !String(name).trim()) {
            return res.status(400).json({ message: 'Workout name is required' });
        }
        const numericValue = toNum(value);
        if (numericValue === undefined || Number.isNaN(numericValue) || numericValue < 0) {
            return res.status(400).json({ message: 'A valid value is required' });
        }
        const record = await PersonalRecord.create({
            user: req.user._id,
            category,
            name: String(name).trim(),
            value: numericValue,
            unit,
            reps: toNum(reps),
            sets: toNum(sets),
            durationSec: toNum(durationSec),
            date: date ? new Date(date) : new Date(),
        });
        res.status(201).json(record);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete one of the user's personal records
// @route   DELETE /api/prs/:id
// @access  Private
const deleteRecord = async (req, res) => {
    try {
        const deleted = await PersonalRecord.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!deleted) return res.status(404).json({ message: 'Record not found' });
        res.json({ message: 'Record deleted' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getMyRecords, createRecord, deleteRecord };
