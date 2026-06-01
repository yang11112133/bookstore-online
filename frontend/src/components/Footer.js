import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>Tiệm sách nhỏ</h3>
          <p>Mang đến trải nghiệm mua sách trực tuyến tiện lợi, nhanh chóng và an toàn.</p>
        </div>

        <div className="footer-col">
          <h3>Liên hệ</h3>
          <p>📞 Hotline: 0123456789</p>
          <p>🕒 Giờ làm việc: T2-T7 07:30 – 21:00</p>
          <p>📧 Email: bookstore@gmail.com</p>
          <p>🏠 Quy Nhơn, Gia Lai</p>
        </div>

        <div className="footer-col">
          <h3>Chính sách</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li><Link className="footer-link" to="/how-to-buy">Hướng dẫn mua hàng</Link></li>
            <li><Link className="footer-link" to="/terms-of-use">Điều khoản sử dụng</Link></li>
            <li><Link className="footer-link" to="/payment-policy">Chính sách thanh toán</Link></li>
            <li><Link className="footer-link" to="/shipping-policy">Chính sách vận chuyển</Link></li>
            <li><Link className="footer-link" to="/privacy-policy">Chính sách bảo mật</Link></li>
            <li><Link className="footer-link" to="/return-policy">Chính sách đổi trả</Link></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Tiệm sách nhỏ. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;