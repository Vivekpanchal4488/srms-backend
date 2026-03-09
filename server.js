const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
    origin: '*' // during development — restrict this in production
}));
app.use(express.json());

// Routes
app.use('/api/students', require('./routes/students'));

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'SRMS Backend is running!' });
});

// Connect MongoDB then start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connected');
        app.listen(process.env.PORT, () => {
            console.log(`✅ Server running on http://localhost:${process.env.PORT}`);
        });
    })
    .catch(err => {
        console.log('❌ MongoDB connection error:', err);
    });