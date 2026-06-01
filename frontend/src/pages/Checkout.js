import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const cartItemsParam = params.get('cartItems');
  const cartItems = cartItemsParam ? JSON.parse(decodeURIComponent(cartItemsParam)) : [];
  const voucherCode = params.get('voucher') || '';
  const discount = Number(params.get('discount') || 0);
  const city = params.get('city') || 'Hanoi';
  const freeShipping = params.get('freeShipping') === 'true';
  const shippingDiscount = Number(params.get('shippingDiscount') || 0);
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    address: '',
    district: '',
    city,
    note: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const shippingFeeMap = {
    Hanoi: 20000,
    HCM: 25000,
    Danang: 15000,
    Other: 30000
  };

  const currentCity = form.city || city;
  const shippingFee = shippingFeeMap[currentCity] || 30000;

  const totalProducts = Array.isArray(cartItems)
    ? cartItems.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    )
    : 0;

  const actualShippingFee = freeShipping
    ? Math.max(shippingFee - shippingDiscount, 0)
    : shippingFee;

  const finalTotal = Math.max(totalProducts - discount + actualShippingFee, 0);

  const submit = async (e) => {
    e.preventDefault();

    if (!form.customerName || !form.phone || !form.address) {
      alert('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ');
      return;
    }

    if (!cartItems.length) {
      alert('Không có sản phẩm để đặt hàng');
      navigate('/cart');
      return;
    }

    setLoading(true);

    try {
      if (paymentMethod === 'cod') {
        await api.post('/orders', {
          ...form,
          cartItems,
          voucherCode,
          shippingFee: actualShippingFee,
          discountAmount: discount,
          shippingDiscount,
          totalAmount: finalTotal,
          paymentMethod: 'cod'
        });

        alert('Đặt hàng thành công!');
        navigate('/');
      } else if (paymentMethod === 'online') {
        const res = await api.post('/orders', {
          ...form,
          cartItems,
          voucherCode,
          shippingFee: actualShippingFee,
          discountAmount: discount,
          shippingDiscount,
          totalAmount: finalTotal,
          paymentMethod: 'online-demo'
        });

        const orderId = res.data.orderId;

        navigate(`/payment-demo?orderId=${orderId}&amount=${finalTotal}`);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Đặt hàng thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h1>Thanh toán đơn hàng</h1>

      <div className="checkout-layout">
        <form onSubmit={submit} className="checkout-form">
          <div className="checkout-card">
            <h2>Thông tin giao hàng</h2>

            <div className="checkout-grid">
              <input
                placeholder="Họ tên người nhận"
                value={form.customerName}
                onChange={e => setForm({ ...form, customerName: e.target.value })}
              />

              <input
                placeholder="Số điện thoại"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />

              <input
                placeholder="Email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />

              <input
                placeholder="Quận/Huyện"
                value={form.district}
                onChange={e => setForm({ ...form, district: e.target.value })}
              />
            </div>

            <input
              placeholder="Địa chỉ giao hàng cụ thể"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
            />

            <select
              value={form.city}
              onChange={e => setForm({ ...form, city: e.target.value })}
            >
              <option value="Hanoi">Hà Nội</option>
              <option value="HCM">Hồ Chí Minh</option>
              <option value="Danang">Đà Nẵng</option>
              <option value="Other">Khác</option>
            </select>

            <textarea
              placeholder="Ghi chú cho đơn hàng"
              value={form.note}
              onChange={e => setForm({ ...form, note: e.target.value })}
            />
          </div>

          <div className="checkout-card">
            <h2>Phương thức thanh toán</h2>

            <label className={paymentMethod === 'cod' ? 'payment-option active' : 'payment-option'}>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              <div>
                <strong>Thanh toán khi nhận hàng</strong>
                <p>Thanh toán bằng tiền mặt khi nhận được sách.</p>
              </div>
            </label>

            <label className={paymentMethod === 'online' ? 'payment-option active' : 'payment-option'}>
              <input
                type="radio"
                name="payment"
                value="online"
                checked={paymentMethod === 'online'}
                onChange={() => setPaymentMethod('online')}
              />
              <div>
                <strong>Thanh toán Online</strong>
                <p>Thanh toán Online thông qua tài khoản ngân hàng.</p>
              </div>
            </label>
          </div>

          <button type="submit" className="checkout-submit" disabled={loading}>
            {loading
              ? 'Đang xử lý...'
              : paymentMethod === 'cod'
                ? 'Xác nhận đặt hàng'
                : 'Thanh toán Online'}
          </button>
        </form>

        <aside className="checkout-summary">
          <div className="checkout-card">
            <h2>Đơn hàng của bạn</h2>

            <div className="checkout-items">
              {cartItems.map(item => (
                <div className="checkout-item" key={item.id}>
                  <img
                    src={getImageUrl(item.image_url)}
                    alt={item.title}
                    onError={(e) => {
                      e.currentTarget.src = '/images/banner_shop.jpg';
                    }}
                  />

                  <div>
                    <h4>{item.title}</h4>
                    <p>Số lượng: {item.quantity}</p>
                    <strong>
                      {(Number(item.price) * Number(item.quantity)).toLocaleString('vi-VN')} đ
                    </strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-price-box">
              <p>
                <span>Tạm tính</span>
                <strong>{totalProducts.toLocaleString('vi-VN')} đ</strong>
              </p>

              <p>
                <span>Voucher</span>
                <strong>-{discount.toLocaleString('vi-VN')} đ</strong>
              </p>

              {voucherCode && (
                <p>
                  <span>Mã giảm giá</span>
                  <strong>{voucherCode}</strong>
                </p>
              )}

              <p>
                <span>Phí vận chuyển</span>
                <strong>{actualShippingFee.toLocaleString('vi-VN')} đ</strong>
                {freeShipping && shippingDiscount > 0 && (
                  <p>
                    <span>Giảm phí vận chuyển</span>
                    <strong>-{shippingDiscount.toLocaleString('vi-VN')} đ</strong>
                  </p>
                )}
              </p>

              <hr />

              <p className="checkout-total">
                <span>Tổng thanh toán</span>
                <strong>{finalTotal.toLocaleString('vi-VN')} đ</strong>
              </p>
            </div>

            <div className="checkout-policy">
              <p>🚚 Giao hàng toàn quốc</p>
              <p>🔄 Hỗ trợ đổi trả trong 7 ngày</p>
              <p>🛡️ Cam kết sách chính hãng</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}