import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';


export default function PaymentDemo() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const orderId = params.get('orderId');
  const amount = Number(params.get('amount') || 0);

  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  const bankCode = 'VCB';
  const accountNumber = '0123456789';
  const accountName = 'BOOKSTORE AI';

  const qrUrl = `https://img.vietqr.io/image/${bankCode}-${accountNumber}-compact2.png?amount=${amount}&addInfo=${orderId}&accountName=${encodeURIComponent(accountName)}`;

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;

    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const copyText = async (text) => {
    await navigator.clipboard.writeText(text);
    alert('Đã sao chép');
  };

  const sendConfirmRequest = async () => {
    if (!orderId) {
      alert('Không tìm thấy mã đơn hàng');
      return;
    }

    setLoading(true);

    try {
      await api.put(`/orders/${orderId}/pay-demo`);

      alert(
        'Yêu cầu xác nhận thanh toán đã được gửi. Đơn hàng đang chờ admin kiểm tra.'
      );

      navigate('/cart');
    } catch (error) {
      alert(error.response?.data?.message || 'Không thể gửi yêu cầu xác nhận thanh toán');
    } finally {
      setLoading(false);
    }
  };

  const cancelPayment = () => {
    alert('Bạn đã hủy giao dịch');
    navigate('/cart');
  };

  return (
    <div className="payment-page">
      <div className="payment-card">
        <div className="payment-header">
          <div>
            <h1>Thanh toán chuyển khoản</h1>
            <p>Quét mã QR và gửi yêu cầu xác nhận sau khi chuyển khoản</p>
          </div>

          <div className="payment-timer">
            <span>Thời gian còn lại</span>
            <strong>{formatTime(timeLeft)}</strong>
          </div>
        </div>

        <div className="payment-steps">
          <div className="step active">1. Tạo đơn</div>
          <div className="step active">2. Chuyển khoản</div>
          <div className="step">3. Chờ xác nhận</div>
        </div>

        <div className="payment-content">
          <div className="qr-section">
            <h2>Quét mã QR</h2>

            <div className="qr-box">
              <img src={qrUrl} alt="QR Thanh toán" />
            </div>

            <p className="qr-note">
              Vui lòng chuyển khoản đúng số tiền và đúng nội dung bên dưới.
            </p>
          </div>

          <div className="info-section">
            <h2>Thông tin thanh toán</h2>

            <div className="info-row">
              <span>Mã đơn hàng</span>
              <strong>{orderId}</strong>
            </div>

            <div className="info-row">
              <span>Ngân hàng</span>
              <strong>Vietcombank</strong>
            </div>

            <div className="info-row">
              <span>Số tài khoản</span>

              <div>
                <strong>{accountNumber}</strong>
                <button onClick={() => copyText(accountNumber)}>Copy</button>
              </div>
            </div>

            <div className="info-row">
              <span>Chủ tài khoản</span>
              <strong>{accountName}</strong>
            </div>

            <div className="info-row amount">
              <span>Số tiền</span>
              <strong>{amount.toLocaleString('vi-VN')}đ</strong>
            </div>

            <div className="info-row">
              <span>Nội dung CK</span>

              <div>
                <strong>{orderId}</strong>
                <button onClick={() => copyText(orderId)}>Copy</button>
              </div>
            </div>

            <div className="payment-warning">
              Sau khi chuyển khoản, vui lòng bấm “Gửi yêu cầu xác nhận”. Đơn hàng sẽ được admin kiểm tra trước khi chuyển sang trạng thái đã thanh toán.
            </div>

            <div className="payment-actions">
              <button
                onClick={sendConfirmRequest}
                disabled={loading || timeLeft <= 0}
                className="success-btn"
              >
                {loading ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu xác nhận'}
              </button>

              <button onClick={cancelPayment} className="cancel-btn">
                Hủy giao dịch
              </button>
            </div>

            {timeLeft <= 0 && (
              <p className="expired-text">
                Mã thanh toán đã hết thời gian. Vui lòng tạo lại đơn hàng.
              </p>
            )}
          </div>
        </div>

        <div className="payment-footer">
          Đơn hàng chỉ được xác nhận sau khi admin kiểm tra.
        </div>
      </div>
    </div>
  );
}