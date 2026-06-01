import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import AiAdvisor from './AiAdvisor';

const categoryGroups = [
  {
    title: 'Sách trong nước',
    icon: '📚',
    keywords: ['Văn học', 'Lịch sử', 'Khoa học', 'Tâm lý học', 'Tiểu thuyết', 'Trinh thám', 'Tiểu sử - Hồi ký']
  },
  {
    title: 'Sách giáo khoa 2025',
    icon: '📘',
    keywords: ['Sách giáo khoa', 'Sách tham khảo', 'Luyện thi THPT Quốc Gia']
  },
  {
    title: 'Truyện tranh',
    icon: '🎨',
    keywords: ['Doraemon', 'Conan', 'One Piece', 'Naruto', 'Dragon Ball', 'Manga - Comic']
  },
  {
    title: 'Kinh tế - Quản trị',
    icon: '💼',
    keywords: ['Kinh tế - Tư duy', 'Marketing', 'Quản trị', 'Tài chính cá nhân', 'Khởi nghiệp']
  },
  {
    title: 'Sách thiếu nhi',
    icon: '🧸',
    keywords: ['Sách thiếu nhi', 'Nuôi dạy con']
  },
  {
    title: 'Sách kỹ năng',
    icon: '💡',
    keywords: ['Kỹ năng sống', 'Tâm lý - Kỹ năng sống']
  },
  {
    title: 'Top best seller',
    icon: '⭐',
    keywords: []
  }
];

