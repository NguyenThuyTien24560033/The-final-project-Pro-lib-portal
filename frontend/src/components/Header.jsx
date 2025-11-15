// // import React from 'react'
// // import './Header.css';
// // import { Link, useNavigate } from 'react-router-dom';
// // import LogoImage from '../assets/logo-uit.webp';
// // import { useEffect, useState } from "react";
// // const Header = ({onLoginClick}) => {
// //      const [user, setUser] = useState(() => {
// //     const stored = localStorage.getItem("user");
// //     return stored ? JSON.parse(stored) : null;
// //   });

// //   // Lắng nghe sự thay đổi của localStorage (khi login/logout)
// //   useEffect(() => {
// //     const handleStorageChange = () => {
// //       const stored = localStorage.getItem("user");
// //       setUser(stored ? JSON.parse(stored) : null);
// //     };

// //     window.addEventListener("storage", handleStorageChange);
// //     return () => window.removeEventListener("storage", handleStorageChange);
// //   }, []);

// //   return (
// //     //thanh header chính ở phía trên
// //     <header className='main-header'>
// //     {/* nội dung trong thanh header */}
// //         {/* phần nằm trên in thanh header */}
// //         <div className='top-content-header'>
// //             {/* phần ảnh logo */}
// //             <Link to="/" className='logo-header'>
// //             <img src={LogoImage} alt="Logo thư viện" className='logo-image'/>
// //             </Link>
// //             {/* phần chính trên in thanh header */}
// //             <nav className='main-top-header'>
// //                 <Link to="/" className='nav-item'>Home</Link>
// //                 <Link to="/books" className='nav-item'>Books</Link>
// //                 <Link to="/borrow" className='nav-item'>Borrow</Link>
// //                 <Link to="/return" className='nav-item'>Return</Link>
// //             </nav>
// //             {/* Phần login */}
// //             <div className='login-container-bt'>
// //                 <Link to="/users"><button className='login-bt' onClick={onLoginClick}>Login</button></Link>
// //                 {/* <Link to="/users"><button className='login-bt' onClick={onLoginClick}>Login</button></Link> */}
// //             </div>
// //         </div>

// //         {/* Phần search bar */}
// //             <div className='main-bottom-header'>
// //                 <div className='search-bar'>
// //                     <input type="text" placeholder='Search'/>
// //                 </div>
// //             </div>
// //     </header>
// //   )
// // }

// // export default Header;



// // import React, { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // import LogoImage from "../assets/logo-uit.webp";
// // import "./Header.css";

// // const Header = () => {
// //   const [user, setUser] = useState(() => {
// //     const stored = localStorage.getItem("user");
// //     return stored ? JSON.parse(stored) : null;
// //   });

// //   useEffect(() => {
// //     const handleUserChange = () => {
// //       console.log("📢 Header nhận được userChanged event!");
// //       const stored = localStorage.getItem("user");
// //       setUser(stored ? JSON.parse(stored) : null);
// //     };

// //     // 🔸 Khi trang vừa load
// //     handleUserChange();

// //     // 🔸 Lắng nghe sự kiện “userChanged” do UserLogin bắn ra
// //     window.addEventListener("userChanged", handleUserChange);

// //     // 🔸 Cleanup khi unmount
// //     return () => window.removeEventListener("userChanged", handleUserChange);
// //   }, []);

// //   const handleLogout = () => {
// //     localStorage.removeItem("user");
// //     localStorage.removeItem("token");
// //     window.dispatchEvent(new Event("userChanged"));
// //   };

// //   return (
// //     <header className="main-header">
// //       <div className="top-content-header">
// //         <Link to="/" className="logo-header">
// //           <img src={LogoImage} alt="Logo thư viện" className="logo-image" />
// //         </Link>

// //         <nav className="main-top-header">
// //           <Link to="/" className="nav-item">Home</Link>
// //           <Link to="/books" className="nav-item">Books</Link>
// //           <Link to="/borrow" className="nav-item">Borrow</Link>
// //           <Link to="/return" className="nav-item">Return</Link>
// //         </nav>

// //         <div className="login-container-bt">
// //           {user ? (
// //             <>
// //               <span className="welcome-text">{user.name || user.email}</span>
// //               <button className="logout-bt" onClick={handleLogout}>logout</button>
// //             </>
// //           ) : (
// //             <Link to="/users">
// //               <button className="login-bt">Login</button>
// //             </Link>
// //           )}
// //         </div>
// //       </div>

