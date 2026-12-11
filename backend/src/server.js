const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = 5000;

const startServer = async() => {
    await connectDB();
    app.listen(PORT, () => {
    console.log(`CareerTrack server running on port ${PORT}`);
    });

};

startServer();
