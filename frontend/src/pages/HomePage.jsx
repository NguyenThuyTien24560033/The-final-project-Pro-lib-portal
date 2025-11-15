// import React from 'react'
// import { useState } from "react";
// import "./HomePage.css"
// import LibBanner from "../assets/banner-lib.jpg"
// import Header from '../components/Header.jsx'
// import Role from "../components/Role.jsx";
// import UserLogin from "./UserLogin.jsx";
// const HomePage = () => {
//     const [showRole, setShowRole] = useState(false);
//     const [showUserLogin, setShowUserLogin] = useState(false);

//   const handleSelectRole = (role) => {
//     console.log("Selected role:", role);
//     setShowRole(false);
//     if (role === "user") {
//         setShowRole(false);
//         setShowUserLogin(true);
//     }
//   };
//   return (
//     // phần nằm center homepage
//     <div className='home-container'>
//         {/* phần header */}
//         <Header onLoginClick ={() => setShowRole(true)}/> 
//         {showRole && <Role onSelect={handleSelectRole} />}
//         {showUserLogin && <UserLogin onBack={() => setShowUserLogin(false)} />}
//         {/* phần banner container */}
//         {/* <Header/> */}
//         <div className='between-container'>
//             <section className='home-banner'>
//                 <div
//                     className='banner'
//                     style={{
//                         // backgroundImage: `url(${LibBanner || '/asset/banner-lib.jpg'})`,
//                         backgroundImage: `url(${LibBanner})`,
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center',
//                     }}
//                 >
//                 {/* nội dung banner */}
//                 <div className='between-content'>
//                     <p className="content-quote">Your reading journey starts here.</p>
//                     <h1 className="content-title">PRO LIB<br/>PORTAL</h1> 
//                     <p className="content-subtitle">
//                     Discover and borrow your favourite books anytime...
//                     </p>
//                 </div>
//                 </div>
//             </section>
//         </div>
//         {/* phần books container */}
//         <div className='books-container'>
//             <section className='books-title'>BOOKS</section>
//         </div>
//     </div>
//   )
// }

// export default HomePage;




// import { useState } from "react";
// import "./HomePage.css";
// import LibBanner from "../assets/banner-lib.jpg";
// import Header from "../components/Header.jsx";
// import Role from "../components/Role.jsx";
// import UserLogin from "./UserLogin.jsx";

// const HomePage = () => {
//   const [showRole, setShowRole] = useState(false);
//   const [showUserLogin, setShowUserLogin] = useState(false);

//   const handleSelectRole = (role) => {
//     console.log("Selected role:", role);
//     setShowRole(false);
//     if (role === "user") {
//       setShowUserLogin(true);
//     } else if (role === "librarian") {
//       // 👉 sau này có thể chuyển qua màn Librarian login riêng
//       setShowUserLogin(true);
//     }
//   };

//   return (
//     <div className="home-container">
//       {/* header */}
//       <Header onLoginClick={() => setShowRole(true)} />

//       {/* Role chọn người dùng */}
//       {showRole && <Role onSelect={handleSelectRole} />}

//       {/* Form Login */}
//       {showUserLogin && <UserLogin onBack={() => setShowUserLogin(false)} />}

//       {/* banner */}
//       <div className="between-container">
//         <section className="home-banner">
//           <div
//             className="banner"
//             style={{
//               backgroundImage: `url(${LibBanner})`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//             }}
//           >
//             <div className="between-content">
//               <p className="content-quote">Your reading journey starts here.</p>
//               <h1 className="content-title">
//                 PRO LIB
//                 <br />
//                 PORTAL
//               </h1>
//               <p className="content-subtitle">
//                 Discover and borrow your favourite books anytime...
//               </p>
//             </div>
//           </div>
//         </section>
//       </div>

//       <div className="books-container">
//         <section className="books-title">BOOKS</section>
//       </div>
//     </div>
//   );
// };

// export default HomePage;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";
import LibBanner from "../assets/banner-lib.jpg";
import Header from "../components/Header.jsx";
import Role from "../components/Role.jsx";
import BookCard from "../components/BookCard.jsx";
// import Cover1 from "../assets/dora 1-12.webp";
// import Cover2 from "../assets/dora 14.jpg";
// import Cover3 from "../assets/doraemon-truyen-ngan-tap-4.jpg";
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

        {/* <div className="book-grid">  */}
          {/* Thẻ Sách 1 */}
          {/* <BookCard 
            title="Doraemon VOL. 1"
            author="Fujiko F. Fujio"
            volume="Vol. 1 (Chương đặc biệt)"
            coverImage={Cover1}
          /> */}
          {/* Thẻ Sách 2 */}
          {/* <BookCard 
            title="Doraemon"
            author="Fujiko F. Fujio"
            volume="Tập 14"
            coverImage={Cover2}
          /> */}
          {/* Thẻ Sách 3 */}
          {/* <BookCard 
            title="Doraemon"
            author="Fujiko F. Fujio"
            volume="Tập 4"
            coverImage={Cover3}
          />      
    </div> */}
      </div>
    </div>
  );
};

export default HomePage;
