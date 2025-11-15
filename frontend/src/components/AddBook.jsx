import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddBook.css";

const AddBook = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "user"; // chỉ librarian mới được thêm
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    totalCopies: 1,
    availableCopies: 1,
    coverImage: "",
  });
  const [previewUrl, setPreviewUrl] = useState("");

  // 🟢 Nếu là user, không cho truy cập
  if (role !== "librarian") {
    return (
      <div className="not-allowed">
        <h2>⛔ Bạn không có quyền thêm sách</h2>
      </div>
    );
  }

  // ✏️ Xử lý thay đổi input
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  // 💾 Lưu sách mới
  // const handleSave = async () => {
  //   try {
  //     await axios.post("http://localhost:3000/api/books", newBook);
  //     alert("Thêm sách thành công!");
  //     navigate("/books");
  //   } catch (err) {
  //     console.error("Lỗi khi thêm sách:", err);
  //     alert("Không thể thêm sách!");
  //   }
  // };

  const handleSave = async () => {
  try {
    await axios.post("http://localhost:3000/api/books", newBook, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert("Thêm sách thành công!");
    navigate("/books");
  } catch (err) {
    console.error("Lỗi khi thêm sách:", err);
    alert("Không thể thêm sách!");
  }
};


  return (
    <div className="add-book-container">
      <h2>Thêm sách mới</h2>

      <div className="add-book-form">
        <input
          type="text"
          name="title"
          placeholder="Tên sách"
          value={newBook.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Tác giả"
          value={newBook.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="Thể loại"
          value={newBook.category}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Mô tả"
          value={newBook.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="totalCopies"
          placeholder="Tổng số lượng"
          value={newBook.totalCopies}
          onChange={handleChange}
        />
        <input
          type="number"
          name="availableCopies"
          placeholder="Số lượng còn lại"
          value={newBook.availableCopies}
          onChange={handleChange}
        />
        {/* <input
          type="text"
          name="coverImage"
          placeholder="Link ảnh bìa"
          value={newBook.coverImage}
          onChange={handleChange}
        /> */}

        <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewBook({ ...newBook, coverImage: reader.result }); // base64
        setPreviewUrl(reader.result); // preview luôn
      };
      reader.readAsDataURL(file);
    }
  }}
/>





        <div className="form-buttons">
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
          <button
            className="btn-cancel"
            onClick={() => navigate("/books")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBook;
