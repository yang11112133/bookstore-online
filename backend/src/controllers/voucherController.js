const db = require('../config/db');

exports.getVouchers = async (req, res) => {
  try {
    const [vouchers] = await db.query(`
      SELECT *
      FROM vouchers
      ORDER BY id DESC
    `);

    res.json(vouchers);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách voucher',
      error: error.message
    });
  }
};
exports.getAllVouchersForAdmin = async (req, res) => {
  try {
    const [vouchers] = await db.query(`
      SELECT *
      FROM vouchers
      ORDER BY id DESC
    `);

    res.json(vouchers);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách voucher admin',
      error: error.message
    });
  }
};
exports.createVoucher = async (req, res) => {
  try {
    const {
      code,
      name,
      type,
      discount_type,
      discount_amount,
      discount_percent,
      max_discount_amount,
      min_order_amount,
      start_date,
      expires_at,
      usage_limit
    } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({ message: 'Vui lòng nhập mã voucher' });
    }

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Vui lòng nhập tên voucher' });
    }

    const voucherCode = code.trim().toUpperCase();
    const voucherName = name.trim();

    const [exists] = await db.query(
      'SELECT id FROM vouchers WHERE UPPER(code) = ? LIMIT 1',
      [voucherCode]
    );

    if (exists.length) {
      return res.status(400).json({ message: 'Mã voucher đã tồn tại' });
    }

    await db.query(
      `
      INSERT INTO vouchers (
        code, name, type, discount_amount, min_order_amount,
        expires_at, is_active, discount_type, discount_percent,
        max_discount_amount, start_date, usage_limit, used_count
      )
      VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, 0)
      `,
      [
        voucherCode,
        voucherName,
        type || 'discount',
        Number(discount_amount || 0),
        Number(min_order_amount || 0),
        expires_at || null,
        discount_type || 'fixed',
        Number(discount_percent || 0),
        Number(max_discount_amount || 0),
        start_date || null,
        Number(usage_limit || 100)
      ]
    );

    res.json({
      success: true,
      message: 'Tạo voucher thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi tạo voucher',
      error: error.message
    });
  }
};

exports.updateVoucherStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    await db.query(
      'UPDATE vouchers SET is_active = ? WHERE id = ?',
      [Number(is_active) === 1 ? 1 : 0, id]
    );

    res.json({
      success: true,
      message: 'Cập nhật trạng thái thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật voucher',
      error: error.message
    });
  }
};

exports.deleteVoucher = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM vouchers WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Xóa voucher thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa voucher',
      error: error.message
    });
  }
};

exports.applyVoucher = async (req, res) => {
  try {
    const { code, total, shippingFee } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({
        message: 'Vui lòng nhập mã voucher'
      });
    }

    const orderTotal = Number(total || 0);
    const shipFee = Number(shippingFee || 0);
    const voucherCode = code.trim().toUpperCase();

    if (orderTotal <= 0) {
      return res.status(400).json({
        message: 'Đơn hàng chưa có sản phẩm để áp dụng voucher'
      });
    }

    const [rows] = await db.query(
      `
      SELECT *
      FROM vouchers
      WHERE UPPER(code) = ?
      LIMIT 1
      `,
      [voucherCode]
    );

    if (!rows.length) {
      return res.status(404).json({
        message: 'Mã voucher không tồn tại'
      });
    }

    const voucher = rows[0];
    const now = new Date();

    if (Number(voucher.is_active) !== 1) {
      return res.status(400).json({
        message: 'Voucher hiện không còn hoạt động'
      });
    }

    if (voucher.start_date) {
      const startDate = new Date(voucher.start_date);

      if (startDate > now) {
        return res.status(400).json({
          message: 'Voucher chưa đến thời gian sử dụng'
        });
      }
    }

    if (voucher.expires_at) {
      const expiresAt = new Date(voucher.expires_at);
      expiresAt.setHours(23, 59, 59, 999);

      if (expiresAt < now) {
        return res.status(400).json({
          message: 'Voucher đã hết hạn'
        });
      }
    }

    if (Number(voucher.used_count || 0) >= Number(voucher.usage_limit || 0)) {
      return res.status(400).json({
        message: 'Voucher đã hết lượt sử dụng'
      });
    }

    const minOrderAmount = Number(voucher.min_order_amount || 0);

    if (orderTotal < minOrderAmount) {
      return res.status(400).json({
        message: `Đơn hàng tối thiểu phải từ ${minOrderAmount.toLocaleString('vi-VN')}đ`
      });
    }

    let discount = 0;
    let freeShipping = false;
    let shippingDiscount = 0;

    const discountType = voucher.discount_type || 'fixed';
    const voucherType = voucher.type || 'discount';

    if (discountType === 'fixed' && voucherType !== 'shipping') {
      discount = Number(voucher.discount_amount || 0);
    }

    if (discountType === 'percent') {
      const percent = Number(voucher.discount_percent || 0);
      const maxDiscount = Number(voucher.max_discount_amount || 0);

      discount = orderTotal * percent / 100;

      if (maxDiscount > 0) {
        discount = Math.min(discount, maxDiscount);
      }
    }

    if (discountType === 'free_shipping' || voucherType === 'shipping') {
      freeShipping = true;

      const maxShipDiscount =
        Number(voucher.max_discount_amount || 0) > 0
          ? Number(voucher.max_discount_amount || 0)
          : Number(voucher.discount_amount || 0);

      shippingDiscount =
        maxShipDiscount > 0
          ? Math.min(shipFee, maxShipDiscount)
          : shipFee;
    }

    discount = Math.min(discount, orderTotal);
    shippingDiscount = Math.min(shippingDiscount, shipFee);

    return res.json({
      success: true,
      message: 'Áp dụng voucher thành công',
      voucherCode: voucher.code,
      discount,
      freeShipping,
      shippingDiscount,
      voucher: {
        id: voucher.id,
        code: voucher.code,
        name: voucher.name,
        type: voucher.type,
        discount_type: voucher.discount_type,
        discount_amount: voucher.discount_amount,
        discount_percent: voucher.discount_percent,
        max_discount_amount: voucher.max_discount_amount,
        min_order_amount: voucher.min_order_amount,
        expires_at: voucher.expires_at
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Lỗi áp dụng voucher',
      error: error.message
    });
  }
};