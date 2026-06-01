import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [showVouchers, setShowVouchers] = useState(false);

  const [voucherCode, setVoucherCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [freeShipping, setFreeShipping] = useState(false);
  const [shippingDiscount, setShippingDiscount] = useState(0);
  const [appliedVoucher, setAppliedVoucher] = useState(null);

  const [city, setCity] = useState('Hanoi');

  const navigate = useNavigate();

  const formatMoney = (value) => {
    return Number(value || 0).toLocaleString('vi-VN') + ' đ';
  };

  const formatDate = (value) => {
    if (!value) return 'Không giới hạn';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString('vi-VN');
  };

  const getImageUrl = (url) => {
    if (!url) return '/images/books/default-book.jpg';
    if (url.startsWith('http')) return url;
    return `http://localhost:5000${url}`;
  };

  const getShippingFee = (cityValue) => {
    const shippingFees = {
      Hanoi: 20000,
      HCM: 25000,
      Danang: 15000,
      Other: 30000
    };

    return shippingFees[cityValue] || shippingFees.Other;
  };

  const selectedCartItems = items.filter(item =>
    selectedItems.includes(item.id)
  );

  const total = selectedCartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const shippingFee = getShippingFee(city);

  const actualShippingFee = freeShipping
    ? Math.max(shippingFee - shippingDiscount, 0)
    : shippingFee;

  const finalTotal = Math.max(total - discount + actualShippingFee, 0);

  const hasSelectedOutOfStock = selectedCartItems.some(
    item => Number(item.stock || 0) <= 0
  );

  const hasSelectedInvalidQuantity = selectedCartItems.some(
    item => Number(item.quantity || 0) > Number(item.stock || 0)
  );

  const resetVoucher = () => {
    setVoucherCode('');
    setDiscount(0);
    setFreeShipping(false);
    setShippingDiscount(0);
    setAppliedVoucher(null);
  };

  const load = async () => {
    try {
      const token = localStorage.getItem('token');

      const cartRes = await api.get('/cart', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const cartData = cartRes.data.map(item => ({
        ...item,
        quantity: Number(item.quantity || 1),
        price: Number(item.price || 0),
        stock: Number(item.stock || 0)
      }));

      setItems(cartData);
      setSelectedItems(cartData.map(item => item.id));

      const voucherRes = await api.get('/vouchers');
      setVouchers(voucherRes.data);
    } catch {
      setItems([]);
      setSelectedItems([]);
      setVouchers([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (appliedVoucher) {
      resetVoucher();
    }
  }, [city, selectedItems.length, total]);

  const updateQuantity = async (id, quantity) => {
    const item = items.find(i => i.id === id);

    if (!item) return;
    if (quantity < 1) return;

    if (Number(item.stock || 0) <= 0) {
      alert(`Sách "${item.title}" đã hết hàng`);
      return;
    }

    if (quantity > Number(item.stock || 0)) {
      alert(`Sách "${item.title}" chỉ còn ${item.stock} sản phẩm`);
      return;
    }

    const token = localStorage.getItem('token');

    await api.put(
      `/cart/${id}`,
      { quantity },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    await load();
  };

  const remove = async (id) => {
    const token = localStorage.getItem('token');

    await api.delete(`/cart/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    await load();
    resetVoucher();
  };

  const toggleSelect = (id) => {
    setSelectedItems(selectedItems.includes(id)
      ? selectedItems.filter(itemId => itemId !== id)
      : [...selectedItems, id]
    );
  };

  const getVoucherDescription = (voucher) => {
    if (voucher.discount_type === 'percent') {
      return `Giảm ${Number(voucher.discount_percent || 0)}% tối đa ${formatMoney(voucher.max_discount_amount)}`;
    }

    if (voucher.discount_type === 'free_shipping') {
      const maxDiscount = Number(voucher.max_discount_amount || 0);

      if (maxDiscount > 0) {
        return `Miễn phí vận chuyển tối đa ${formatMoney(maxDiscount)}`;
      }

      return 'Miễn phí vận chuyển';
    }

    return `Giảm ${formatMoney(voucher.discount_amount)}`;
  };

  const isExpiredDate = (value) => {
    if (!value) return false;

    const expiresAt = new Date(value);
    expiresAt.setHours(23, 59, 59, 999);

    return expiresAt < new Date();
  };

  const isVoucherUsable = (voucher) => {
    const now = new Date();

    if (Number(voucher.is_active) !== 1) return false;

    if (voucher.start_date && new Date(voucher.start_date) > now) {
      return false;
    }

    if (voucher.expires_at && isExpiredDate(voucher.expires_at)) {
      return false;
    }

    if (Number(voucher.used_count || 0) >= Number(voucher.usage_limit || 0)) {
      return false;
    }

    if (total < Number(voucher.min_order_amount || 0)) {
      return false;
    }

    return true;
  };

  const getVoucherDisabledReason = (voucher) => {
    const now = new Date();

    if (Number(voucher.is_active) !== 1) return 'Voucher đã tắt';

    if (voucher.start_date && new Date(voucher.start_date) > now) {
      return 'Chưa đến thời gian dùng';
    }

    if (voucher.expires_at && isExpiredDate(voucher.expires_at)) {
      return 'Đã hết hạn';
    }

    if (Number(voucher.used_count || 0) >= Number(voucher.usage_limit || 0)) {
      return 'Đã hết lượt';
    }

    if (total < Number(voucher.min_order_amount || 0)) {
      return `Cần mua thêm ${formatMoney(Number(voucher.min_order_amount || 0) - total)}`;
    }

    return '';
  };

  const applyVoucher = async (code) => {
    if (!selectedCartItems.length) {
      alert('Vui lòng chọn sản phẩm trước khi áp dụng voucher');
      return;
    }

    if (!code || !code.trim()) {
      alert('Vui lòng nhập mã voucher');
      return;
    }

    try {
      const res = await api.post('/vouchers/apply', {
        code: code.trim().toUpperCase(),
        total,
        shippingFee
      });

      setVoucherCode(res.data.voucherCode || code.trim().toUpperCase());
      setDiscount(Number(res.data.discount || 0));
      setFreeShipping(Boolean(res.data.freeShipping));
      setShippingDiscount(Number(res.data.shippingDiscount || 0));
      setAppliedVoucher(res.data.voucher || null);

      alert(res.data.message || 'Áp dụng voucher thành công');
    } catch (error) {
      alert(error.response?.data?.message || 'Không áp dụng được voucher');
      resetVoucher();
    }
  };

  const goToCheckout = () => {
    if (!selectedCartItems.length) {
      alert('Vui lòng chọn ít nhất 1 sản phẩm');
      return;
    }

    const outOfStock = selectedCartItems.find(
      item => Number(item.stock || 0) <= 0
    );

    if (outOfStock) {
      alert(`Sách "${outOfStock.title}" đã hết hàng`);
      return;
    }

    const invalidQuantity = selectedCartItems.find(
      item => Number(item.quantity || 0) > Number(item.stock || 0)
    );

    if (invalidQuantity) {
      alert(`Sách "${invalidQuantity.title}" chỉ còn ${invalidQuantity.stock} sản phẩm`);
      return;
    }

    navigate(
      `/checkout?city=${city}
  &voucher=${voucherCode}
  &discount=${discount}
  &freeShipping=${freeShipping}
  &shippingDiscount=${shippingDiscount}
  &cartItems=${encodeURIComponent(JSON.stringify(selectedCartItems))}`
    );
  };

  return (
    <div className="cart-page">
      <h2>GIỎ HÀNG ({items.length} sản phẩm)</h2>

      <div className="cart-layout">
        <div className="cart-left">
          {items.length === 0 ? (
            <div className="empty-cart">Giỏ hàng của bạn đang trống.</div>
          ) : (
            items.map(item => (
              <div
                key={item.id}
                className={
                  Number(item.stock || 0) <= 0
                    ? 'cart-item-box out-of-stock'
                    : 'cart-item-box'
                }
              >
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={() => toggleSelect(item.id)}
                />

                <img
                  src={getImageUrl(item.image_url)}
                  alt={item.title}
                  className="cart-img"
                  onError={(e) => {
                    e.currentTarget.src = '/images/banner_shop.jpg';
                  }}
                />

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  <p>{formatMoney(item.price)}</p>

                  {Number(item.stock || 0) > 0 ? (
                    <p className="cart-stock">
                      Còn lại: {item.stock}
                    </p>
                  ) : (
                    <p className="cart-stock out">
                      Hết hàng
                    </p>
                  )}

                  {Number(item.quantity || 0) > Number(item.stock || 0) &&
                    Number(item.stock || 0) > 0 && (
                      <p className="cart-warning">
                        Số lượng trong giỏ vượt quá tồn kho
                      </p>
                    )}
                </div>

                <div className="qty-control">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={Number(item.stock || 0) <= 0}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={
                      Number(item.stock || 0) <= 0 ||
                      Number(item.quantity || 0) >= Number(item.stock || 0)
                    }
                  >
                    +
                  </button>
                </div>

                <button onClick={() => remove(item.id)}>
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-right">
          <div className="promo-box">
            <h3>🎟 Voucher</h3>

            <div className="voucher-input-group">
              <input
                value={voucherCode}
                onChange={e => setVoucherCode(e.target.value.toUpperCase())}
                placeholder="Nhập mã voucher"
                className="voucher-input"
              />

              <button
                onClick={() => applyVoucher(voucherCode)}
                className="voucher-apply-btn"
              >
                Áp dụng
              </button>
            </div>

            {appliedVoucher && (
              <div className="voucher-applied">
                <p>
                  Đã áp dụng: <strong>{appliedVoucher.code}</strong>
                </p>

                <button type="button" onClick={resetVoucher}>
                  Bỏ voucher
                </button>
              </div>
            )}

            <button
              className="show-voucher-btn"
              onClick={() => setShowVouchers(!showVouchers)}
            >
              {showVouchers ? 'Ẩn danh sách voucher' : 'Xem danh sách voucher'}
            </button>

            {showVouchers && (
              <div className="voucher-list">
                {vouchers.length === 0 ? (
                  <p className="empty-voucher">Hiện chưa có voucher nào.</p>
                ) : (
                  vouchers.map(v => {
                    const usable = isVoucherUsable(v);
                    const reason = getVoucherDisabledReason(v);

                    return (
                      <div
                        key={v.id}
                        className={usable ? 'voucher-card' : 'voucher-card disabled'}
                      >
                        <div className="voucher-info">
                          <h4>{v.name}</h4>
                          <p><strong>Mã:</strong> {v.code}</p>
                          <p><strong>Ưu đãi:</strong> {getVoucherDescription(v)}</p>
                          <p><strong>Đơn tối thiểu:</strong> {formatMoney(v.min_order_amount)}</p>
                          <p><strong>HSD:</strong> {formatDate(v.expires_at)}</p>
                          <p>
                            <strong>Lượt dùng:</strong> {Number(v.used_count || 0)}/{Number(v.usage_limit || 0)}
                          </p>

                          {!usable && (
                            <p className="cart-warning">
                              {reason}
                            </p>
                          )}
                        </div>

                        <button
                          className="voucher-apply-card-btn"
                          disabled={!usable}
                          onClick={() => applyVoucher(v.code)}
                        >
                          {usable ? 'Áp dụng' : 'Không đủ điều kiện'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>

          <div className="city-select">
            <label>Thành phố:</label>

            <select value={city} onChange={e => setCity(e.target.value)}>
              <option value="Hanoi">Hà Nội</option>
              <option value="HCM">Hồ Chí Minh</option>
              <option value="Danang">Đà Nẵng</option>
              <option value="Other">Khác</option>
            </select>
          </div>

          <div className="summary-box">
            <p>Thành tiền: {formatMoney(total)}</p>
            <p>Giảm voucher: -{formatMoney(discount)}</p>

            {freeShipping && (
              <p>
                Giảm phí vận chuyển: -{formatMoney(shippingDiscount)}
              </p>
            )}

            <p>Phí ship: {formatMoney(actualShippingFee)}</p>
            <p><strong>Tổng: {formatMoney(finalTotal)}</strong></p>

            {hasSelectedOutOfStock && (
              <p className="cart-warning">
                Có sản phẩm đã hết hàng, vui lòng bỏ chọn hoặc xóa khỏi giỏ.
              </p>
            )}

            {hasSelectedInvalidQuantity && (
              <p className="cart-warning">
                Có sản phẩm vượt quá số lượng tồn kho.
              </p>
            )}
          </div>

          <button
            onClick={goToCheckout}
            className="checkout-btn"
            disabled={
              !selectedCartItems.length ||
              hasSelectedOutOfStock ||
              hasSelectedInvalidQuantity
            }
          >
            Đặt hàng
          </button>
        </div>
      </div>
    </div>
  );
}