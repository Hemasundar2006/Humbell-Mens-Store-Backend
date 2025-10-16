import asyncHandler from '../utils/asyncHandler.js';
import Feedback from '../models/Feedback.js';

/**
 * @desc    Create new feedback
 * @route   POST /api/feedback
 * @access  Public
 */
export const createFeedback = asyncHandler(async (req, res) => {
  const { name, email, rating, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }

  const feedback = await Feedback.create({
    name,
    email,
    rating: rating || 5,
    message
  });

  res.status(201).json(feedback);
});

/**
 * @desc    Get all feedback
 * @route   GET /api/feedback
 * @access  Private/Admin
 */
export const listFeedback = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const total = await Feedback.countDocuments();
  const feedback = await Feedback.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);

  res.json({
    feedback,
    page,
    pages: Math.ceil(total / limit),
    total
  });
});

/**
 * @desc    Delete feedback
 * @route   DELETE /api/feedback/:id
 * @access  Private/Admin
 */
export const deleteFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.findById(req.params.id);

  if (!feedback) {
    res.status(404);
    throw new Error('Feedback not found');
  }

  await Feedback.findByIdAndDelete(req.params.id);

  res.json({ message: 'Feedback deleted successfully' });
});

