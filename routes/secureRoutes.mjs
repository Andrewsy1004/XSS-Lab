import express from 'express';

import { renderSecurePage } from '../controllers/pageController.mjs';
import { clearAll, postMessageSecure } from '../controllers/msgController.mjs';


const router = express.Router();

router.get('/', renderSecurePage); 
router.post('/msg-seguro', postMessageSecure);
router.get('/clear', clearAll);

export default router;
