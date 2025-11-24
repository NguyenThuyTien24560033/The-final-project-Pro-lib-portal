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
        console.error("Error retrieving book details:", error);
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <p>Processing...</p>;
  if (!book) return <p>Book not found.</p>;


const handleDelete = async () => {
  if (confirm("Are you sure you want to delete this book?")) {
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
        alert(data.message);
        navigate("/books");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error when deleting book:", error);
      alert("Deletion failed.");
    }
  }
};

//  Mượn sách
const handleBorrow = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Please log in before borrowing a book!");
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
      alert("Book borrowed successfully!");
      // Cập nhật lại số lượng sách trên UI
      setBook((prev) => ({
        ...prev,
        availableCopies: prev.availableCopies - 1,
      }));
    } else {
      alert(data.message || "Book borrowing failed!");
    }
  } catch (error) {
    console.error("Error when borrowing book:", error);
    alert("An error occurred while borrowing the book.");
  }
};

// Trả sách
const handleReturn = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    alert("Please log in!");
    return;
  }

  try {
    // Gọi API lấy danh sách loans để tìm loan của user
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
      alert("Book to be returned not found!");
      return;
    }

    // Gọi API trả sách
    const res = await fetch(
      `http://localhost:3000/api/loans/${userLoan._id}/return`,
      {
        method: "PUT",
      }
    );

    const data = await res.json();
    if (res.ok) {
      alert("Book returned successfully!");
      setBook((prev) => ({
        ...prev,
        availableCopies: prev.availableCopies + 1,
      }));
    } else {
      alert(data.message || "Book return failed!");
    }
  } catch (error) {
    console.error("Error when returning book:", error);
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
        <p><strong>Vị trí:</strong> {book.location}</p>
        <p><strong>Tổng số bản:</strong> {book.totalCopies}</p>
        <p><strong>Bản còn lại:</strong> {book.availableCopies}</p>

        {/* Nếu là user thì hiện nút Borrow */}
        {role === "user" && (
          <button onClick={handleBorrow} className="btn btn-borrow">
            Borrow
          </button>
        )}

        {/* Nếu là librarian thì hiện Edit / Delete */}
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

