import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Homepage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import Layout from './components/Layout';

function App() {
  return (
    // Thay thế toàn bộ nội dung trong return bằng Routes
    <Routes>
    {/* 1. Route cha: Sử dụng Layout. 
        Mọi Route con bên trong đều hiển thị trong Outlet của Layout. 
      */}
      <Route path="/" element={<Layout />}> 
        {/* 2. index khớp với đường dẫn "/" */}
        <Route index element={<Homepage />} /> 
        
        {/* 3. path="login" khớp với đường dẫn "/login" */}
        <Route path="login" element={<LoginPage />} />
      </Route>
      <Route path="*" element={<h1>404 - Trang không tồn tại</h1>} />
    </Routes>
  );
}

export default App;
