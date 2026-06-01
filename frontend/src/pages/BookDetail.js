import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({
    full_name: '',
    rating: 5,
    comment: ''
  });

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  useEffect(() => {
    loadBook();
    loadReviews();
  }, [id]);

  const loadBook = async () => {
    try {
      const res = await api.get(`/books/${id}`);
      const data = res.data;

      const bookData = {
        ...data,
        image_url: data.image_url || '/images/books/default-book.jpg',
        stock: Number(data.stock || 0),
        sold_quantity: Number(data.sold_quantity || 0)
      };

      setBook(bookData);
      setMainImage(bookData.image_url);
    } catch (error) {
      console.error('Lỗi tải chi tiết sách:', error);

      try {
        const res = await api.get('/books');
        const found = res.data.find(item => String(item.id) === String(id));

        if (found) {
          const bookData = {
            ...found,
            image_url: found.image_url || '/images/books/default-book.jpg',
            stock: Number(found.stock || 0),
            sold_quantity: Number(found.sold_quantity || 0)
          };

          setBook(bookData);
          setMainImage(bookData.image_url);
        }
      } catch (err) {
        console.error('Lỗi fallback chi tiết sách:', err);
      }
    }
  };

  const loadReviews = async () => {
    try {
      const res = await api.get(`/books/${id}/reviews`);
      setReviews(res.data);
    } catch (error) {
      console.error('Lỗi tải đánh giá:', error);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();

    if (!reviewForm.full_name.trim() || !reviewForm.comment.trim()) {
      alert('Vui lòng nhập tên và nội dung đánh giá');
      return;
    }

    try {
      await api.post(`/books/${id}/reviews`, {
        full_name: reviewForm.full_name,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment
      });

      alert('Gửi đánh giá thành công');

      setReviewForm({
        full_name: '',
        rating: 5,
        comment: ''
      });

      loadReviews();
    } catch (error) {
      console.error('Lỗi gửi đánh giá:', error);
      alert(error.response?.data?.message || 'Không thể gửi đánh giá');
    }
  };

  const addToCart = async () => {
    const token = localStorage.getItem('token');

    if (Number(book.stock || 0) <= 0) {
      alert('Sách này hiện đã hết hàng');
      return false;
    }

    if (quantity > Number(book.stock || 0)) {
      alert(`Sách này chỉ còn ${book.stock} sản phẩm`);
      return false;
    }

    if (!token) {
      alert('Vui lòng đăng nhập trước khi thêm giỏ hàng');
      return false;
    }

    try {
      await api.post(
        '/cart',
        { productId: book.id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Đã thêm vào giỏ hàng');
      return true;
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Không thể thêm vào giỏ hàng');
      return false;
    }
  };

  const handleBuyNow = async () => {
    const ok = await addToCart();
    if (ok) navigate('/cart');
  };

  if (!book) {
    return (
      <div className="book-detail-page">
        <p>Đang tải chi tiết sách...</p>
      </div>
    );
  }

  const price = Number(book.sale_price || book.price || 0);
  const oldPrice = Number(book.price || 0);
  const discountPercent = book.sale_price
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;

  const averageRating = reviews.length > 0
    ? (
      reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length
    ).toFixed(1)
    : '5.0';

  const imageList = [
    book.image_url,
    book.image_url,
    book.image_url,
    book.image_url
  ];

  return (
    <div className="book-detail-page">
      <div className="book-detail-breadcrumb">
        <span onClick={() => navigate('/')} className="breadcrumb-link">Trang chủ</span>
        <span> › </span>
        <span>{book.category}</span>
        <span> › </span>
        <span>{book.title}</span>
      </div>

      <div className="book-detail-hero">
        <div className="book-detail-gallery">
          <div className="book-main-image-box">
            <img
              src={getImageUrl(mainImage)}
              alt={book.title}
              className="book-main-image"
              onError={(e) => {
                e.currentTarget.src = '/images/banner_shop.jpg';
              }}
            />
          </div>

          <div className="book-thumb-list">
            {imageList.map((img, index) => (
              <img
                key={index}
                src={getImageUrl(img)}
                alt={`thumb-${index}`}
                className={mainImage === img ? 'book-thumb active' : 'book-thumb'}
                onClick={() => setMainImage(img)}
                onError={(e) => {
                  e.currentTarget.src = '/images/banner_shop.jpg';
                }}
              />
            ))}
          </div>
        </div>

        <div className="book-detail-info">
          <h1>{book.title}</h1>

          <div className="book-detail-meta">
            <span>👤 {book.author}</span>
            <span>🏷️ {book.category}</span>
            <span>⭐ {averageRating}</span>
            <span>{reviews.length} đánh giá</span>
            <span>Đã bán {book.sold_quantity || 0}</span>
          </div>

          <div className="book-detail-price">
            <strong>{price.toLocaleString('vi-VN')}đ</strong>

            {book.sale_price && (
              <>
                <span>{oldPrice.toLocaleString('vi-VN')}đ</span>
                <b>-{discountPercent}%</b>
              </>
            )}
          </div>

          <div className="book-stock">
            {book.stock > 0 ? (
              <span className="in-stock">✅ Còn hàng ({book.stock} sản phẩm)</span>
            ) : (
              <span className="out-stock">❌ Hết hàng</span>
            )}
          </div>

          <div className="book-policy-box">
            <p>🚚 Miễn phí vận chuyển cho đơn hàng từ 300.000đ</p>
            <p>🔄 Đổi trả trong 7 ngày nếu lỗi của nhà sản xuất</p>
            <p>🛡️ Cam kết sách chính hãng 100%</p>
          </div>

          <div className="book-qty-row">
            <span>Số lượng:</span>

            <div className="qty-box">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                disabled={Number(book.stock || 0) <= 0}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                onClick={() => {
                  if (quantity >= Number(book.stock || 0)) {
                    alert(`Chỉ còn ${book.stock} sản phẩm`);
                    return;
                  }

                  setQuantity(prev => prev + 1);
                }}
                disabled={Number(book.stock || 0) <= 0}
              >
                +
              </button>
            </div>
          </div>

          <button
            className="detail-add-cart"
            onClick={addToCart}
            disabled={Number(book.stock || 0) <= 0}
          >
            {Number(book.stock || 0) > 0 ? '🛒 Thêm vào giỏ hàng' : '❌ Hết hàng'}
          </button>

          <button
            className="detail-buy-now"
            onClick={handleBuyNow}
            disabled={Number(book.stock || 0) <= 0}
          >
            {Number(book.stock || 0) > 0 ? '⚡ Mua ngay' : 'Không thể mua'}
          </button>

          <div className="detail-extra-actions">
            <button>♡ Yêu thích</button>
            <button>↗ Chia sẻ</button>
          </div>
        </div>
      </div>

      <div className="book-detail-tabs">
        <button
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Tổng quan
        </button>

        <button
          className={activeTab === 'detail' ? 'active' : ''}
          onClick={() => setActiveTab('detail')}
        >
          Thông tin chi tiết
        </button>

        <button
          className={activeTab === 'reviews' ? 'active' : ''}
          onClick={() => setActiveTab('reviews')}
        >
          Đánh giá
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="book-detail-section">
          <h2>Giới thiệu sách</h2>
          <p>{book.description}</p>

          <div className="book-detail-grid">
            <div className="book-highlight-box">
              <h3>Nội dung nổi bật</h3>
              <p>✅ Nội dung dễ hiểu, phù hợp với nhiều đối tượng độc giả.</p>
              <p>✅ Giúp người đọc mở rộng kiến thức và phát triển tư duy.</p>
              <p>✅ Phù hợp để đọc cá nhân, học tập hoặc làm quà tặng.</p>
            </div>

            <div className="book-highlight-box">
              <h3>Thông tin cơ bản</h3>
              <p><strong>Tác giả:</strong> {book.author}</p>
              <p><strong>Thể loại:</strong> {book.category}</p>
              <p><strong>Số lượng còn:</strong> {book.stock}</p>
              <p><strong>Đã bán:</strong> {book.sold_quantity || 0}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'detail' && (
        <div className="book-detail-section">
          <h2>Thông tin chi tiết</h2>

          <table className="book-info-table">
            <tbody>
              <tr>
                <td>Tên sách</td>
                <td>{book.title}</td>
              </tr>
              <tr>
                <td>Tác giả</td>
                <td>{book.author}</td>
              </tr>
              <tr>
                <td>Danh mục</td>
                <td>{book.category}</td>
              </tr>
              <tr>
                <td>Giá bán</td>
                <td>{price.toLocaleString('vi-VN')}đ</td>
              </tr>
              <tr>
                <td>Tồn kho</td>
                <td>{book.stock}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="book-detail-section">
          <h2>Khách hàng đánh giá</h2>

          <div className="review-summary">
            <div className="review-score">
              <strong>{averageRating}</strong>
              <span>/5</span>
              <p>{'⭐'.repeat(Math.round(Number(averageRating)))}</p>
              <small>{reviews.length} đánh giá</small>
            </div>

            <form className="review-form" onSubmit={submitReview}>
              <input
                placeholder="Tên của bạn"
                value={reviewForm.full_name}
                onChange={e => setReviewForm({ ...reviewForm, full_name: e.target.value })}
              />

              <select
                value={reviewForm.rating}
                onChange={e => setReviewForm({ ...reviewForm, rating: e.target.value })}
              >
                <option value="5">5 sao - Rất hài lòng</option>
                <option value="4">4 sao - Hài lòng</option>
                <option value="3">3 sao - Bình thường</option>
                <option value="2">2 sao - Chưa hài lòng</option>
                <option value="1">1 sao - Không hài lòng</option>
              </select>

              <textarea
                placeholder="Nhập nhận xét của bạn về quyển sách này..."
                value={reviewForm.comment}
                onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })}
              />

              <button type="submit">Gửi đánh giá</button>
            </form>
          </div>

          <div className="review-list">
            {reviews.length === 0 ? (
              <p>Chưa có đánh giá nào cho sách này.</p>
            ) : (
              reviews.map(review => (
                <div className="review-item" key={review.id}>
                  <div className="review-item-header">
                    <strong>{review.full_name}</strong>
                    <span>{'⭐'.repeat(Number(review.rating))}</span>
                  </div>

                  <p>{review.comment}</p>
                  <small>{new Date(review.created_at).toLocaleString('vi-VN')}</small>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}