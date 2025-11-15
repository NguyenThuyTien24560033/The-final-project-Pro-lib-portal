

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/books");
        const data = await res.json();
        setBooks(data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi lấy danh sách sách:", error);
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <p>Đang tải sách...</p>;

  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>Chưa có sách nào trong thư viện.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div
              key={book._id}
              className="book-card"
              onClick={() => navigate(`/books/${book._id}`)} // 🟢 khi click → chuyển sang BookDetail
              style={{ cursor: "pointer" }}
            >
              <img
                src={book.coverImage || "https://placehold.co/200x300?text=No+Image"}
                alt={book.title}
                className="book-cover"
              />
              <h3>{book.title}</h3>
              <p>Tác giả: {book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;

