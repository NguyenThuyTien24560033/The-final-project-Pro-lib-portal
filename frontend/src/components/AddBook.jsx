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
    location: "",
  });
  const [previewUrl, setPreviewUrl] = useState("");

  // Nếu là user, không cho truy cập
  if (role !== "librarian") {
    return (
      <div className="not-allowed">
        <h2>You do not have permission to add books.</h2>
      </div>
    );
  }

  // Xử lý thay đổi input
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
  try {
    await axios.post("http://localhost:3000/api/books", newBook, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert("Book added successfully!");
    navigate("/books");
  } catch (err) {
    console.error("Error when adding book:", err);
    alert("Could not add book!");
  }
};


  return (
    <div className="add-container">
      <div className="add-book-container">
      <h2>Add new book.</h2>

      <div className="add-book-form">
        <input
          type="text"
          name="title"
          placeholder="title"
          value={newBook.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="author"
          value={newBook.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="category"
          value={newBook.category}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="description"
          value={newBook.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="totalCopies"
          placeholder="totalCopies"
          value={newBook.totalCopies}
          onChange={handleChange}
        />
        <input
          type="number"
          name="availableCopies"
          placeholder="availableCopies"
          value={newBook.availableCopies}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={newBook.location}
          onChange={handleChange}
        />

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
    </div>
  );
};

export default AddBook;
