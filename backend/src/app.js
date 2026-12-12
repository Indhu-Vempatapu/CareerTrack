
const express = require('express');
const cors = require('cors');

const app = express();

// Allow requests from React frontend
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Middleware to parse incoming JSON data
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('CareerTrack API is running!');
});

// Application routes
const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/applications', applicationRoutes);

module.exports = app;