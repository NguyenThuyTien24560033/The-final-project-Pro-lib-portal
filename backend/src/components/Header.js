// // src/components/Header.js
// // import React from 'react';
// import React, { useState } from 'react';
// // Import Link để điều hướng giữa các trang
// import { Link } from 'react-router-dom'; 
// import './Header.css';
// import LogoImage from '../assets/logo-uit.webp';
// import LoginModal from './LoginModal';

// // COMPONENT: RoleSelectionModal (BẢNG CHỌN VAI TRÒ)
// const RoleSelectionModal = ({ onClose, onRoleSelect }) => {
//     return (
//         <div className="role-modal-overlay" onClick={onClose}>
//             <div className="role-modal-content" onClick={e => e.stopPropagation()}>
//                 <button className="close-btn" onClick={onClose}>&times;</button>
//                 <h2 className="modal-title">WHO ARE YOU ?</h2>
//                 <p className="modal-subtitle">Please choose your role to continue.</p>
//                 
//                 <div className="role-options">
//                     
//                     {/* OPTION 1: USER */}
//                     <div className="role-card" onClick={() => onRoleSelect('user')}>
//                         <div className="role-icon">👤</div> 
//                         <p className="role-name">User</p>
//                         <p className="role-desc">borrow and receive book</p>
//                         <button className="continue-btn">Continue</button>
//                     </div>

//                     {/* OPTION 2: LIBRARIAN */}
//                     <div className="role-card" onClick={() => onRoleSelect('librarian')}>
//                         <div className="role-icon">👩‍🏫</div> 
//                         <p className="role-name">Librarian</p>
//                         <p className="role-desc">manage library system</p>
//                         <button className="continue-btn">Continue</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// function Header() {
// // State kiểm soát Modal Chọn Vai Trò
//   const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
//   // State kiểm soát Modal Đăng Nhập và Vai trò được chọn
//   const [loginRole, setLoginRole] = useState(null); 
//   // State mô phỏng trạng thái đăng nhập
//   const [currentUser, setCurrentUser] = useState(null);
// // Hàm được gọi khi ĐĂNG NHẬP THÀNH CÔNG TỪ MODAL
//   const handleLoginSuccess = (userRole, userName) => {
//     setLoginRole(null); 
//     setCurrentUser(userName); 
//   }
  
//   // Hàm đăng xuất (được gán vào nút Profile)
//   const handleLogout = () => {
//       setCurrentUser(null);
//   }
  
//   // Hàm được gọi khi chọn vai trò trong Role Modal
//   const handleRoleSelect = (role) => {
//     setIsRoleModalOpen(false); // Đóng Modal Chọn Vai Trò
//     setLoginRole(role); // Mở Modal Đăng Nhập với vai trò đã chọn
//   };
  
//   // Hàm đóng cả Modal Đăng nhập
//   const handleLoginModalClose = () => {
//       setLoginRole(null);
//   }

//   return (
//     <header className="main-header">
//       <div className="header-content">
//       <div className="header-top">
//         <Link to="/" className="header-logo">
//                 <img src={LogoImage} alt="Logo Thư Viện" className="logo-img" /> 
//         </Link>

//         {/* 2. Menu Điều hướng Chính */}
//         <nav className="main-nav">
//           <Link to="/" className="nav-item">HomePage</Link>
//           <Link to="/about" className="nav-item">Books</Link>
//           <Link to="/" className="nav-item">Borrow/Return</Link>
//         </nav>

        

//           {/* 3. Nút hành động (Login/Profile) */}
//           <div>
//             <Link to="/login" className="btn btn-login">Login</Link>
//           {/* Nếu đã đăng nhập, sẽ hiển thị Avatar/Profile */}
//           </div>
        
//       </div>

//       {/* 4. Search bar */}
//         <div className="header-bottom">
//           <div className="header-actions">
//           {/* THANH SEARCH (Search Bar) */}
//           <div className="search-bar">
//             <input type="text" placeholder="Search..." />
//           </div>
//           </div>
//           </div> 
//       </div>

//       {/* Nút hành động (Login/Profile) */}
//           <div className="login-profile-container">
//             {currentUser ? (
//                 <div className="user-profile" onClick={handleLogout}>
//                     <span className="profile-icon">👤</span> 
//                     <span className="profile-name">{currentUser}</span>
//                     <span className="profile-arrow">▼</span>
//                 </div>
//             ) : (
//                 <button 
//                     className="login-link-btn" 
//                     onClick={() => setIsRoleModalOpen(true)} // <-- Mở Role Modal
//                 >
//                     Log in
//                 </button>
//             )}
//           </div>
//         
//         
        
