// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";

// const EditBook = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [book, setBook] = useState({
//     title: "",
//     author: "",
//     category: "",
//     description: "",
//     totalCopies: 1,
//     availableCopies: 1,
//     coverImage: "",
//   });
//   const [loading, setLoading] = useState(true);

//   // 🧡 Lấy thông tin sách theo ID
//   useEffect(() => {
//     const fetchBook = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/books/${id}`);
//         const data = await res.json();
//         setBook(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Lỗi khi tải dữ liệu sách:", error);
//         setLoading(false);
//       }
//     };
//     fetchBook();
//   }, [id]);

//   // 🩵 Cập nhật state khi người dùng nhập form
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setBook((prev) => ({ ...prev, [name]: value }));
//   };

//   // 🟢 Gửi request cập nhật
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch(`http://localhost:3000/api/books/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(book),
//       });
//       if (res.ok) {
//         alert("Cập nhật sách thành công!");
//         navigate(`/books/${id}`);
//       } else {
//         alert("Lỗi khi cập nhật sách!");
//       }
//     } catch (error) {
//       console.error("Lỗi khi cập nhật:", error);
//       alert("Cập nhật thất bại!");
//     }
//   };

//   if (loading) return <p>Đang tải dữ liệu...</p>;

//   return (
//     <div className="edit-book-container">
//       <h2>Chỉnh sửa thông tin sách</h2>
//       <form onSubmit={handleSubmit} className="edit-book-form">
//         <label>Tiêu đề:</label>
//         <input type="text" name="title" value={book.title} onChange={handleChange} required />

//         <label>Tác giả:</label>
//         <input type="text" name="author" value={book.author} onChange={handleChange} required />

//         <label>Thể loại:</label>
//         <input type="text" name="category" value={book.category} onChange={handleChange} />

//         <label>Mô tả:</label>
//         <textarea name="description" value={book.description} onChange={handleChange} />

//         <label>Tổng số bản:</label>
//         <input type="number" name="totalCopies" value={book.totalCopies} onChange={handleChange} />

//         <label>Bản còn lại:</label>
//         <input type="number" name="availableCopies" value={book.availableCopies} onChange={handleChange} />

//         <label>Ảnh bìa (URL):</label>
//         <input type="text" name="coverImage" value={book.coverImage} onChange={handleChange} />

//         <button type="submit" className="btn btn-edit">Lưu thay đổi</button>
//       </form>
//     </div>
//   );
// };

// export default EditBook;


import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({
    // title: "",
    // author: "",
    // description: "",
    // coverImage: "", 
  "title": "...",
  "author": "...",
  "description": "...",
  "coverImage": "..."
  });
  const [loading, setLoading] = useState(false);

  // 🟢 Lấy dữ liệu cũ khi component mount
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/books/${id}`);
        setBook(res.data); // ✅ set dữ liệu cũ vào form
      } catch (err) {
        toast.error("Không tải được thông tin sách");
        console.error(err);
      }
    };
    fetchBook();
  }, [id]);

  // 🟢 Xử lý khi submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`http://localhost:3000/api/books/${id}`, book);
      toast.success("Cập nhật sách thành công!");
      navigate("/books");
    } catch (err) {
      toast.error("Lỗi khi cập nhật sách!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-book-container">
      <Toaster position="top-center" />
      <h2>Edit Book</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={book.title}
          onChange={(e) => setBook({ ...book, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Author"
          value={book.author}
          onChange={(e) => setBook({ ...book, author: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={book.description}
          onChange={(e) => setBook({ ...book, description: e.target.value })}
        />
        {/* <input
          type="text"
          placeholder="Image URL"
          value={book.image}
          onChange={(e) => setBook({ ...book, image: e.target.value })}
        /> */}
        <input
  type="text"
  placeholder="Image URL"
  value={book.coverImage || ""}   // tránh undefined
  onChange={(e) =>
    setBook({ ...book, coverImage: e.target.value })
  }
/>

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditBook;
