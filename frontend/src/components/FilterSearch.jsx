// // // src/components/FilterBook.jsx
// // import React, { useEffect, useState } from "react";
// // import { useNavigate, useSearchParams } from "react-router-dom";

// // const removeDiacritics = (str) =>
// //   str
// //     .normalize("NFD")
// //     .replace(/\p{Diacritic}/gu, "") // remove combining diacritics (ES2020+)
// //     .toLowerCase();

// // const FilterBook = () => {
// //   const [filteredBooks, setFilteredBooks] = useState([]);
// //   const [allBooks, setAllBooks] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const navigate = useNavigate();
// //   const [searchParams] = useSearchParams();
// //   const searchKeyword = searchParams.get("title") || "";

// //   useEffect(() => {
// //     const fetchBooks = async () => {
// //       try {
// //         const res = await fetch("http://localhost:3000/api/books");
// //         const data = await res.json();
// //         setAllBooks(data || []);
// //         setFilteredBooks(data || []);
// //         setLoading(false);
// //       } catch (error) {
// //         console.error("Lỗi khi lấy danh sách sách:", error);
// //         setLoading(false);
// //       }
// //     };
// //     fetchBooks();
// //   }, []);

// //   useEffect(() => {
// //     if (!searchKeyword) {
// //       setFilteredBooks(allBooks);
// //       return;
// //     }

// //     const keywordLower = removeDiacritics(searchKeyword.trim());
// //     const keywords = keywordLower.split(/\s+/).filter(Boolean);

// //     const results = allBooks.filter((book) => {
// //       const title = book.title ? removeDiacritics(String(book.title)) : "";
// //       const author = book.author ? removeDiacritics(String(book.author)) : "";

// //       // trả về true nếu title hoặc author chứa ít nhất 1 trong các từ khóa
// //       return (
// //         keywords.some((w) => title.includes(w)) ||
// //         keywords.some((w) => author.includes(w))
// //       );
// //     });

// //     setFilteredBooks(results);
// //   }, [allBooks, searchKeyword]);

// //   if (loading) return <p>Đang tải sách...</p>;

// //   return (
// //     <div className="book-list">
// //       {searchKeyword && (
// //         <h2 className="search-result-header">
// //           Kết quả tìm kiếm cho: <strong>"{searchKeyword}"</strong>
// //         </h2>
// //       )}

// //       {filteredBooks.length === 0 ? (
// //         <p>
// //           {searchKeyword
// //             ? `Không tìm thấy sách nào khớp với từ khóa: "${searchKeyword}".`
// //             : "Chưa có sách nào trong thư viện."}
// //         </p>
// //       ) : (
// //         <div className="book-grid">
// //           {filteredBooks.map((book) => (
// //             <div
// //               key={book._id}
// //               className="book-card"
// //               onClick={() => navigate(`/books/${book._id}`)}
// //               style={{ cursor: "pointer" }}
// //             >
// //               <img
// //                 src={book.coverImage || "https://placehold.co/200x300?text=No+Image"}
// //                 alt={book.title}
// //                 className="book-cover"
// //               />
// //               <h3>{book.title}</h3>
// //               <p>Tác giả: {book.author}</p>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default FilterBook;



// import React, { useEffect, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// const FilterSearch = () => {
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();

//   // 🧭 type = "book" hoặc "user"
//   const type = searchParams.get("type") || "book";
//   const keyword = (searchParams.get("keyword") || "").toLowerCase().trim();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const url1 =
//           type === "user"
//             "http://localhost:3000/api/books";

//             const url2 =
//           type === "user"
//             ? "http://localhost:3000/api/users"
//             : "http://localhost:3000/api/books";
//         const res1 = await fetch(url1);
//          const res2 = await fetch(url2);
//         const data1 = await res1.json();
//          const data2 = await res2.json();

