const router = require('express').Router();

const {
  createOrder,
  getOrders,
  getOrderDetail,
  markOrderPaidDemo
} = require('../controllers/orderController');

const { auth } = require('../middleware/auth');

router.post('/', auth, createOrder);
router.get('/', auth, getOrders);
router.get('/:id', auth, getOrderDetail);

router.put('/:id/pay-demo', auth, markOrderPaidDemo);

module.exports = router;