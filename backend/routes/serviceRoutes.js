import express from 'express';
import { getServiceById, getServicePrice, getServices } from '../controllers/serviceController.js';

const router = express.Router();

router.route('/').get(getServices);
router.route('/:id').get(getServiceById);
router.route('/service-price').get(getServicePrice);

export default router;