//         // lọc theo keyword
//         const filtered1 = data1.filter((item) => {
//           if (type === "user") {
//             const titleMatch =
//               item.title && item.title.toLowerCase().includes(keyword);
//             const authorMatch =
//               item.author && item.author.toLowerCase().includes(keyword);
//             return titleMatch || authorMatch;
//           }
//         });

//         // lọc theo keyword
//         const filtered2 = data2.filter((item) => {
//           if (type === "librarian") {
//             const nameMatch =
//               item.name && item.name.toLowerCase().includes(keyword);
//             const emailMatch =
//               item.email && item.email.toLowerCase().includes(keyword);
//             return nameMatch || emailMatch;
//           } else {
//             const titleMatch =
//               item.title && item.title.toLowerCase().includes(keyword);
//             const authorMatch =
//               item.author && item.author.toLowerCase().includes(keyword);
//             return titleMatch || authorMatch;
//           }
//         });

//         setResults(filtered1);
//         setResults(filtered2);
//       } catch (error) {
//         console.error("Lỗi khi lọc:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
    

//     fetchData();
//   }, [type, keyword]);

//   if (loading) return <p>Đang tải dữ liệu...</p>;

//   return (
//     <div className="filter-page">
//       <h2>
//         {type === "user" ? "Kết quả tìm kiếm người dùng" : "Kết quả tìm kiếm sách"}
//         {keyword && ` cho: "${keyword}"`}
//       </h2>

//       {results.length === 0 ? (
//         <p>Không tìm thấy kết quả nào phù hợp.</p>
//       ) : (
//         <div className="result-grid">
//           {results.map((item) => (
//             <div
//               key={item._id}
//               className="result-card"
//               onClick={() =>
//                 navigate(
//                   type === "user"
//                     `/books/${item._id}`,
//                   type === "librarian"
//                     ? `/users/${item._id}`
//                     : `/books/${item._id}`
//                 )
//               }
//               style={{
//                 cursor: "pointer",
//                 border: "1px solid #ddd",
//                 borderRadius: "12px",
//                 padding: "12px",
//                 margin: "10px",
//                 width: "200px",
//               }}
//             >
//               {type === "book" ? (
//                 <>
//                   <img
//                     src={item.coverImage || "https://placehold.co/200x300?text=No+Image"}
//                     alt={item.title}
//                     style={{ width: "100%", borderRadius: "8px" }}
//                   />
//                   <h3>{item.title}</h3>
//                   <p>Tác giả: {item.author}</p>
//                 </>
//               ) : (
//                 <>
//                   <img
//                     src={item.avatar || "https://placehold.co/100x100?text=User"}
//                     alt={item.name}
//                     style={{ width: "100px", height: "100px", borderRadius: "50%" }}
//                   />
//                   <h3>{item.name}</h3>
//                   <p>{item.email}</p>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FilterSearch;




// import React, { useEffect, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// // 👉 Hàm loại bỏ dấu tiếng Việt để tìm kiếm dễ hơn
// const removeDiacritics = (str) =>
//   str
//     .normalize("NFD")
//     .replace(/\p{Diacritic}/gu, "")
//     .toLowerCase();

// const FilterSearch = () => {
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();

//   // 🧭 type = "book" | "user" | "librarian"
//   const type = searchParams.get("type") || "book";
//   const keyword = removeDiacritics(searchParams.get("keyword") || "").trim();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // ✅ Xác định API tương ứng theo type
//         let url = "";
//         if (type === "librarian") {
//           url = "http://localhost:3000/api/users";
//           url = "http://localhost:3000/api/books";
//         } else if(type === "user"){
//           url = "http://localhost:3000/api/books";
//         }

//         const res = await fetch(url);
//         const data = await res.json();

//         // ✅ Lọc kết quả theo keyword
//         const filtered = data.filter((item) => {
//           if (type === "user" || type === "librarian") {
//             const nameMatch =
//               item.name &&
//               removeDiacritics(item.name).includes(keyword);
//             const emailMatch =
//               item.email &&
//               removeDiacritics(item.email).includes(keyword);
//             return nameMatch || emailMatch;
//           } else {
//             const titleMatch =
//               item.title &&
//               removeDiacritics(item.title).includes(keyword);
//             const authorMatch =
//               item.author &&
//               removeDiacritics(item.author).includes(keyword);
//             return titleMatch || authorMatch;
//           }
//         });