// //       <div className="main-bottom-header">
// //         <div className="search-bar">
// //           <input type="text" placeholder="Search" />
// //         </div>
// //       </div>
// //     </header>
// //   );
// // };

// // export default Header;


// import React, { useEffect, useState, useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import LogoImage from "../assets/logo-uit.webp";
// import "./Header.css";
// import { User } from "lucide-react";

// const Header = ({ onLoginClick }) => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(() => {
//     const stored = localStorage.getItem("user");
//     return stored ? JSON.parse(stored) : null;
//   });
//   const [menuOpen, setMenuOpen] = useState(false);
//   const menuRef = useRef(null);

//   // Cập nhật user khi localStorage thay đổi
//   useEffect(() => {
//     const handleUserChange = () => {
//       const stored = localStorage.getItem("user");
//       setUser(stored ? JSON.parse(stored) : null);
//     };
//     window.addEventListener("userChanged", handleUserChange);
//     return () => window.removeEventListener("userChanged", handleUserChange);
//   }, []);

//   // Đóng dropdown khi click ra ngoài
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setMenuOpen(false);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     window.dispatchEvent(new Event("userChanged"));
//     setMenuOpen(false);
//     navigate("/"); // 👉 quay về trang chủ
//   };

//   return (
//     <header className="main-header">
//       <div className="top-content-header">
//         {/* Logo */}
//         <Link to="/" className="logo-header">
//           <img src={LogoImage} alt="Logo thư viện" className="logo-image" />
//         </Link>

//         {/* Menu chính */}
//         <nav className="main-top-header">
//           <Link to="/" className="nav-item">
//             Home
//           </Link>
//           <Link to="/books" className="nav-item">
//             Books
//           </Link>
//           <Link to="/borrow" className="nav-item">
//             Borrow
//           </Link>
//           <Link to="/return" className="nav-item">
//             Return
//           </Link>
//         </nav>

//         {/* Góc phải: Login hoặc Dropdown */}
//         <div className="login-container-bt" ref={menuRef}>
//           {user ? (
//             <div className="user-menu">
//               <button
//                 className="user-btn"
//                 onClick={() => setMenuOpen(!menuOpen)}
//               >
                
//                 <User className="user-icon" size={40} />
//                 <span className="user-name">{user.name || user.email}</span>
//               </button>

//               {menuOpen && (
//                 <div className="dropdown-menu">
//                   <Link
//                     to="/profile"
//                     className="dropdown-item"
//                     onClick={() => setMenuOpen(false)}
//                   >
//                     Profile
//                   </Link>
//                   <button className="dropdown-item" onClick={handleLogout}>
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <Link to="/users">
//               <button className="login-bt">Login</button>
//             </Link>
            
            
//           )}
//         </div>
//       </div>

//       {/* Thanh search */}
//       <div className="main-bottom-header">
//         <div className="search-bar">
//           <input type="text" placeholder="Search..." />
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;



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

  // 🟢 Lắng nghe thay đổi user (khi login/logout)
  useEffect(() => {
    const handleUserChange = () => {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    };
    window.addEventListener("userChanged", handleUserChange);
    return () => window.removeEventListener("userChanged", handleUserChange);
  }, []);

  // 🟢 Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // 🟢 Xử lý logout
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
          <img src={LogoImage} alt="Logo thư viện" className="logo-image" />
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
            // 🟢 Gọi callback để mở Role khi chưa login
            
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

      {/* Thanh search */}
      {/* <div className="main-bottom-header">
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
        </div>
      </div> */}
      {/* <div className="main-bottom-header">
  <div className="search-bar">
    <input
      type="text"
      placeholder="Search..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          const trimmed = searchTerm.trim();
          if (trimmed) {
            navigate(`/filter?title=${encodeURIComponent(trimmed)}`);
          } else {
            navigate("/books");
          }
        }
      }}
    />
  </div>
</div> */}

{/* <input
  type="text"
  placeholder={`Tìm kiếm ${filterType === "book" ? "sách" : "người dùng"}...`}
  value={keyword}
  onChange={(e) => setKeyword(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      navigate(
        `/filter?type=${filterType}&keyword=${encodeURIComponent(keyword)}`
      );
    }
  }}
/> */}

{/* <select
  value={filterType}
  onChange={(e) => setFilterType(e.target.value)}
>
  <option value="book">Sách</option>
  <option value="user">Người dùng</option>
  {/* <option value="librarian">Thủ thư</option> */}

{/* SEARCH BAR */}
<div className="header-search">
  <i className="search-icon">🔍</i>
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