//         <div className="header-bottom">
//         </div> 
        
//       {/* HIỂN THỊ MODAL CHỌN VAI TRÒ */}
//       {isRoleModalOpen && 
//         <RoleSelectionModal 
//             onClose={() => setIsRoleModalOpen(false)} 
//             onRoleSelect={handleRoleSelect} 
//         />}
//         
//       {/* HIỂN THỊ MODAL ĐĂNG NHẬP */}
//       {loginRole && 
//         <LoginModal 
//             role={loginRole} 
//             onClose={handleLoginModalClose} 
//             onLoginSuccess={handleLoginSuccess} 
//         />}

//     </header>
//   );
// }
// export default Header;

import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import './Header.css';
import LogoImage from '../assets/logo-uit.webp';
import LoginModal from './LoginModal';

// COMPONENT: RoleSelectionModal (BẢNG CHỌN VAI TRÒ)
const RoleSelectionModal = ({ onClose, onRoleSelect }) => {
  return (
    <div className="role-modal-overlay" onClick={onClose}>
      <div className="role-modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2 className="modal-title">WHO ARE YOU ?</h2>
        <p className="modal-subtitle">Please choose your role to continue.</p>
        
        <div className="role-options">
          {/* OPTION 1: USER */}
          <div className="role-card" onClick={() => onRoleSelect('user')}>
            <div className="role-icon">👤</div> 
            <p className="role-name">User</p>
            <p className="role-desc">borrow and receive book</p>
            <button className="continue-btn">Continue</button>
          </div>

          {/* OPTION 2: LIBRARIAN */}
          <div className="role-card" onClick={() => onRoleSelect('librarian')}>
            <div className="role-icon">👩‍🏫</div> 
            <p className="role-name">Librarian</p>
            <p className="role-desc">manage library system</p>
            <button className="continue-btn">Continue</button>
          </div>
        </div>
      </div>
    </div>
  );
};

function Header() {
  // STATE
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // XỬ LÝ LOGIN
  const handleLoginSuccess = (userRole, userName) => {
    setLoginRole(null); 
    setCurrentUser(userName); 
  };

  // ĐĂNG XUẤT
  const handleLogout = () => {
    setCurrentUser(null);
  };

  // KHI CHỌN VAI TRÒ TRONG ROLE MODAL
  const handleRoleSelect = (role) => {
    setIsRoleModalOpen(false);
    setLoginRole(role);
  };

  // ĐÓNG LOGIN MODAL
  const handleLoginModalClose = () => {
    setLoginRole(null);
  };

  return (
    <header className="main-header">
      <div className="header-content">
        {/* --- HEADER TOP --- */}
        <div className="header-top">
          <Link to="/" className="header-logo">
            <img src={LogoImage} alt="Logo Thư Viện" className="logo-img" /> 
          </Link>

          {/* MENU */}
          <nav className="main-nav">
            <Link to="/" className="nav-item">HomePage</Link>
            <Link to="/books" className="nav-item">Books</Link>
            <Link to="/borrow-return" className="nav-item">Borrow/Return</Link>
          </nav>

          {/* LOGIN / PROFILE */}
          <div className="login-profile-container">
            {currentUser ? (
              <div className="user-profile" onClick={handleLogout}>
                <span className="profile-icon">👤</span> 
                <span className="profile-name">{currentUser}</span>
                <span className="profile-arrow">▼</span>
              </div>
            ) : (
              <button 
                className="login-link-btn" 
                onClick={() => setIsRoleModalOpen(true)} // Mở Role Modal
              >
                Log in
              </button>
            )}
          </div>
        </div>

        {/* --- HEADER BOTTOM --- */}
        <div className="header-bottom">
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
          </div>
        </div>
      </div>

      {/* MODALS */}
      {isRoleModalOpen && (
        <RoleSelectionModal 
          onClose={() => setIsRoleModalOpen(false)} 
          onRoleSelect={handleRoleSelect} 
        />
      )}
      
      {loginRole && (
        <LoginModal 
          role={loginRole} 
          onClose={handleLoginModalClose} 
          onLoginSuccess={handleLoginSuccess} 
        />
      )}
    </header>
  );
}

export default Header;
