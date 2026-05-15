import express from 'express';
import { shortlistCandidatesAI, generateInterviewQuestions } from '../controllers/aiController.js';

const router = express.Router();

router.post('/ai/shortlist', shortlistCandidatesAI);
router.post('/ai/questions', generateInterviewQuestions);

export default router;
