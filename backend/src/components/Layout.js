// src/components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom'; // Dùng để hiển thị nội dung trang con
import Header from './Header';

function Layout() {
  return (
    <div className="layout-container">
      {/* Thay placeholder bằng Component Header thực tế */}
      <Header />
      
      {/* Outlet hiển thị nội dung của Trang Chủ hoặc Trang Đăng Nhập */}
      <main className="content">
        <Outlet /> 
      </main>
      
      {/* Footer (sẽ code theo Figma sau) */}
      <footer style={{ padding: '10px', backgroundColor: '#e9ecef', textAlign: 'center' }}>
        © 2025 Pro-Lib-Portal
      </footer>
    </div>
  );
}
export default Layout;