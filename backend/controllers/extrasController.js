import Extra from '../models/Extra.js';
import asyncHandler from 'express-async-handler';

const getExtras = asyncHandler(async (req, res) => {
    const extras = await Extra.find({});
    res.json(extras);
});

export {
    getExtras
}