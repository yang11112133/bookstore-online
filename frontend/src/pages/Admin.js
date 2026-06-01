import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Admin() {
  const [tab, setTab] = useState('dashboard');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [voucherPage, setVoucherPage] = useState(1);

  const [voucherForm, setVoucherForm] = useState({
    code: '',
    name: '',
    type: 'discount',
    discount_type: 'fixed',
    discount_amount: '',
    discount_percent: '',
    max_discount_amount: '',
    min_order_amount: '',
    start_date: '',
    expires_at: '',
    usage_limit: 100
  });
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [bookPage, setBookPage] = useState(1);
  const [userPage, setUserPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [reviewPage, setReviewPage] = useState(1);

  const itemsPerPage = 5;

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: '',
    price: '',
    sale_price: '',
    stock: '',
    sold_quantity: '',
    description: '',
    image_url: ''
  });

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const formatMoney = (value) => {
    return Number(value || 0).toLocaleString('vi-VN') + 'đ';
  };

  const formatDateTime = (value) => {
    if (!value) return '-';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStatusText = (status) => {
    const map = {
      pending: 'Chờ xác nhận',
      waiting_payment: 'Chờ thanh toán',
      waiting_payment_confirm: 'Chờ xác nhận CK',
      confirmed: 'Đã xác nhận',
      paid: 'Đã thanh toán',
      shipping: 'Đang giao',
      completed: 'Hoàn thành',
      cancelled: 'Đã hủy'
    };

    return map[status] || status || 'Chờ xác nhận';
  };

  const getPaymentText = (status) => {
    const map = {
      pending: 'Chưa thanh toán',
      pending_confirm: 'Chờ admin xác nhận',
      paid: 'Đã thanh toán',
      cancelled: 'Đã hủy'
    };

    return map[status] || status || 'Chưa thanh toán';
  };

  const getPaymentMethodText = (method) => {
    if (method === 'cod') return 'COD';
    return 'Thanh toán Online';
  };

  const loadBooks = async () => {
    const res = await api.get('/books');
    setBooks(res.data);
  };

  const loadUsers = async () => {
    const res = await api.get('/admin/users');
    setUsers(res.data);
  };

  const loadOrders = async () => {
    const res = await api.get('/admin/orders');
    setOrders(res.data);
  };

  const loadReviews = async () => {
    const res = await api.get('/admin/reviews');
    setReviews(res.data);
  };
  const loadVouchers = async () => {
    const res = await api.get('/vouchers/admin');
    setVouchers(res.data);
  };
  useEffect(() => {
    loadBooks();
    loadUsers();
    loadOrders();
    loadReviews();
    loadVouchers();
  }, []);

  const resetForm = () => {
    setForm({
      title: '',
      author: '',
      category: '',
      price: '',
      sale_price: '',
      stock: '',
      sold_quantity: '',
      description: '',
      image_url: ''
    });

    setEditingBook(null);
    setShowForm(false);
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const saveBook = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price || 0),
      sale_price: form.sale_price ? Number(form.sale_price) : null,
      stock: Number(form.stock || 0),
      sold_quantity: Number(form.sold_quantity || 0)
    };

    if (editingBook) {
      await api.put(`/books/${editingBook}`, payload);
      alert('Cập nhật sách thành công');
    } else {
      await api.post('/books', payload);
      alert('Thêm sách thành công');
    }

    resetForm();
    await loadBooks();
  };

  const uploadBookImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);

    try {
      const res = await api.post('/admin/upload-book-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setForm(prev => ({
        ...prev,
        image_url: res.data.image_url
      }));

      alert('Upload ảnh thành công');
    } catch (error) {
      alert(error.response?.data?.message || 'Upload ảnh thất bại');
    } finally {
      setUploading(false);
    }
  };

  const startEditBook = (book) => {
    setEditingBook(book.id);
    setShowForm(true);

    setForm({
      title: book.title || '',
      author: book.author || '',
      category: book.category || '',
      price: book.price || '',
      sale_price: book.sale_price || '',
      stock: book.stock || 0,
      sold_quantity: book.sold_quantity || 0,
      description: book.description || '',
      image_url: book.image_url || ''
    });
  };

  const deleteBook = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa sách này?')) return;

    try {
      await api.delete(`/books/${id}`);
      await loadBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể xóa sách');
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}/status`, { status });

      alert('Cập nhật trạng thái đơn hàng thành công');

      await loadOrders();
      await loadBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể cập nhật trạng thái');
    }
  };

  const confirmPayment = async (id) => {
    if (!window.confirm('Xác nhận đã nhận tiền cho đơn hàng này?')) return;

    try {
      await api.put(`/admin/orders/${id}/confirm-payment`);

      alert('Đã xác nhận thanh toán');

      await loadOrders();
      await loadBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể xác nhận thanh toán');
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa đánh giá này?')) return;

    try {
      await api.delete(`/admin/reviews/${id}`);
      await loadReviews();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể xóa đánh giá');
    }
  };
  const saveVoucher = async (e) => {
    e.preventDefault();

    try {
      await api.post('/vouchers', voucherForm);

      alert('Tạo voucher thành công');

      setVoucherForm({
        code: '',
        name: '',
        type: 'discount',
        discount_type: 'fixed',
        discount_amount: '',
        discount_percent: '',
        max_discount_amount: '',
        min_order_amount: '',
        start_date: '',
        expires_at: '',
        usage_limit: 100
      });

      loadVouchers();
    } catch (error) {
      alert(error.response?.data?.message || 'Lỗi tạo voucher');
    }
  };

  const deleteVoucher = async (id) => {
    if (!window.confirm('Xóa voucher này?')) return;

    try {
      await api.delete(`/vouchers/${id}`);
      loadVouchers();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể xóa');
    }
  };

  const toggleVoucherStatus = async (voucher) => {
    try {
      await api.put(`/vouchers/${voucher.id}/status`, {
        is_active: voucher.is_active ? 0 : 1
      });

      loadVouchers();
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể cập nhật');
    }
  };
  const paginate = (data, page) => {
    const start = (page - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  };

  const totalRevenue = orders
    .filter(order =>
      order.payment_status === 'paid' &&
      ['paid', 'shipping', 'completed'].includes(order.status)
    )
    .reduce((sum, order) => sum + Number(order.total_amount || 0), 0);

  const pendingOrders = orders.filter(order =>
    ['pending', 'waiting_payment', 'waiting_payment_confirm'].includes(order.status)
  ).length;

  const waitingPaymentConfirm = orders.filter(
    order => order.payment_status === 'pending_confirm'
  ).length;

  const totalStock = books.reduce((sum, book) => sum + Number(book.stock || 0), 0);
  const totalSold = books.reduce((sum, book) => sum + Number(book.sold_quantity || 0), 0);

  const Pagination = ({ totalItems, currentPage, setCurrentPage }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) return null;

    return (
      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
          Trước
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? 'active-page' : ''}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
          Sau
        </button>
      </div>
    );
  };

  return (
    <div className="admin-page">
      <h1>Trang quản trị hệ thống</h1>

      <div className="admin-tabs">
        <button onClick={() => setTab('dashboard')} className={tab === 'dashboard' ? 'active' : ''}>Dashboard</button>
        <button onClick={() => setTab('books')} className={tab === 'books' ? 'active' : ''}>Quản lý sách</button>
        <button onClick={() => setTab('users')} className={tab === 'users' ? 'active' : ''}>Quản lý khách hàng</button>
        <button onClick={() => setTab('orders')} className={tab === 'orders' ? 'active' : ''}>Quản lý đơn hàng</button>
        <button onClick={() => setTab('reviews')} className={tab === 'reviews' ? 'active' : ''}>Quản lý đánh giá</button>
        <button onClick={() => setTab('vouchers')} className={tab === 'vouchers' ? 'active' : ''}>Quản lý voucher</button>
      </div>

      {tab === 'dashboard' && (
        <section className="dashboard-section">
          <h2>Tổng quan hệ thống</h2>

          <div className="dashboard-cards">
            <div className="dashboard-card" onClick={() => setTab('books')}><h3>Tổng số sách</h3><p>{books.length}</p></div>
            <div className="dashboard-card" onClick={() => setTab('books')}><h3>Tổng tồn kho</h3><p>{totalStock}</p></div>
            <div className="dashboard-card" onClick={() => setTab('books')}><h3>Đã bán</h3><p>{totalSold}</p></div>
            <div className="dashboard-card" onClick={() => setTab('users')}><h3>Khách hàng</h3><p>{users.length}</p></div>
            <div className="dashboard-card" onClick={() => setTab('orders')}><h3>Đơn hàng</h3><p>{orders.length}</p></div>
            <div className="dashboard-card" onClick={() => setTab('orders')}><h3>Doanh thu</h3><p>{formatMoney(totalRevenue)}</p></div>
            <div className="dashboard-card" onClick={() => setTab('orders')}><h3>Đơn chờ xử lý</h3><p>{pendingOrders}</p></div>
            <div className="dashboard-card" onClick={() => setTab('orders')}><h3>Chờ xác nhận CK</h3><p>{waitingPaymentConfirm}</p></div>
            <div className="dashboard-card" onClick={() => setTab('reviews')}><h3>Đánh giá</h3><p>{reviews.length}</p></div>
          </div>

          <h2>Đơn hàng gần đây</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Khách hàng</th>
                <th>Email</th>
                <th>Tổng tiền</th>
                <th>Thanh toán</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
              </tr>
            </thead>

            <tbody>
              {orders.slice(0, 5).map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.full_name || order.customer_name}</td>
                  <td>{order.email}</td>
                  <td>{formatMoney(order.total_amount)}</td>
                  <td>{getPaymentText(order.payment_status)}</td>
                  <td>{getStatusText(order.status)}</td>
                  <td>{formatDateTime(order.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === 'books' && (
        <section>
          <div className="admin-title-row">
            <h2>Danh sách sách</h2>
            <button onClick={openAddForm}>+ Thêm sách mới</button>
          </div>

          {showForm && (
            <form onSubmit={saveBook} className="admin-form">
              <h2>{editingBook ? 'Cập nhật thông tin sách' : 'Thêm sách mới'}</h2>

              <input placeholder="Tên sách" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <input placeholder="Tác giả" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />
              <input placeholder="Thể loại" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
              <input placeholder="Giá bán" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
              <input placeholder="Giá sale" type="number" value={form.sale_price} onChange={e => setForm({ ...form, sale_price: e.target.value })} />
              <input placeholder="Số lượng tồn kho" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
              <input placeholder="Số lượng đã bán" type="number" value={form.sold_quantity} onChange={e => setForm({ ...form, sold_quantity: e.target.value })} />

              <div className="admin-upload-box">
                <label>Ảnh sách:</label>
                <input type="file" accept="image/*" onChange={uploadBookImage} />
                {uploading && <p>Đang upload ảnh...</p>}
              </div>

              <input
                placeholder="Link ảnh"
                value={form.image_url}
                onChange={e => setForm({ ...form, image_url: e.target.value })}
              />

              <textarea
                placeholder="Mô tả sách"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />

              {form.image_url && (
                <img src={getImageUrl(form.image_url)} alt="Xem trước ảnh sách" className="admin-img" />
              )}

              <button type="submit">{editingBook ? 'Cập nhật sách' : 'Lưu sách'}</button>
              <button type="button" onClick={resetForm}>Hủy</button>
            </form>
          )}

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Ảnh</th>
                <th>Tên sách</th>
                <th>Tác giả</th>
                <th>Thể loại</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th>Đã bán</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {paginate(books, bookPage).map(book => (
                <tr key={book.id}>
                  <td>{book.id}</td>
                  <td><img src={getImageUrl(book.image_url)} alt={book.title} className="admin-img" /></td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{formatMoney(book.price)}</td>
                  <td>{Number(book.stock || 0)}</td>
                  <td>{Number(book.sold_quantity || 0)}</td>
                  <td>
                    <button onClick={() => startEditBook(book)}>Sửa</button>
                    <button onClick={() => deleteBook(book.id)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination totalItems={books.length} currentPage={bookPage} setCurrentPage={setBookPage} />
        </section>
      )}

      {tab === 'users' && (
        <section>
          <h2>Thông tin khách hàng</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Vai trò</th>
                <th>Số đơn hàng</th>
                <th>Tổng đã mua</th>
                <th>Địa chỉ gần nhất</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>

            <tbody>
              {paginate(users, userPage).map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.full_name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.order_count}</td>
                  <td>{formatMoney(user.total_spent)}</td>
                  <td>{user.latest_address || 'Chưa có địa chỉ'}</td>
                  <td>{formatDateTime(user.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination totalItems={users.length} currentPage={userPage} setCurrentPage={setUserPage} />
        </section>
      )}

      {tab === 'orders' && (
        <section>
          <h2>Danh sách đơn hàng</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Khách hàng</th>
                <th>Email</th>
                <th>Địa chỉ giao hàng</th>
                <th>Tổng tiền</th>
                <th>Phương thức</th>
                <th>Thanh toán</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
                <th>Ngày đặt</th>
              </tr>
            </thead>

            <tbody>
              {paginate(orders, orderPage).map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.full_name || order.customer_name}</td>
                  <td>{order.email}</td>
                  <td>{order.shipping_address || order.address || 'Chưa có địa chỉ'}</td>
                  <td>{formatMoney(order.total_amount)}</td>
                  <td>{getPaymentMethodText(order.payment_method)}</td>
                  <td>{getPaymentText(order.payment_status)}</td>
                  <td>
                    <select
                      value={order.status || 'pending'}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="pending">Chờ xác nhận</option>
                      <option value="waiting_payment">Chờ thanh toán</option>
                      <option value="waiting_payment_confirm">Chờ xác nhận CK</option>
                      <option value="confirmed">Đã xác nhận</option>
                      <option value="paid">Đã thanh toán</option>
                      <option value="shipping">Đang giao</option>
                      <option value="completed">Hoàn thành</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                  </td>
                  <td>
                    {order.payment_status === 'pending_confirm' ? (
                      <button
                        className="confirm-payment-btn"
                        onClick={() => confirmPayment(order.id)}
                      >
                        Xác nhận tiền
                      </button>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td>{formatDateTime(order.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination totalItems={orders.length} currentPage={orderPage} setCurrentPage={setOrderPage} />
        </section>
      )}
      {tab === 'vouchers' && (
        <section>

          <h2>Quản lý Voucher</h2>

          <form onSubmit={saveVoucher} className="admin-form">

            <input
              placeholder="Mã voucher"
              value={voucherForm.code}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  code: e.target.value
                })
              }
            />

            <input
              placeholder="Tên voucher"
              value={voucherForm.name}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  name: e.target.value
                })
              }
            />

            <select
              value={voucherForm.discount_type}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  discount_type: e.target.value
                })
              }
            >
              <option value="fixed">Giảm cố định</option>
              <option value="percent">Giảm %</option>
              <option value="free_shipping">Free Ship</option>
            </select>

            <input
              type="number"
              placeholder="Giảm tiền"
              value={voucherForm.discount_amount}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  discount_amount: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="% giảm"
              value={voucherForm.discount_percent}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  discount_percent: e.target.value
                })
              }
            />

            <input
              type="number"
              placeholder="Đơn tối thiểu"
              value={voucherForm.min_order_amount}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  min_order_amount: e.target.value
                })
              }
            />

            <input
              type="date"
              value={voucherForm.expires_at}
              onChange={(e) =>
                setVoucherForm({
                  ...voucherForm,
                  expires_at: e.target.value
                })
              }
            />

            <button type="submit">
              Tạo Voucher
            </button>

          </form>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Mã</th>
                <th>Tên</th>
                <th>Giảm</th>
                <th>Đơn tối thiểu</th>
                <th>Hết hạn</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {paginate(vouchers, voucherPage).map(voucher => (
                <tr key={voucher.id}>
                  <td>{voucher.id}</td>
                  <td>{voucher.code}</td>
                  <td>{voucher.name}</td>

                  <td>
                    {voucher.discount_type === 'percent'
                      ? `${voucher.discount_percent}%`
                      : formatMoney(voucher.discount_amount)}
                  </td>

                  <td>
                    {formatMoney(voucher.min_order_amount)}
                  </td>

                  <td>
                    {voucher.expires_at}
                  </td>

                  <td>
                    {voucher.is_active ? 'Đang bật' : 'Đã tắt'}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        toggleVoucherStatus(voucher)
                      }
                    >
                      {voucher.is_active ? 'Tắt' : 'Bật'}
                    </button>

                    <button
                      onClick={() =>
                        deleteVoucher(voucher.id)
                      }
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </section>
      )}
      {tab === 'reviews' && (
        <section>
          <h2>Quản lý đánh giá khách hàng</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Sách</th>
                <th>Khách hàng</th>
                <th>Số sao</th>
                <th>Bình luận</th>
                <th>Ngày tạo</th>
                <th>Thao tác</th>
              </tr>
            </thead>

            <tbody>
              {paginate(reviews, reviewPage).map(review => (
                <tr key={review.id}>
                  <td>{review.id}</td>
                  <td>{review.book_title || `Sách ID ${review.book_id}`}</td>
                  <td>{review.full_name}</td>
                  <td>{'⭐'.repeat(Number(review.rating || 0))}</td>
                  <td>{review.comment}</td>
                  <td>{formatDateTime(review.created_at)}</td>
                  <td>
                    <button onClick={() => deleteReview(review.id)}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {reviews.length === 0 && <p>Chưa có đánh giá nào.</p>}

          <Pagination totalItems={reviews.length} currentPage={reviewPage} setCurrentPage={setReviewPage} />
        </section>
      )}
    </div>
  );
}