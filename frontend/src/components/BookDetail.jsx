import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BookDetail.css" 
import { Toaster, toast } from "sonner";

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

let role = null;
const userString = localStorage.getItem("user");
  if (userString) {
      try {
          const user = JSON.parse(userString);
          role = user.role; 
      } catch (e) {
          console.error("Err parsing:", e);
      }
  }

  // gửi req lên API và nhận về res về dữ liệu chi tiết của 1 quyển sách theo id, chạy lại mỗi khi id sách đổi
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

// hàm xóa sách
const handleDelete = async () => {
  if (confirm("Are you sure you want to delete this book?")) {
    try {
      const role = localStorage.getItem("role");

      const res = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }), 
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);
        navigate("/books");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error when deleting book:", error);
      toast.error("Deletion failed.");
    }
  }
};

//  Mượn sách
const handleBorrow = async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    toast.error("Please log in before borrowing a book!");
    return;
  }


  try {
    const res = await fetch("http://localhost:3000/api/loans/borrow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        bookId: id,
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
      toast.error(data.message || "Book borrowing failed!");
    }
  } catch (error) {
    console.error("Error when borrowing book:", error);
    toast.error("An error occurred while borrowing the book.");
  }
};


  return (
    <div className="book-detail">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      <img
        src={book.coverImage || "https://placehold.co/300x400?text=No+Image"}
        alt={book.title}
        className="book-cover-large"
      />
      <div className="book-info">
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Category:</strong> {book.category}</p>
        <p><strong>Description:</strong> {book.description}</p>
        <p><strong>Location:</strong> {book.location}</p>
        <p><strong>the total number of books:</strong> {book.totalCopies}</p>
        <p><strong>Available:</strong> {book.availableCopies}</p>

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