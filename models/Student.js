const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    name:  { type: String, required: true },
    marks: { type: Number, required: true, min: 0, max: 100 },
    grade: { type: String, required: true }
});

const studentSchema = new mongoose.Schema({
    rollNumber: { type: String, required: true, unique: true, trim: true },
    name:       { type: String, required: true, trim: true },
    className:  { type: String, required: true },
    grade:      { type: String, required: true },
    percentage: { type: String },
    status:     { type: String, enum: ['Pass', 'Fail'] },
    subjects:   [subjectSchema],
    date:       { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);