import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const formatMoney = (value) => {
    return Number(value || 0).toLocaleString('vi-VN') + ' đ';
  };

  const formatDateTime = (value) => {
    if (!value) return '-';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusText = (status) => {
    const statusMap = {
      pending: 'Chờ xác nhận',
      waiting_payment: 'Chờ thanh toán',
      waiting_payment_confirm: 'Chờ xác nhận chuyển khoản',
      confirmed: 'Đã xác nhận',
      paid: 'Đã thanh toán',
      shipping: 'Đang giao hàng',
      completed: 'Hoàn thành',
      cancelled: 'Đã hủy'
    };

    return statusMap[status] || status || 'Chờ xác nhận';
  };

  const getPaymentText = (status) => {
    const paymentMap = {
      pending: 'Chưa thanh toán',
      pending_confirm: 'Chờ admin xác nhận',
      paid: 'Đã thanh toán',
      cancelled: 'Đã hủy'
    };

    return paymentMap[status] || status || 'Chưa thanh toán';
  };

  const getPaymentMethodText = (method) => {
    if (method === 'cod') return 'Thanh toán khi nhận hàng';
    if (method === 'online-demo') return 'Thanh toán Online';
    if (method === 'online') return 'Thanh toán Online';
    return method || '-';
  };

  useEffect(() => {
    const loadOrderDetail = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrder(res.data.order);
        setItems(res.data.items || []);
      } catch (error) {
        alert(error.response?.data?.message || 'Không lấy được chi tiết đơn hàng');
      }
    };

    loadOrderDetail();
  }, [id]);

  if (!order) {
    return <p className="empty-text">Đang tải chi tiết đơn hàng...</p>;
  }

  return (
    <div className="order-detail-page">
      <div className="order-detail-top">
        <div>
          <p className="order-detail-label">Chi tiết đơn hàng</p>
          <h1>Đơn hàng #{order.id}</h1>
          <p className="order-detail-date">
            Ngày đặt: {formatDateTime(order.created_at)}
          </p>
        </div>

        <Link to="/account" className="order-back-btn">
          ← Quay lại tài khoản
        </Link>
      </div>

      <div className="order-status-card">
        <div>
          <span className={`status ${order.status}`}>
            {getStatusText(order.status)}
          </span>
          <h3>Trạng thái đơn hàng</h3>
          <p>
            Đơn hàng của bạn hiện đang ở trạng thái:
            <strong> {getStatusText(order.status)}</strong>
          </p>
        </div>

        <div>
          <span className={`status ${order.payment_status}`}>
            {getPaymentText(order.payment_status)}
          </span>
          <h3>Trạng thái thanh toán</h3>
          <p>
            Phương thức:
            <strong> {getPaymentMethodText(order.payment_method)}</strong>
          </p>
        </div>
      </div>

      <div className="order-detail-grid">
        <div className="order-card">
          <h2>Thông tin giao hàng</h2>

          <div className="order-info-row">
            <span>Người nhận</span>
            <strong>{order.customer_name || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Số điện thoại</span>
            <strong>{order.phone || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Email</span>
            <strong>{order.email || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Địa chỉ</span>
            <strong>{order.address || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Quận/Huyện</span>
            <strong>{order.district || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Thành phố</span>
            <strong>{order.city || '-'}</strong>
          </div>
        </div>

        <div className="order-card">
          <h2>Thông tin thanh toán</h2>

          <div className="order-info-row">
            <span>Phương thức</span>
            <strong>{getPaymentMethodText(order.payment_method)}</strong>
          </div>

          <div className="order-info-row">
            <span>Thanh toán</span>
            <strong>{getPaymentText(order.payment_status)}</strong>
          </div>

          <div className="order-info-row">
            <span>Mã voucher</span>
            <strong>{order.voucher_code || '-'}</strong>
          </div>

          <div className="order-info-row">
            <span>Phí vận chuyển</span>
            <strong>{formatMoney(order.shipping_fee)}</strong>
          </div>

          <div className="order-info-row">
            <span>Giảm giá</span>
            <strong>-{formatMoney(order.discount_amount)}</strong>
          </div>

          <div className="order-info-row">
            <span>Giảm phí ship</span>
            <strong>-{formatMoney(order.shipping_discount)}</strong>
          </div>

          <div className="order-total-row">
            <span>Tổng thanh toán</span>
            <strong>{formatMoney(order.total_amount)}</strong>
          </div>
        </div>
      </div>

      <div className="order-card order-products-card">
        <h2>Sản phẩm trong đơn hàng</h2>

        {items.length === 0 ? (
          <p>Không có sản phẩm trong đơn hàng.</p>
        ) : (
          <div className="order-product-list">
            {items.map(item => (
              <div className="order-product-item" key={item.id}>
                <img
                  src={getImageUrl(item.image_url)}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.src = '/images/banner_shop.jpg';
                  }}
                />

                <div className="order-product-main">
                  <h4>{item.title}</h4>
                  <p>Tác giả: {item.author || '-'}</p>
                  <p>Danh mục: {item.category || '-'}</p>
                </div>

                <div className="order-product-meta">
                  <span>Số lượng</span>
                  <strong>{item.quantity}</strong>
                </div>

                <div className="order-product-meta">
                  <span>Đơn giá</span>
                  <strong>{formatMoney(item.price)}</strong>
                </div>

                <div className="order-product-total">
                  <span>Thành tiền</span>
                  <strong>
                    {formatMoney(Number(item.price || 0) * Number(item.quantity || 0))}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}