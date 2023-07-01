import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import connectDB from './config/db.js';
import serviceRoutes from './routes/serviceRoutes.js';
import extrasRoutes from './routes/extrasRoutes.js';
import userRoutes from './routes/userRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import vehicleTypeRoutes from './routes/vehicleTypeRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

const app = express();
// to allow users send json data in request
app.use(express.json());

dotenv.config();
connectDB();

app.get('/', (req, res) => {
    res.send('Api is running...');
});

app.use('/api/services', serviceRoutes);
app.use('/api/extras', extrasRoutes);
app.use('/api/vehicle_types', vehicleTypeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/api/config/paypal', (req, res) => res.send(process.env.PAYPAL_CLIENT_ID));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}...`.yellow.bold));