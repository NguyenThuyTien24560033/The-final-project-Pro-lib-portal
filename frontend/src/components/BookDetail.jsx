

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const BookDetail = () => {
//   const { id } = useParams(); // lấy id từ URL
//   const [book, setBook] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBook = async () => {
//       try {
//         const res = await fetch(`http://localhost:3000/api/books/${id}`);
//         const data = await res.json();
//         setBook(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Lỗi khi lấy chi tiết sách:", error);
//         setLoading(false);
//       }
//     };
//     fetchBook();
//   }, [id]);

//   if (loading) return <p>Đang tải...</p>;
//   if (!book) return <p>Không tìm thấy sách.</p>;

//   return (
//     <div className="book-detail">
//       <img
//         src={book.coverImage || "https://placehold.co/300x400?text=No+Image"}
//         alt={book.title}
//         className="book-cover-large"
//       />
//       <div className="book-info">
//         <h2>{book.title}</h2>
//         <p><strong>Tác giả:</strong> {book.author}</p>
//         <p><strong>Thể loại:</strong> {book.category}</p>
//         <p><strong>Mô tả:</strong> {book.description}</p>
//         <p><strong>Tổng số bản:</strong> {book.totalCopies}</p>
//         <p><strong>Bản còn lại:</strong> {book.availableCopies}</p>
//       </div>
//     </div>
//   );
// };

// export default BookDetail;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BookDetail.css" 

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
//   const role = localStorage.getItem("role");
let role = null;
const userString = localStorage.getItem("user");
  if (userString) {
      try {
          const userObj = JSON.parse(userString);
          role = userObj.role; // Lấy role từ đối tượng user
      } catch (e) {
          console.error("Lỗi parse JSON user:", e);
      }
  }

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/books/${id}`);
        const data = await res.json();
        setBook(data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi lấy chi tiết sách:", error);
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <p>Đang tải...</p>;
  if (!book) return <p>Không tìm thấy sách.</p>;

  // 🧡 Hàm xử lý xóa sách (chỉ librarian mới thấy)
//   const handleDelete = async () => {
//     if (confirm("Bạn có chắc muốn xóa sách này không?")) {
//       try {
//         await fetch(`http://localhost:3000/api/books/${id}`, {
//           method: "DELETE",
//         });
//         alert("Đã xóa sách!");
//         navigate("/books");
//       } catch (error) {
//         console.error("Lỗi khi xóa sách:", error);
//         alert("Xóa thất bại.");
//       }
//     }
//   };
const handleDelete = async () => {
  if (confirm("Bạn có chắc muốn xóa sách này không?")) {
    try {
      const role = localStorage.getItem("role");

      const res = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }), // Gửi role sang backend
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ " + data.message);
        navigate("/books");
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error("Lỗi khi xóa sách:", error);
      alert("Xóa thất bại.");
    }
  }
};
//   // 💚 Hàm xử lý mượn sách (chỉ user thấy)
//   const handleBorrow = () => {
//     alert(`Bạn đã mượn sách: ${book.title}`);
//     // TODO: gọi API borrow sau này
//   };

// 🟢 Mượn sách
const handleBorrow = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Vui lòng đăng nhập trước khi mượn sách!");
    return;
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 30); // Mượn 7 ngày chẳng hạn

  try {
    const res = await fetch("http://localhost:3000/api/loans/borrow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        bookId: id,
        dueDate,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Mượn sách thành công!");
      // Cập nhật lại số lượng sách trên UI
      setBook((prev) => ({
        ...prev,
        availableCopies: prev.availableCopies - 1,
      }));
    } else {
      alert(data.message || "Mượn sách thất bại!");
    }
  } catch (error) {
    console.error("Lỗi khi mượn sách:", error);
    alert("Có lỗi xảy ra khi mượn sách");
  }
};

// 🔵 Trả sách
const handleReturn = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Vui lòng đăng nhập!");
    return;
  }

  try {
    // 🟡 Gọi API lấy danh sách loans để tìm loan của user
    const resLoans = await fetch("http://localhost:3000/api/loans");
    const allLoans = await resLoans.json();

    // Tìm loan cần trả
    const userLoan = allLoans.find(
      (l) =>
        l.user.email === user.email &&
        l.book._id === id &&
        l.status === "borrowed"
    );

    if (!userLoan) {
      alert("Không tìm thấy sách cần trả!");
      return;
    }

    // 🟢 Gọi API trả sách
    const res = await fetch(
      `http://localhost:3000/api/loans/${userLoan._id}/return`,
      {
        method: "PUT",
      }
    );

    const data = await res.json();
    if (res.ok) {
      alert("Trả sách thành công!");
      setBook((prev) => ({
        ...prev,
        availableCopies: prev.availableCopies + 1,
      }));
    } else {
      alert(data.message || "Trả sách thất bại!");
    }
  } catch (error) {
    console.error("Lỗi khi trả sách:", error);
  }
};

  return (
    <div className="book-detail">
      <img
        src={book.coverImage || "https://placehold.co/300x400?text=No+Image"}
        alt={book.title}
        className="book-cover-large"
      />
      <div className="book-info">
        <h2>{book.title}</h2>
        <p><strong>Tác giả:</strong> {book.author}</p>
        <p><strong>Thể loại:</strong> {book.category}</p>
        <p><strong>Mô tả:</strong> {book.description}</p>
        <p><strong>Tổng số bản:</strong> {book.totalCopies}</p>
        <p><strong>Bản còn lại:</strong> {book.availableCopies}</p>

        {/* 🟢 Nếu là user thì hiện nút Borrow */}
        {role === "user" && (
          <button onClick={handleBorrow} className="btn btn-borrow">
            Borrow
          </button>
        )}

        {/* 🟠 Nếu là librarian thì hiện Edit / Delete */}
        {role === "librarian" && (
          <div className="admin-buttons">
            <button
              onClick={() => navigate(`/books/edit/${book._id}`)}
              className="btn btn-edit"
            >
              Edit
            </button>
            <button onClick={handleDelete} className="btn btn-delete">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetail;

