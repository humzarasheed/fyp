import asyncHandler from 'express-async-handler';
import VehicleType from '../models/VehicleType.js';

const getVehicleTypes = asyncHandler(async (req, res) => {
    const vehicle_types = await VehicleType.find({});
    res.json(vehicle_types);
});

export {
    getVehicleTypes
}