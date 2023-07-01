import express from 'express';
import { getVehicleTypes } from '../controllers/vehicleTypesController.js';

const router = express.Router();

router.route('/').get(getVehicleTypes);

export default router;