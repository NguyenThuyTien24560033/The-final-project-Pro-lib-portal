import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookPage.css";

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
        console.error("Error when fetching book list:", error);
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <p>Processing...</p>;

  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>There are no books in the library yet.</p>
      ) : (
        <div className="book-grid-list">
          {books.map((book) => (
            <div
              key={book._id}
              className="book-card"
              onClick={() => navigate(`/books/${book._id}`)} // khi click → chuyển sang BookDetail
              style={{ cursor: "pointer" }}
            >
              <img
                src={book.coverImage || "https://placehold.co/200x300?text=No+Image"}
                alt={book.title}
                className="book-cover"
              />
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;

