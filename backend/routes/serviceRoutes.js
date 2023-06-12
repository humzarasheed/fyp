import express from 'express';
import Service from '../models/Service.js';
import asyncHandler from 'express-async-handler';

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
    const services = await Service.find({});
    res.json(services);
}));

router.get('/:id', asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id);
    res.json(service);
}));

export default router;