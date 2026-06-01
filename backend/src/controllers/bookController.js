const db = require('../config/db');

exports.getBooks = async (req, res) => {
  try {
    const keyword = req.query.keyword || '';

    const [books] = await db.query(
      `SELECT * FROM books 
       WHERE title LIKE ? OR author LIKE ? OR category LIKE ?
       ORDER BY id DESC`,
      [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`]
    );

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy danh sách sách', error: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const [books] = await db.query('SELECT * FROM books WHERE id = ?', [req.params.id]);

    if (books.length === 0) {
      return res.status(404).json({ message: 'Không tìm thấy sách' });
    }

    res.json(books[0]);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy chi tiết sách', error: error.message });
  }
};

exports.createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      category,
      price,
      sale_price,
      description,
      image_url,
      stock,
      sold_quantity
    } = req.body;

    if (!title || !author || !category || !price) {
      return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin bắt buộc' });
    }

    await db.query(
      `INSERT INTO books 
       (title, author, category, price, sale_price, description, image_url, stock, sold_quantity)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        author,
        category,
        price,
        sale_price || null,
        description,
        image_url,
        Number(stock || 0),
        Number(sold_quantity || 0)
      ]
    );

    res.json({ message: 'Thêm sách thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi thêm sách', error: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const {
      title,
      author,
      category,
      price,
      sale_price,
      description,
      image_url,
      stock,
      sold_quantity
    } = req.body;

    await db.query(
      `UPDATE books 
       SET title = ?, 
           author = ?, 
           category = ?, 
           price = ?, 
           sale_price = ?, 
           description = ?, 
           image_url = ?,
           stock = ?,
           sold_quantity = ?
       WHERE id = ?`,
      [
        title,
        author,
        category,
        price,
        sale_price || null,
        description,
        image_url,
        Number(stock || 0),
        Number(sold_quantity || 0),
        req.params.id
      ]
    );

    res.json({ message: 'Cập nhật sách thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi cập nhật sách', error: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    await db.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    res.json({ message: 'Xóa sách thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi xóa sách', error: error.message });
  }
};

exports.getBookReviews = async (req, res) => {
  try {
    const { id } = req.params;

    const [reviews] = await db.query(
      `SELECT * FROM book_reviews
       WHERE book_id = ?
       ORDER BY created_at DESC`,
      [id]
    );

    res.json(reviews);
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy đánh giá',
      error: error.message
    });
  }
};

exports.createBookReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, rating, comment } = req.body;

    if (!full_name || !comment) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ thông tin'
      });
    }

    await db.query(
      `INSERT INTO book_reviews
       (book_id, full_name, rating, comment)
       VALUES (?, ?, ?, ?)`,
      [
        id,
        full_name,
        Number(rating || 5),
        comment
      ]
    );

    res.json({
      message: 'Đánh giá thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi gửi đánh giá',
      error: error.message
    });
  }
};