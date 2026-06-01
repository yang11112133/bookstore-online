const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

// Người dùng xem sách
router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);

// Đánh giá sách
router.get('/:id/reviews', bookController.getBookReviews);
router.post('/:id/reviews', bookController.createBookReview);

// Admin quản lý sách
router.post('/', verifyToken, verifyAdmin, bookController.createBook);
router.put('/:id', verifyToken, verifyAdmin, bookController.updateBook);
router.delete('/:id', verifyToken, verifyAdmin, bookController.deleteBook);

module.exports = router;