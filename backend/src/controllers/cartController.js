const db = require('../config/db');

// === CART CONTROLLER ===
exports.getCart = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: 'Bạn cần đăng nhập để xem giỏ hàng' });
    }

    const [rows] = await db.query(
      `SELECT 
        ci.id,
        ci.quantity,
        b.id AS book_id,
        b.id AS productId,
        b.title,
        b.author,
        b.category,
        b.image_url,
        b.stock,
        b.sold_quantity,
        b.price AS original_price,
        COALESCE(b.sale_price, b.price) AS price
       FROM cart_items ci
       JOIN books b ON ci.book_id = b.id
       WHERE ci.user_id = ?`,
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi lấy giỏ hàng', error: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { productId, quantity } = req.body;
    const qty = Number(quantity) || 1;

    if (!userId) {
      return res.status(401).json({ message: 'Bạn cần đăng nhập để thêm vào giỏ hàng' });
    }

    if (!productId) {
      return res.status(400).json({ message: 'Thiếu productId' });
    }

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ message: 'Số lượng phải lớn hơn hoặc bằng 1' });
    }

    const [books] = await db.query(
      'SELECT id, title, stock FROM books WHERE id = ?',
      [productId]
    );

    if (books.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }

    const book = books[0];

    if (Number(book.stock || 0) <= 0) {
      return res.status(400).json({
        message: `Sách "${book.title}" đã hết hàng`
      });
    }

    const [existingItems] = await db.query(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND book_id = ?',
      [userId, productId]
    );

    const currentQty = existingItems.length ? Number(existingItems[0].quantity || 0) : 0;
    const newQty = currentQty + qty;

    if (newQty > Number(book.stock || 0)) {
      return res.status(400).json({
        message: `Sách "${book.title}" chỉ còn ${book.stock} sản phẩm`
      });
    }

    if (existingItems.length) {
      const item = existingItems[0];

      await db.query(
        'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
        [newQty, item.id, userId]
      );

      return res.json({ message: 'Cập nhật giỏ hàng thành công' });
    }

    await db.query(
      'INSERT INTO cart_items (user_id, book_id, quantity) VALUES (?, ?, ?)',
      [userId, productId, qty]
    );

    res.json({ message: 'Thêm sản phẩm vào giỏ hàng thành công' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi thêm giỏ hàng', error: err.message });
  }
};

exports.updateCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const cartItemId = req.params.id;
    const quantity = Number(req.body.quantity);

    if (!userId) {
      return res.status(401).json({ message: 'Bạn cần đăng nhập để cập nhật giỏ hàng' });
    }

    if (!cartItemId) {
      return res.status(400).json({ message: 'Thiếu cart item id' });
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: 'Số lượng phải là số nguyên lớn hơn hoặc bằng 1' });
    }

    const [items] = await db.query(
      `SELECT 
        ci.id,
        ci.quantity,
        b.title,
        b.stock
       FROM cart_items ci
       JOIN books b ON ci.book_id = b.id
       WHERE ci.id = ? AND ci.user_id = ?`,
      [cartItemId, userId]
    );

    if (items.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm trong giỏ hàng' });
    }

    const item = items[0];

    if (Number(item.stock || 0) <= 0) {
      return res.status(400).json({
        message: `Sách "${item.title}" đã hết hàng`
      });
    }

    if (quantity > Number(item.stock || 0)) {
      return res.status(400).json({
        message: `Sách "${item.title}" chỉ còn ${item.stock} sản phẩm`
      });
    }

    await db.query(
      'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
      [quantity, cartItemId, userId]
    );

    res.json({ message: 'Cập nhật giỏ hàng thành công' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi cập nhật giỏ hàng', error: err.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user?.id;
    const cartItemId = req.params.id;

    if (!userId) {
      return res.status(401).json({ message: 'Bạn cần đăng nhập để xóa sản phẩm' });
    }

    if (!cartItemId) {
      return res.status(400).json({ message: 'Thiếu cart item id' });
    }

    const [result] = await db.query(
      'DELETE FROM cart_items WHERE id = ? AND user_id = ?',
      [cartItemId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm trong giỏ hàng' });
    }

    res.json({ message: 'Xóa sản phẩm khỏi giỏ hàng thành công' });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi xóa sản phẩm', error: err.message });
  }
};