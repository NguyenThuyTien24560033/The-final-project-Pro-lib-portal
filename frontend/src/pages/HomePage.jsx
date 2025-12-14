// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useState, useEffect } from "react";
// import useNavigate để điều hướng page
import { useNavigate } from "react-router-dom";
// import css
import "./HomePage.css";
// import ảnh banner
import LibBanner from "../assets/banner-lib.jpg";
// import Header
import Header from "../components/Header.jsx";
// import Role
import Role from "../components/Role.jsx";
// import BookCard
import BookCard from "../components/BookCard.jsx";
// import Link dùng để điều hướng
import { Link } from "react-router-dom";
// import axios thay cho fetch gọi API bakend
import axios from "axios";

const HomePage = () => {
  // state showRole và hàm cập nhật setShowRole dùng xử lí việc mở form chọn role
  const [showRole, setShowRole] = useState(false);
  // state books và hàm cập nhật state setBooks, state books lưu danh sách sách mới nhất lấy từ backend
  const [books, setBooks] = useState([]);
  // điều hướng
  const navigate = useNavigate();

 // xử lý khi người dùng chọn role
  const handleSelectRole = (role) => {
    console.log("Selected role:", role);
    // đóng popup chọn role
    setShowRole(false);
    // nếu role là user thì link tới path /users 
    if (role === "user") {
      navigate("/users");
      // nếu role là librarian thì link tới path /librarian
    } else if (role === "librarian") {
      navigate("/librarian");
    }
  };

  // useEffect chạy 1 lần khi component mount
  useEffect(() => {
      //xử lí latestbook
      const fetchLatestBooks = async () => {
        try {
          // gọi API backend http://localhost:3000/api/books/latest trả về res dạng object js
          const res = await axios.get("http://localhost:3000/api/books/latest");
          // lưu dữ liệu sách vào state books
          setBooks(res.data);
          // có lỗi thì bắt lỗi và hiện thông báo ra console
        } catch (err) {
          console.error("Error fetching latest books:", err);
        }
      };
      // gọi hàm chạy
      fetchLatestBooks();
    }, []);

    // xử lý khi click vào 1 quyển sách
    const handleBookClick = (bookId) => {
      // điều hướng sang trang chi tiết sách
      navigate(`/books/${bookId}`);
    };

  return (
    <div className="home-container">
      {/* Header, khi click login sẽ mở popup chọn role */}
      <Header onLoginClick={() => setShowRole(true)} />

      {/* popup chọn role (chỉ hiện khi showRole = true) gọi hàm handleSelectRole xử lí*/}
      {showRole && <Role onSelect={handleSelectRole} />}

      {/* phần banner */}
      <div className="between-container">
        <section className="home-banner">
        {/*  phẩn ảnh banner */}
          <div
            className="banner"
            style={{
              backgroundImage: `url(${LibBanner})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
          {/* phần text banner */}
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

      {/* phần book section */}
      <div className="books-container">
        <section className="books-title">
        {/* click BOOKS thì link tới path /books */}
        <Link to="/books" className="book-link">BOOKS</Link></section>

        {/* hiển thị 3 quyển mới nhất */}
        <div className="book-grid">
        {/* dùng map lọc qua từng item trong state book theo id, khi mà ckick vào books thì gọi hàm handleBookClick truyền id của book vào xử lí */}
          {books.map((book) => (
            <div
              key={book._id}
              onClick={() => handleBookClick(book._id)}
              className="book-clickable"
            >
            {/* phần card của book thì hiển thị title, author và ảnh */}
              <BookCard
                title={book.title}
                author={book.author}
                // volume={book.volume}
                coverImage={book.coverImage}
              />
            </div>
          ))}
        </div>

        
      </div>
    </div>
  );
};

// export mặc định hàm HomePage
export default HomePage;
