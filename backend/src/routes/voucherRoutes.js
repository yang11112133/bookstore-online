const express = require('express');
const router = express.Router();

const {
  getVouchers,
  getAllVouchersForAdmin,
  applyVoucher,
  createVoucher,
  updateVoucherStatus,
  deleteVoucher
} = require('../controllers/voucherController');

// User
router.get('/', getVouchers);
router.post('/apply', applyVoucher);

// Admin
router.get('/admin', getAllVouchersForAdmin);
router.post('/', createVoucher);
router.put('/:id/status', updateVoucherStatus);
router.delete('/:id', deleteVoucher);

module.exports = router;