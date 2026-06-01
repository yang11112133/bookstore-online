import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="navbar">
        <Link to="/" className="logo">
          BookStore 
        </Link>

        <nav className="nav-links">
          <Link to="/">Trang chủ</Link>
          <Link to="/books">Sách</Link>
          <Link to="/ai-advisor">Tư vấn AI</Link>
          <Link to="/cart">Giỏ hàng</Link>

          {role === "admin" && <Link to="/admin">Quản trị</Link>}

          {!token ? (
            <>
              <Link to="/login">Đăng nhập</Link>
              <Link to="/register">Đăng ký</Link>
            </>
          ) : (
            <button className="logout-btn" onClick={handleLogout}>
              Đăng xuất
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;