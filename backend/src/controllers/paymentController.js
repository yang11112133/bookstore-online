const crypto = require('crypto');
const moment = require('moment');
const qs = require('qs');
const db = require('../config/db');

function sortObject(obj) {
  const sorted = {};
  const keys = Object.keys(obj).sort();
  keys.forEach((key) => {
    sorted[key] = encodeURIComponent(obj[key]).replace(/%20/g, '+');
  });
  return sorted;
}

// Tạo link thanh toán VNPay
exports.createVnpayPayment = async (req, res) => {
  try {
    const { amount, orderId, city, voucherCode, cartItems } = req.body;

    if (!amount || !orderId || !city || !cartItems) {
      return res.status(400).json({ message: 'Thiếu thông tin thanh toán' });
    }

    // Tính phí ship
    const shippingFees = { Hanoi: 20000, HCM: 25000, Danang: 15000, Other: 30000 };
    const shippingFee = shippingFees[city] || shippingFees.Other;

    // Lấy giá trị voucher
    let discount = 0;
    if (voucherCode) {
      const voucher = await db.query('SELECT * FROM vouchers WHERE code = ?', [voucherCode]);
      if (voucher.length > 0) discount = Number(voucher[0].discount_amount);
    }

    const totalAmount = amount + shippingFee - discount;

    // Thông tin VNPay
    const tmnCode = process.env.VNP_TMN_CODE;
    const secretKey = process.env.VNP_HASH_SECRET;
    const vnpUrl = process.env.VNP_URL;
    const returnUrl = process.env.VNP_RETURN_URL;
    const createDate = moment(new Date()).format('YYYYMMDDHHmmss');
    const ipAddr =
      req.headers['x-forwarded-for'] || req.connection.remoteAddress || req.socket.remoteAddress || '127.0.0.1';

    // Lưu đơn hàng pending vào database trước khi thanh toán
    await db.query(
      'INSERT INTO orders (id, cart_items, amount, shipping_fee, voucher_code, discount, city, payment_status, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [orderId, JSON.stringify(cartItems), amount, shippingFee, voucherCode || '', discount, city, 'pending', '']
    );

    let vnp_Params = {
      vnp_Version: '2.1.0',
      vnp_Command: 'pay',
      vnp_TmnCode: tmnCode,
      vnp_Locale: 'vn',
      vnp_CurrCode: 'VND',
      vnp_TxnRef: orderId,
      vnp_OrderInfo: `Thanh toan don hang ${orderId}`,
      vnp_OrderType: 'other',
      vnp_Amount: totalAmount * 100,
      vnp_ReturnUrl: returnUrl,
      vnp_IpAddr: ipAddr,
      vnp_CreateDate: createDate,
      vnp_City: city,
      vnp_Voucher: voucherCode || ''
    };

    vnp_Params = sortObject(vnp_Params);

    const signData = qs.stringify(vnp_Params, { encode: false });
    const hmac = crypto.createHmac('sha512', secretKey);
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
    vnp_Params.vnp_SecureHash = signed;

    const paymentUrl = vnpUrl + '?' + qs.stringify(vnp_Params, { encode: false });
    res.json({ paymentUrl });

  } catch (error) {
    res.status(500).json({ message: 'Lỗi tạo thanh toán VNPay', error: error.message });
  }
};

// Xử lý callback từ VNPay
exports.vnpayReturn = async (req, res) => {
  try {
    const vnp_Params = req.query;
    const secureHash = vnp_Params.vnp_SecureHash;
    delete vnp_Params.vnp_SecureHash;
    delete vnp_Params.vnp_SecureHashType;

    const secretKey = process.env.VNP_HASH_SECRET;
    const sortedParams = sortObject(vnp_Params);
    const signData = qs.stringify(sortedParams, { encode: false });
    const hmac = crypto.createHmac('sha512', secretKey);
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

    if (secureHash === signed) {
      const orderId = vnp_Params.vnp_TxnRef;
      const responseCode = vnp_Params.vnp_ResponseCode;

      if (responseCode === '00') {
        // Thanh toán thành công -> cập nhật đơn hàng
        await db.query(
          'UPDATE orders SET payment_status = ?, payment_method = ? WHERE id = ?',
          ['paid', 'vnpay', orderId]
        );

        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
        const redirectUrl = `${frontendUrl}/vnpay-result?orderId=${encodeURIComponent(orderId)}&success=1`;
        return res.redirect(redirectUrl);
      }

      // Thanh toán thất bại hoặc hủy
      await db.query(
        'UPDATE orders SET payment_status = ? WHERE id = ?',
        ['failed', orderId]
      );

      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      const redirectUrl = `${frontendUrl}/vnpay-result?orderId=${encodeURIComponent(orderId)}&success=0`;
      return res.redirect(redirectUrl);
    }

    res.status(400).json({ success: false, message: 'Sai chữ ký thanh toán' });

  } catch (error) {
    res.status(500).json({ message: 'Lỗi xử lý kết quả thanh toán', error: error.message });
  }
};