import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import connectDB from './config/db.js';
import services from './data/services.js'
// const services = require('./data/services');

const app = express();

dotenv.config();

connectDB();

app.get('/', (req, res) => {
    res.send('Api is running...');
});

app.get('/api/services', (req, res) => {
    res.json(services);
});

app.get('/api/service/:id', (req, res) => {
    const service = services.find((s) => s._id === req.params.id);
    res.json(service);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}...`.yellow.bold));