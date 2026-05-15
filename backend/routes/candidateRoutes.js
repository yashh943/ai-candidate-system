import express from 'express';
import {
  createCandidate,
  getCandidates,
  updateCandidate,
  deleteCandidate,
  matchCandidates,
  saveCandidate,
  getSavedCandidates
} from '../controllers/candidateController.js';

const router = express.Router();

router.post('/candidates', createCandidate);
router.get('/candidates', getCandidates);
router.put('/candidates/:id', updateCandidate);
router.delete('/candidates/:id', deleteCandidate);

router.post('/match', matchCandidates);

router.post('/save/:id', saveCandidate);
router.get('/saved', getSavedCandidates);

export default router;