//         setResults(filtered);
//       } catch (error) {
//         console.error("Lỗi khi lọc:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [type, keyword]);

//   if (loading) return <p>Đang tải dữ liệu...</p>;

//   return (
//     <div className="filter-page">
//       <h2 className="search-result-header">
//         {type === "user"
//           ? "Kết quả tìm kiếm người dùng"
//           : type === "librarian"
//           ? "Kết quả tìm kiếm thủ thư"
//           : "Kết quả tìm kiếm sách"}
//         {keyword && (
//           <>
//             {" "}
//             cho: <strong>"{keyword}"</strong>
//           </>
//         )}
//       </h2>

//       {results.length === 0 ? (
//         <p>Không tìm thấy kết quả nào phù hợp.</p>
//       ) : (
//         <div className="result-grid">
//           {results.map((item) => (
//             <div
//               key={item._id}
//               className="result-card"
//               onClick={() => {
//                 // ✅ Điều hướng tới trang chi tiết tương ứng
//                 if (type === "user" || type === "librarian")
//                   navigate(`/users/${item._id}`);
//                 else navigate(`/books/${item._id}`);
//               }}
              
//             >
//               {type === "book" ? (
//                 <>
//                   <img
//                     src={
//                       item.coverImage ||
//                       "https://placehold.co/200x300?text=No+Image"
//                     }
//                     alt={item.title}
                    
//                   />
//                   <h3>{item.title}</h3>
//                   <p>Tác giả: {item.author}</p>
//                 </>
//               ) : (
//                 <>
//                   <img
//                     src={
//                       item.avatar ||
//                       "https://placehold.co/100x100?text=User"
//                     }
//                     alt={item.name}
                    
//                   />
//                   <h3>{item.name}</h3>
//                   <p>{item.email}</p>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default FilterSearch;




import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type") || "book"; // book/user
  const keyword = (searchParams.get("keyword") || "").toLowerCase().trim();

  useEffect(() => {
    const fetchData = async () => {
      try {
        let url;

        if (type === "book") {
          url = "http://localhost:3000/api/books";
        } else if (type === "user") {
          url = "http://localhost:3000/api/users";
        }

        const res = await fetch(url);
        const data = await res.json();

        // lọc theo keyword
        const filtered = data.filter((item) => {
          if (type === "book") {
            return (
              item.title?.toLowerCase().includes(keyword) ||
              item.author?.toLowerCase().includes(keyword)
            );
          }

          if (type === "user") {
            return (
              item.name?.toLowerCase().includes(keyword) ||
              item.email?.toLowerCase().includes(keyword)
            );
          }
        });

        setResults(filtered);
      } catch (err) {
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [keyword, type]);

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="filter-page">
      <h2>
        {type === "book" ? "Kết quả tìm kiếm sách" : "Kết quả tìm kiếm người dùng"}  
        {keyword && ` cho: "${keyword}"`}
      </h2>

      {results.length === 0 ? (
        <p>Không tìm thấy kết quả nào phù hợp.</p>
      ) : (
        <div className="result-grid">
          {results.map((item) =>
            type === "book" ? (
              <div
                key={item._id}
                className="book-card"
                onClick={() => navigate(`/books/${item._id}`)}
              >
                <img
                  src={item.coverImage || "https://placehold.co/200x300?text=No+Image"}
                  className="book-cover"
                />
                <h3>{item.title}</h3>
                <p>Author: {item.author}</p>
              </div>
            ) : (
              <div
  key={item._id}
  className="user-card"
  onClick={() => navigate(`/users/${item._id}`)}
  style={{ cursor: "pointer" }}
>
  <h3>{item.name}</h3>
  <p>{item.email}</p>
</div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default FilterSearch;