export default function Home() {
  const [allBooks, setAllBooks] = useState([]);
  const [books, setBooks] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortType, setSortType] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();
  const booksPerPage = 8;

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const loadBooks = async () => {
    try {
      const res = await api.get(`/books?keyword=${keyword}`);

      const data = res.data.map(book => ({
        ...book,
        image_url: book.image_url || '/images/books/default-book.jpg',
        stock: Number(book.stock || 0),
        sold_quantity: Number(book.sold_quantity || 0)
      }));

      setAllBooks(data);
    } catch (error) {
      console.error('Lỗi tải danh sách sách:', error);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  useEffect(() => {
    let data = [...allBooks];

    if (activeCategory === 'Top best seller') {
      data = data
        .filter(book => Number(book.sold_quantity || 0) > 0)
        .sort((a, b) => Number(b.sold_quantity || 0) - Number(a.sold_quantity || 0));
    } else if (activeCategory !== 'Tất cả') {
      const selectedGroup = categoryGroups.find(group => group.title === activeCategory);

      if (selectedGroup) {
        data = data.filter(book =>
          selectedGroup.keywords.some(keyword =>
            book.category?.toLowerCase().includes(keyword.toLowerCase())
          )
        );
      }
    }

    if (priceFilter === 'under50') {
      data = data.filter(book => Number(book.sale_price || book.price) < 50000);
    } else if (priceFilter === '50to100') {
      data = data.filter(book => {
        const price = Number(book.sale_price || book.price);
        return price >= 50000 && price <= 100000;
      });
    } else if (priceFilter === 'over100') {
      data = data.filter(book => Number(book.sale_price || book.price) > 100000);
    }

    if (activeCategory !== 'Top best seller') {
      if (sortType === 'priceAsc') {
        data.sort((a, b) => Number(a.sale_price || a.price) - Number(b.sale_price || b.price));
      } else if (sortType === 'priceDesc') {
        data.sort((a, b) => Number(b.sale_price || b.price) - Number(a.sale_price || a.price));
      } else if (sortType === 'nameAsc') {
        data.sort((a, b) => a.title.localeCompare(b.title));
      } else {
        data.sort((a, b) => b.id - a.id);
      }
    }

    setBooks(data);
    setCurrentPage(1);
  }, [allBooks, activeCategory, priceFilter, sortType]);

  const handleSearch = () => {
    loadBooks();
    setCurrentPage(1);
  };

  const handleChooseCategory = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);

    setTimeout(() => {
      document.querySelector('.result-title')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const addToCart = async (book) => {
    const token = localStorage.getItem('token');

    if (Number(book.stock || 0) <= 0) {
      alert('Sách này hiện đã hết hàng');
      return;
    }

    if (!token) {
      alert('Vui lòng đăng nhập trước khi thêm giỏ hàng');
      return;
    }

    try {
      await api.post(
        '/cart',
        { productId: book.id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Đã thêm vào giỏ hàng');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Không thể thêm sản phẩm vào giỏ hàng');
    }
  };

  const totalPages = Math.ceil(books.length / booksPerPage);
  const startIndex = (currentPage - 1) * booksPerPage;
  const currentBooks = books.slice(startIndex, startIndex + booksPerPage);

  return (
    <div>
      <div className="search-box">
        <input
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          placeholder="Tìm theo tên sách, tác giả hoặc thể loại..."
        />
        <button onClick={handleSearch}>Tìm kiếm</button>
      </div>

      <section className="home-shop-layout">
        <aside className="home-category-menu">
          <div className="home-category-title">☰ DANH MỤC SÁCH</div>

          <button
            className={activeCategory === 'Tất cả' ? 'home-category-item active' : 'home-category-item'}
            onClick={() => handleChooseCategory('Tất cả')}
          >
            <span>🏠 Tất cả sách</span>
          </button>

          {categoryGroups.map(group => (
            <button
              key={group.title}
              className={activeCategory === group.title ? 'home-category-item active' : 'home-category-item'}
              onClick={() => handleChooseCategory(group.title)}
            >
              <span>{group.icon} {group.title}</span>
              <b>›</b>
            </button>
          ))}
        </aside>

        <div className="home-banner-area">
          <img src="/images/banner_shop.jpg" alt="Banner nhà sách" />
          <div className="home-banner-content">
            <h1>Bookstore AI</h1>
            <p>Tìm kiếm sách, đặt hàng và nhận gợi ý sách phù hợp với nhu cầu đọc của bạn.</p>
            <button onClick={() => window.scrollTo({ top: 620, behavior: 'smooth' })}>
              Khám phá ngay
            </button>
          </div>
        </div>
      </section>

      <div className="filter-bar">
        <div>
          <strong>Hiển thị:</strong> {books.length} sản phẩm
        </div>

        <div className="filter-actions">
          <select value={priceFilter} onChange={e => setPriceFilter(e.target.value)}>
            <option value="all">Tất cả mức giá</option>
            <option value="under50">Dưới 50.000đ</option>
            <option value="50to100">50.000đ - 100.000đ</option>
            <option value="over100">Trên 100.000đ</option>
          </select>

          <select value={sortType} onChange={e => setSortType(e.target.value)}>
            <option value="newest">Mới nhất</option>
            <option value="priceAsc">Giá thấp đến cao</option>
            <option value="priceDesc">Giá cao đến thấp</option>
            <option value="nameAsc">Tên A - Z</option>
          </select>
        </div>
      </div>

      <div className="result-title">
        <h2>{activeCategory === 'Tất cả' ? 'Tất cả sách' : activeCategory}</h2>
        <p>{books.length} sản phẩm</p>
      </div>

      <div className="book-grid">
        {currentBooks.map(book => (
          <div className="book-card" key={book.id}>
            <div className="book-img-wrap">
              {book.sale_price && <span className="book-badge sale">Giảm giá</span>}

              {Number(book.sold_quantity || 0) > 0 && (
                <span className="book-badge hot">Bán chạy</span>
              )}

              {Number(book.stock || 0) <= 0 && (
                <span className="book-badge out">Hết hàng</span>
              )}

              <img
                className="book-image"
                src={getImageUrl(book.image_url)}
                alt={book.title}
                onError={(e) => {
                  e.currentTarget.src = '/images/banner_shop.jpg';
                }}
              />
            </div>

            <h3>{book.title}</h3>
            <p>{book.author} • {book.category}</p>

            {Number(book.sold_quantity || 0) > 0 && (
              <p className="sold-text">Đã bán: {book.sold_quantity}</p>
            )}

            {Number(book.stock || 0) > 0 ? (
              <p className="stock-text">Còn lại: {book.stock}</p>
            ) : (
              <p className="stock-text out">Hết hàng</p>
            )}

            <p className="desc">{book.description}</p>

            <div className="book-bottom">
              {book.sale_price ? (
                <div>
                  <strong className="sale-price">
                    {Number(book.sale_price).toLocaleString('vi-VN')}đ
                  </strong>
                  <span className="old-price">
                    {Number(book.price).toLocaleString('vi-VN')}đ
                  </span>
                </div>
              ) : (
                <strong className="price">
                  {Number(book.price).toLocaleString('vi-VN')}đ
                </strong>
              )}

              <div className="book-actions">
                <button onClick={() => navigate(`/books/${book.id}`)}>
                  Xem chi tiết
                </button>

                <button
                  onClick={() => addToCart(book)}
                  disabled={Number(book.stock || 0) <= 0}
                >
                  {Number(book.stock || 0) > 0 ? 'Thêm vào giỏ' : 'Hết hàng'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '30px' }}>
          Không có sách phù hợp.
        </p>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Trước
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={currentPage === i + 1 ? 'active' : ''}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Sau
          </button>
        </div>
      )}

      <AiAdvisor />
    </div>
  );
}