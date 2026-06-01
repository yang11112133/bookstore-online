import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Account() {
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 5;

  const formatDateTime = (value) => {
    if (!value) return '-';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  useEffect(() => {
    loadAccount();
  }, []);

  const loadAccount = async () => {
    try {
      const profileRes = await api.get('/users/profile');
      const ordersRes = await api.get('/users/my-orders');

      setProfile(profileRes.data);

      const orderData = Array.isArray(ordersRes.data)
        ? ordersRes.data
        : ordersRes.data.orders || [];

      setOrders(orderData);
    } catch (error) {
      console.error('Lỗi tải tài khoản:', error);
      setOrders([]);
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      pending: 'Chờ xác nhận',
      confirmed: 'Đã xác nhận',
      paid: 'Đã thanh toán',
      shipping: 'Đang giao',
      completed: 'Hoàn thành',
      cancelled: 'Đã hủy'
    };

    return statusMap[status] || 'Chờ xác nhận';
  };

  const getStatusClass = (status) => {
    const classMap = {
      pending: 'status pending',
      confirmed: 'status confirmed',
      paid: 'status paid',
      shipping: 'status shipping',
      completed: 'status completed',
      cancelled: 'status cancelled'
    };

    return classMap[status] || 'status pending';
  };

  const totalSpent = orders
    .filter(order => ['paid', 'shipping', 'completed'].includes(order.status))
    .reduce((sum, order) => sum + Number(order.total_amount || 0), 0);

  const totalPages = Math.ceil(orders.length / ordersPerPage);
  const startIndex = (currentPage - 1) * ordersPerPage;
  const currentOrders = orders.slice(startIndex, startIndex + ordersPerPage);

  return (
    <div className="account-page">
      <div className="account-header">
        <h1>Tài khoản của tôi</h1>
        <p>Quản lý thông tin cá nhân và theo dõi đơn hàng đã đặt.</p>
      </div>

      {profile && (
        <div className="account-overview">
          <div className="account-info-card">
            <h2>Thông tin tài khoản</h2>

            <p>
              <strong>Họ tên:</strong>
              <span>{profile.full_name}</span>
            </p>

            <p>
              <strong>Email:</strong>
              <span>{profile.email}</span>
            </p>

            <p>
              <strong>Ngày tạo:</strong>
              <span>{formatDateTime(profile.created_at)}</span>
            </p>
          </div>

          <div className="account-stat-card">
            <h3>Tổng đơn hàng</h3>
            <p>{orders.length}</p>
          </div>

          <div className="account-stat-card">
            <h3>Tổng đã mua</h3>
            <p>{totalSpent.toLocaleString('vi-VN')}đ</p>
          </div>
        </div>
      )}

      <div className="account-orders-section">
        <div className="account-section-title">
          <h2>Lịch sử đơn hàng</h2>
          <span>{orders.length} đơn hàng</span>
        </div>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <p>Bạn chưa có đơn hàng nào.</p>
            <Link to="/" className="btn-detail">
              Tiếp tục mua sách
            </Link>
          </div>
        ) : (
          <>
            <table className="account-orders-table">
              <thead>
                <tr>
                  <th>Mã đơn</th>
                  <th>Địa chỉ giao hàng</th>
                  <th>Tổng tiền</th>
                  <th>Thanh toán</th>
                  <th>Trạng thái</th>
                  <th>Ngày đặt</th>
                  <th>Chi tiết</th>
                </tr>
              </thead>

              <tbody>
                {currentOrders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>

                    <td>
                      {order.address || order.shipping_address || 'Chưa có địa chỉ'}
                    </td>

                    <td>
                      {Number(order.total_amount || 0).toLocaleString('vi-VN')}đ
                    </td>

                    <td>
                      {order.payment_method === 'cod'
                        ? 'COD'
                        : order.payment_method === 'vnpay-demo'
                          ? 'VNPay Demo'
                          : order.payment_method || '-'}
                    </td>

                    <td>
                      <span className={getStatusClass(order.status)}>
                        {getStatusText(order.status)}
                      </span>
                    </td>

                    <td>{formatDateTime(order.created_at)}</td>

                    <td>
                      <Link to={`/orders/${order.id}`} className="btn-detail">
                        Xem chi tiết
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Trước
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index + 1}
                    className={currentPage === index + 1 ? 'active' : ''}
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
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
          </>
        )}
      </div>
    </div>
  );
}