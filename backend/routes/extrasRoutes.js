import express from 'express';
import { getExtras } from '../controllers/extrasController.js';

const router = express.Router();

router.route('/').get(getExtras);

export default router;