import { Link, Route, Routes, useNavigate, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AiAdvisor from './pages/AiAdvisor';
import Admin from './pages/Admin';
import Account from './pages/Account';
import OrderDetail from './pages/OrderDetail';
import BookDetailPage from './pages/BookDetail';
import PaymentDemo from './pages/PaymentDemo';
// Footer pages
import TermsOfUse from './pages/footerPages/TermsOfUse';
import PrivacyPolicy from './pages/footerPages/PrivacyPolicy';
import PaymentPolicy from './pages/footerPages/PaymentPolicy';
import ReturnPolicy from './pages/footerPages/ReturnPolicy';
import ShippingPolicy from './pages/footerPages/ShippingPolicy';
import WholesalePolicy from './pages/footerPages/WholesalePolicy';
import WarrantyPolicy from './pages/footerPages/WarrantyPolicy';
import AboutUs from './pages/footerPages/AboutUs';
import HowToBuy from './pages/footerPages/HowToBuy';
import ContactSupport from './pages/footerPages/ContactSupport';

import Footer from './components/Footer';

// Route bảo vệ admin
function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    return (
      <div className="permission-box">
        <h2>Không có quyền truy cập</h2>
        <p>Trang này chỉ dành cho quản trị viên.</p>
      </div>
    );
  }

  return children;
}

// Navbar
function Nav() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <header className="header">
      <nav className="navbar">
        <Link className="logo" to="/">Tiệm sách nhỏ</Link>

        <div className="nav-links">
          <Link to="/">Trang chủ</Link>
          <Link to="/cart">Giỏ hàng</Link>
          <Link to="/account">Tài khoản</Link>

          {user?.role === 'admin' && <Link to="/admin">Quản trị</Link>}

          {user ? (
            <button className="logout-btn" onClick={logout}>
              Đăng xuất
            </button>
          ) : (
            <>
              <Link to="/login">Đăng nhập</Link>
              <Link to="/register">Đăng ký</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

// App component full
export default function App() {
  return (
    <div className="app">
      <Nav />

      <main className="container main-content">
        <Routes>
          {/* Trang chính */}
          <Route path="/" element={<Home />} />

          {/* Trang chi tiết sách */}
          <Route path="/books/:id" element={<BookDetailPage />} />

          {/* Trang login/register/cart/checkout */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/ai" element={<AiAdvisor />} />
          <Route path="/account" element={<Account />} />
          <Route path="/orders/:id" element={<OrderDetail />} />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
          <Route path="/payment-demo" element={<PaymentDemo />} />
          {/* Footer subpages */}
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/payment-policy" element={<PaymentPolicy />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/wholesale-policy" element={<WholesalePolicy />} />
          <Route path="/warranty-policy" element={<WarrantyPolicy />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/how-to-buy" element={<HowToBuy />} />
          <Route path="/contact-support" element={<ContactSupport />} />

          {/* 404 fallback */}
          <Route path="*" element={<div style={{ padding: '50px', textAlign: 'center' }}><h2>Trang không tồn tại</h2></div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}