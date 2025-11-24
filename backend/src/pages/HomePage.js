// src/pages/Homepage.js
import React from 'react';
import './HomePage.css';
import LibBanner from '../assets/banner-lib.jpg';
import BookCard from '../components/BookCards';
// !!! Cần import các ảnh bìa sách của bạn !!!
import Cover1 from '../assets/dora 1-12.webp';
import Cover2 from '../assets/dora 14.jpg';
import Cover3 from '../assets/doraemon-truyen-ngan-tap-4.jpg';
function HomePage() {
  return (
    <div className="home-container">
      
      {/* 1. HERO SECTION (Banner Thư viện) */}
      <section 
          className="hero-section"
          // SỬA LỖI: Dùng cú pháp `url(${biến})` với biến đã import là LibBanner
          style={{ backgroundImage: `url(${LibBanner})` }} 
      >
        {/* Nội dung Banner */}
        <div className="hero-content">
          <p className="hero-quote">Your reading journey starts here.</p>
          <h1 className="hero-title">PRO LIB<br/>PORTAL</h1> {/* Dùng <br/> để ngắt dòng */}
          <p className="hero-subtitle">
            Discover and borrow your favourite books anytime...
          </p>
        </div>
      </section>
      
      {/* 2. Phần Nội dung chính (Danh sách Sách) */}
      <div className="main-content">
        <h2 className="section-title">BOOKS</h2>
        
        {/* Lưới Sách */}
        <div className="book-grid"> 
          {/* Thẻ Sách 1 */}
          <BookCard 
            title="Doraemon VOL. 1"
            author="Fujiko F. Fujio"
            volume="Vol. 1 (Chương đặc biệt)"
            coverImage={Cover1}
          />
          {/* Thẻ Sách 2 */}
          <BookCard 
            title="Doraemon"
            author="Fujiko F. Fujio"
            volume="Tập 14"
            coverImage={Cover2}
          />
          {/* Thẻ Sách 3 */}
          <BookCard 
            title="Doraemon"
            author="Fujiko F. Fujio"
            volume="Tập 4"
            coverImage={Cover3}
          />
          {/* Thêm các thẻ khác nếu cần... */}
        </div>
      </div>
      
    </div>
  );
}
export default HomePage;