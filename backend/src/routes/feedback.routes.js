import { Router } from 'express';
import {
  createFeedback,
  listFeedback,
  deleteFeedback
} from '../controllers/feedback.controller.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// Public route
router.post('/', createFeedback);

// Admin routes
router.get('/', protect, admin, listFeedback);
router.delete('/:id', protect, admin, deleteFeedback);

export default router;

