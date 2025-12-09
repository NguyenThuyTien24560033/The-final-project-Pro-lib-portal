
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import LibBanner from "../assets/banner-lib.jpg";
import Header from "../components/Header.jsx";
import Role from "../components/Role.jsx";
import BookCard from "../components/BookCard.jsx";
import { Link } from "react-router-dom";
import axios from "axios";

const HomePage = () => {
  const [showRole, setShowRole] = useState(false);
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

 

  //xử lí role
  const handleSelectRole = (role) => {
    console.log("Selected role:", role);
    setShowRole(false);

    if (role === "user") {
      navigate("/users");
    } else if (role === "librarian") {
      navigate("/librarian");
    }
  };
useEffect(() => {
    //xử lí latestbook
    const fetchLatestBooks = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/books/latest");
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching latest books:", err);
      }
    };

    fetchLatestBooks();
  }, []);
   const handleBookClick = (bookId) => {
    navigate(`/books/${bookId}`);
  };

  return (
    <div className="home-container">
      {/* Header */}
      <Header onLoginClick={() => setShowRole(true)} />

      {/* Chọn role */}
      {showRole && <Role onSelect={handleSelectRole} />}

      {/* Banner */}
      <div className="between-container">
        <section className="home-banner">
          <div
            className="banner"
            style={{
              backgroundImage: `url(${LibBanner})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="between-content">
              <p className="content-quote">Your reading journey starts here.</p>
              <h1 className="content-title">
                PRO LIB
                <br />
                PORTAL
              </h1>
              <p className="content-subtitle">
                Discover and borrow your favourite books anytime...
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Books Section */}
      <div className="books-container">
        <section className="books-title">
        <Link to="/books" className="book-link">BOOKS</Link></section>

        {/* Hiển thị 3 quyển mới nhất */}
        <div className="book-grid">
          {books.map((book) => (
            <div
              key={book._id}
              onClick={() => handleBookClick(book._id)}
              className="book-clickable"
            >
              <BookCard
                title={book.title}
                author={book.author}
                volume={book.volume}
                coverImage={book.coverImage}
              />
            </div>
          ))}
        </div>

        
      </div>
    </div>
  );
};

export default HomePage;
