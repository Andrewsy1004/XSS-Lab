import express from 'express';

import { renderVulnerablePage } from '../controllers/pageController.mjs';
import { postMessageVulnerable } from '../controllers/msgController.mjs';


const router = express.Router();

router.get('/', renderVulnerablePage); 
router.post('/msg-vulnerable', postMessageVulnerable);

export default router;
