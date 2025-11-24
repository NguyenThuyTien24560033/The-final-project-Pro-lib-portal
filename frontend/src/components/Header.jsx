import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import LogoImage from "../assets/logo-uit.webp";
import "./Header.css";
import { User } from "lucide-react";

const Header = ({ onLoginClick }) => {
  const [role, setRole] = useState(localStorage.getItem("role"));
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Lắng nghe thay đổi user (khi login/logout)
  useEffect(() => {
    const handleUserChange = () => {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    };
    window.addEventListener("userChanged", handleUserChange);
    return () => window.removeEventListener("userChanged", handleUserChange);
  }, []);

  // Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  //  Xử lý logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("userChanged"));
    setMenuOpen(false);
    navigate("/"); // quay về trang chủ
  };


 const [filterType, setFilterType] = useState("book");
const [keyword, setKeyword] = useState("");

  return (
    <header className="main-header">
      <div className="top-content-header">
        {/* Logo */}
        <Link to="/" className="logo-header">
          <img src={LogoImage} alt="Logo library of UIT" className="logo-image" />
        </Link>

        {/* Menu chính */}
        <nav className="main-top-header">
          <Link to="/" className="nav-item">
            Home
          </Link>
          <Link to="/books" className="nav-item">
            Books
          </Link>
          {role ==="user" && <Link to="/borrow" className="nav-item">
            Borrow
          </Link>}
          { role ==="user" && <Link to="/return" className="nav-item">
            Return
          </Link>}
          { role ==="librarian" && <Link to="/manageLoan" className="nav-item">
            Borrow/Return list
          </Link>}
          { role ==="librarian" && <Link to="/add-book" className="nav-item">
            AddBook
          </Link>}
        </nav>

        {/* Góc phải: Login hoặc User Dropdown */}
        <div className="login-container-bt" ref={menuRef}>
          {user ? (
            <div className="user-menu">
              <button
                className="user-btn"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <User className="user-icon" size={40} />
                <span className="user-name">{user.name || user.email}</span>
              </button>

              {menuOpen && (
                <div className="dropdown-menu">
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Gọi callback để mở Role khi chưa login
            
            <button
              className="login-bt"
              onClick={() => {
                if (onLoginClick) onLoginClick();
              }}
            >
              Login
            </button>
            
          )}
        </div>
      </div>

{/* SEARCH BAR */}
      <div className="header-search">
        <input
          type="text"
          placeholder="Search..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(
                `/filter?type=${role === "librarian" ? filterType : "book"}&keyword=${encodeURIComponent(keyword)}`
              );
            }
          }}
        />

        {role === "librarian" && (
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="book">Books</option>
            <option value="user">Users</option>
          </select>
        )}
      </div>


    </header>
  );
};

export default Header;
