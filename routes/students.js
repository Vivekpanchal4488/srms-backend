const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');

// ─── PUBLIC: Student checks their own result ───
// GET /api/students/:rollNumber
router.get('/:rollNumber', async (req, res) => {
    try {
        const student = await Student.findOne({ 
            rollNumber: req.params.rollNumber 
        });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// ─── PROTECTED: Admin only routes below ───

// GET /api/students  — get all students
router.get('/', auth, async (req, res) => {
    try {
        const students = await Student.find().sort({ date: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/students  — add new student
router.post('/', auth, async (req, res) => {
    try {
        const existing = await Student.findOne({ 
            rollNumber: req.body.rollNumber 
        });
        if (existing) {
            return res.status(400).json({ 
                message: 'Student with this roll number already exists' 
            });
        }
        const student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// PUT /api/students/:rollNumber  — update student
router.put('/:rollNumber', auth, async (req, res) => {
    try {
        const student = await Student.findOneAndUpdate(
            { rollNumber: req.params.rollNumber },
            req.body,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE /api/students/:rollNumber  — delete student
router.delete('/:rollNumber', auth, async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({ 
            rollNumber: req.params.rollNumber 
        });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;