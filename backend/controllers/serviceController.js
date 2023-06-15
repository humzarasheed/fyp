import Service from '../models/Service.js';
import asyncHandler from 'express-async-handler';

const getServices = asyncHandler(async (req, res) => {
    const services = await Service.find({});
    res.json(services);
});

const getServiceById = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);
    res.json(service);
});

export {
    getServices,
    getServiceById
}