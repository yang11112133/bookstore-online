const db = require('../config/db');

// Tạo đơn hàng
exports.createOrder = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const {
      customerName,
      phone,
      email,
      address,
      district,
      city,
      note,
      cartItems,
      voucherCode,
      shippingFee,
      totalAmount,
      paymentMethod,
      discountAmount,
      shippingDiscount
    } = req.body;

    if (!customerName || !phone || !address || !cartItems || cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: 'Thiếu thông tin đơn hàng' });
    }

    const userId = req.user?.id;

    if (!userId) {
      await connection.rollback();
      return res.status(401).json({ message: 'Bạn cần đăng nhập để đặt hàng' });
    }

    // Kiểm tra tồn kho
    for (const item of cartItems) {
      const bookId = item.book_id || item.id || item.productId;
      const quantity = Number(item.quantity || 1);

      const [books] = await connection.query(
        'SELECT id, title, stock FROM books WHERE id = ?',
        [bookId]
      );

      if (books.length === 0) {
        await connection.rollback();
        return res.status(404).json({
          message: `Không tìm thấy sách ID ${bookId}`
        });
      }

      const book = books[0];

      if (Number(book.stock) < quantity) {
        await connection.rollback();
        return res.status(400).json({
          message: `Sách "${book.title}" chỉ còn ${book.stock} sản phẩm`
        });
      }
    }

    const finalPaymentMethod = paymentMethod || 'cod';

    const paymentStatus = 'pending';

    const orderStatus = finalPaymentMethod === 'cod'
      ? 'pending'
      : 'waiting_payment';

    const [orderResult] = await connection.query(
      `INSERT INTO orders
  (
    user_id,
    customer_name,
    phone,
    email,
    address,
    district,
    city,
    note,
    cart_items,
    voucher_code,
    shipping_fee,
    discount_amount,
    shipping_discount,
    total_amount,
    payment_method,
    payment_status,
    status
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        customerName,
        phone,
        email || '',
        address,
        district || '',
        city || '',
        note || '',
        JSON.stringify(cartItems),
        voucherCode || '',
        Number(shippingFee || 0),
        Number(discountAmount || 0),
        Number(shippingDiscount || 0),
        Number(totalAmount || 0),
        finalPaymentMethod,
        paymentStatus,
        orderStatus
      ]
    );

    const orderId = orderResult.insertId;

    // Lưu chi tiết đơn hàng + trừ tồn kho
    for (const item of cartItems) {
      const bookId = item.book_id || item.id || item.productId;
      const quantity = Number(item.quantity || 1);
      const price = Number(item.sale_price || item.price || 0);

      await connection.query(
        `INSERT INTO order_items
        (order_id, book_id, quantity, price)
        VALUES (?, ?, ?, ?)`,
        [orderId, bookId, quantity, price]
      );

      await connection.query(
        `UPDATE books
         SET stock = stock - ?
         WHERE id = ?`,
        [quantity, bookId]
      );

      // Xóa sản phẩm đã đặt khỏi giỏ hàng
      await connection.query(
        `DELETE FROM cart_items
         WHERE user_id = ? AND book_id = ?`,
        [userId, bookId]
      );
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Đặt hàng thành công',
      orderId
    });
  } catch (err) {
    await connection.rollback();
    console.error('Create Order Error:', err);
    res.status(500).json({ message: err.message });
  } finally {
    connection.release();
  }
};

// Lấy chi tiết đơn hàng
exports.getOrderDetail = async (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.user?.id;

    if (!orderId) {
      return res.status(400).json({ message: 'Thiếu mã đơn hàng' });
    }

    const [orders] = await db.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [orderId, userId]
    );

    if (!orders.length) {
      return res.status(404).json({ message: 'Không tìm thấy đơn hàng' });
    }

    const order = orders[0];

    const [items] = await db.query(
      `SELECT 
        oi.id,
        oi.book_id,
        oi.quantity,
        oi.price,
        b.title,
        b.image_url,
        b.author,
        b.category
       FROM order_items oi
       LEFT JOIN books b ON oi.book_id = b.id
       WHERE oi.order_id = ?`,
      [orderId]
    );

    res.json({
      order,
      items
    });
  } catch (err) {
    console.error('Get Order Detail Error:', err);
    res.status(500).json({
      message: 'Lỗi lấy chi tiết đơn hàng',
      error: err.message
    });
  }
};

// Lấy danh sách đơn hàng của user
exports.getOrders = async (req, res) => {
  try {
    const userId = req.user?.id;

    const [rows] = await db.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.json({
      success: true,
      orders: rows
    });
  } catch (err) {
    console.error('Get Orders Error:', err);
    res.status(500).json({
      message: err.message
    });
  }
};

// Khách gửi yêu cầu xác nhận chuyển khoản
exports.markOrderPaidDemo = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const orderId = req.params.id;
    const userId = req.user?.id;

    const [orders] = await connection.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [orderId, userId]
    );

    if (!orders.length) {
      await connection.rollback();
      return res.status(404).json({
        message: 'Không tìm thấy đơn hàng'
      });
    }

    const order = orders[0];

    if (order.payment_status === 'paid') {
      await connection.rollback();
      return res.status(400).json({
        message: 'Đơn hàng này đã được thanh toán'
      });
    }

    if (order.payment_status === 'pending_confirm') {
      await connection.rollback();
      return res.status(400).json({
        message: 'Đơn hàng này đang chờ admin xác nhận thanh toán'
      });
    }

    if (order.status === 'cancelled') {
      await connection.rollback();
      return res.status(400).json({
        message: 'Đơn hàng này đã bị hủy'
      });
    }

    await connection.query(
      `UPDATE orders
       SET payment_status = 'pending_confirm',
           status = 'waiting_payment_confirm'
       WHERE id = ? AND user_id = ?`,
      [orderId, userId]
    );

    await connection.commit();

    res.json({
      success: true,
      message: 'Yêu cầu xác nhận thanh toán đã được gửi. Đơn hàng đang chờ admin kiểm tra.'
    });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({
      message: err.message
    });
  } finally {
    connection.release();
  }
};