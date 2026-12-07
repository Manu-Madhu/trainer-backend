const mongoose = require('mongoose');

const CATEGORIES = ['strength', 'cardio', 'high_reps', 'bodyweight', 'others'];
const UNITS = ['kg', 'lb', 'sec', 'min', 'reps'];

const personalRecordSchema = mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        category: { type: String, enum: CATEGORIES, default: 'strength' },
        name: { type: String, required: true, trim: true, maxlength: 80 },
        value: { type: Number, required: true, min: 0 },
        unit: { type: String, enum: UNITS, required: true },
        reps: { type: Number, min: 0 },
        sets: { type: Number, min: 0 },
        durationSec: { type: Number, min: 0 },
        date: { type: Date, required: true, default: Date.now },
    },
    { timestamps: true }
);

personalRecordSchema.index({ user: 1, date: -1 });

const PersonalRecord = mongoose.model('PersonalRecord', personalRecordSchema);

module.exports = PersonalRecord;
module.exports.CATEGORIES = CATEGORIES;
module.exports.UNITS = UNITS;
