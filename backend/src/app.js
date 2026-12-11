const express = require('express');
const app = express();
const applicationRoutes = require('./routes/applicationRoutes');
app.use(express.json());

app.get('/', (req, res) => {
    res.send('CareerTrack API is running!');
});
app.use('/api/applications', applicationRoutes);
module.exports = app;