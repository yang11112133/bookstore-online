const express = require('express');
const router = express.Router();

const multer = require('multer');
const path = require('path');
const fs = require('fs');

const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

const {
  getUsers,
  getOrders,
  updateOrderStatus,
  confirmPayment,
  getReviews,
  deleteReview
} = require('../controllers/adminController');

const uploadDir = path.join(__dirname, '../public/images/books');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `book-${Date.now()}${ext}`);
  }
});

const upload = multer({ storage });

router.get('/users', verifyToken, verifyAdmin, getUsers);

router.get('/orders', verifyToken, verifyAdmin, getOrders);

router.put('/orders/:id/status', verifyToken, verifyAdmin, updateOrderStatus);

router.put('/orders/:id/confirm-payment', verifyToken, verifyAdmin, confirmPayment);

router.get('/reviews', verifyToken, verifyAdmin, getReviews);

router.delete('/reviews/:id', verifyToken, verifyAdmin, deleteReview);

router.post(
  '/upload-book-image',
  verifyToken,
  verifyAdmin,
  upload.single('image'),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        message: 'Chưa chọn ảnh'
      });
    }

    res.json({
      image_url: `/images/books/${req.file.filename}`
    });
  }
);

module.exports = router;