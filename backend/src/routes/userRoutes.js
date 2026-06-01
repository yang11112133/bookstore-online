const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/profile', verifyToken, async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, full_name, email, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy thông tin tài khoản',
      error: error.message
    });
  }
});

router.get('/my-orders', verifyToken, async (req, res) => {
  try {
    const [orders] = await pool.query(`
      SELECT 
        id,
        address,
        total_amount,
        status,
        created_at
      FROM orders
      WHERE user_id = ?
      ORDER BY id DESC
    `, [req.user.id]);

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách đơn hàng',
      error: error.message
    });
  }
});

module.exports = router;