import Service from '../models/Service.js';
import asyncHandler from 'express-async-handler';
import ServicePrice from '../models/ServicePrice.js';

const getServices = asyncHandler(async (req, res) => {
    const services = await Service.find({});
    res.json(services);
});

const getServiceById = asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);
    res.json(service);
});

const getServicePrice = asyncHandler(async (req, res) => {
    const price = await ServicePrice.getServicePrice(req.body.service_id, req.body.vehicle_id);
    res.json(price);
});

export {
    getServices,
    getServiceById,
    getServicePrice
}