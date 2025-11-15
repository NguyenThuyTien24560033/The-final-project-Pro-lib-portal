// src/components/BookCard.js
import React from 'react';
import './BookCard.css';

function BookCard({ title, coverImage, author, volume }) {
  return (
    <div className="book-card">
      <div className="card-image-container">
        {/* Thẻ ảnh cần sử dụng props coverImage */}
        <img src={coverImage} alt={`Cover of ${title}`} className="book-cover" />
      </div>
      <div className="card-info">
        <p className="book-title">{title}</p>
        <p className="book-author">{author}</p>
        <p className="book-volume">{volume}</p>
      </div>
    </div>
  );
}

export default BookCard;