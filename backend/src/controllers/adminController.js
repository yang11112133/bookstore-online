const db = require('../config/db');

exports.getUsers = async (req, res) => {
  try {
    const [users] = await db.query(`
      SELECT 
        users.id,
        users.full_name,
        users.email,
        users.role,
        users.created_at,
        COUNT(orders.id) AS order_count,
        COALESCE(SUM(orders.total_amount), 0) AS total_spent,
        MAX(orders.address) AS latest_address
      FROM users
      LEFT JOIN orders ON users.id = orders.user_id
      GROUP BY users.id
      ORDER BY users.id DESC
    `);

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách khách hàng',
      error: error.message
    });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const [orders] = await db.query(`
      SELECT 
        orders.id,
        orders.user_id,
        users.full_name,
        users.email,
        orders.customer_name,
        orders.phone,
        orders.address AS shipping_address,
        orders.district,
        orders.city,
        orders.total_amount,
        orders.shipping_fee,
        orders.payment_method,
        orders.payment_status,
        orders.status,
        orders.created_at
      FROM orders
      LEFT JOIN users ON orders.user_id = users.id
      ORDER BY orders.id DESC
    `);

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách đơn hàng',
      error: error.message
    });
  }
};

exports.updateOrderStatus = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = [
      'pending',
      'waiting_payment',
      'waiting_payment_confirm',
      'confirmed',
      'paid',
      'shipping',
      'completed',
      'cancelled'
    ];

    if (!allowedStatus.includes(status)) {
      await connection.rollback();
      return res.status(400).json({
        message: 'Trạng thái đơn hàng không hợp lệ'
      });
    }

    const [orders] = await connection.query(
      'SELECT status, payment_status FROM orders WHERE id = ?',
      [id]
    );

    if (!orders.length) {
      await connection.rollback();
      return res.status(404).json({
        message: 'Không tìm thấy đơn hàng'
      });
    }

    const oldStatus = orders[0].status;
    let paymentStatus = orders[0].payment_status;

    if (status === 'paid' || status === 'completed') {
      paymentStatus = 'paid';
    }

    if (status === 'cancelled') {
      paymentStatus = 'cancelled';
    }

    await connection.query(
      `
      UPDATE orders
      SET status = ?, payment_status = ?
      WHERE id = ?
      `,
      [status, paymentStatus, id]
    );

    const wasSold = ['paid', 'completed'].includes(oldStatus);
    const isSold = ['paid', 'completed'].includes(status);

    if (!wasSold && isSold) {
      const [items] = await connection.query(
        'SELECT book_id, quantity FROM order_items WHERE order_id = ?',
        [id]
      );

      for (const item of items) {
        await connection.query(
          `
          UPDATE books
          SET sold_quantity = sold_quantity + ?
          WHERE id = ?
          `,
          [Number(item.quantity || 0), item.book_id]
        );
      }
    }

    await connection.commit();

    res.json({
      success: true,
      message: 'Cập nhật trạng thái đơn hàng thành công'
    });
  } catch (error) {
    await connection.rollback();

    res.status(500).json({
      message: 'Lỗi cập nhật trạng thái đơn hàng',
      error: error.message
    });
  } finally {
    connection.release();
  }
};

exports.confirmPayment = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { id } = req.params;

    const [orders] = await connection.query(
      'SELECT * FROM orders WHERE id = ?',
      [id]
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

    if (order.status === 'cancelled') {
      await connection.rollback();
      return res.status(400).json({
        message: 'Không thể xác nhận thanh toán cho đơn hàng đã hủy'
      });
    }

    const [items] = await connection.query(
      'SELECT book_id, quantity FROM order_items WHERE order_id = ?',
      [id]
    );

    for (const item of items) {
      await connection.query(
        `
        UPDATE books
        SET sold_quantity = sold_quantity + ?
        WHERE id = ?
        `,
        [Number(item.quantity || 0), item.book_id]
      );
    }

    await connection.query(
      `
      UPDATE orders
      SET payment_status = 'paid',
          status = 'paid'
      WHERE id = ?
      `,
      [id]
    );

    await connection.commit();

    res.json({
      success: true,
      message: 'Đã xác nhận thanh toán thành công'
    });
  } catch (error) {
    await connection.rollback();

    res.status(500).json({
      message: 'Lỗi xác nhận thanh toán',
      error: error.message
    });
  } finally {
    connection.release();
  }
};

exports.getReviews = async (req, res) => {
  try {
    const [reviews] = await db.query(`
      SELECT 
        book_reviews.id,
        book_reviews.book_id,
        book_reviews.full_name,
        book_reviews.rating,
        book_reviews.comment,
        book_reviews.created_at,
        books.title AS book_title
      FROM book_reviews
      LEFT JOIN books ON book_reviews.book_id = books.id
      ORDER BY book_reviews.id DESC
    `);

    res.json(reviews);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách đánh giá',
      error: error.message
    });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM book_reviews WHERE id = ?', [id]);

    res.json({
      success: true,
      message: 'Xóa đánh giá thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa đánh giá',
      error: error.message
    });
  }
};