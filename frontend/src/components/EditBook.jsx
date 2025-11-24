import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";
import "./EditBook.css";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState({
    "title": "...",
    "author": "...",
    "description": "...",
    "category": "",
    "location": "",
    "totalCopies": 1,
    "availableCopies": 1,
    "coverImage": "..."
  });
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  //Lấy dữ liệu cũ khi component mount
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/books/${id}`);
        setBook(res.data); //set dữ liệu cũ vào form
        setPreviewUrl(res.data.coverImage || "");
      } catch (err) {
        toast.error("Could not load book information.");
        console.error(err);
      }
    };
    fetchBook();
  }, [id]);

  //Xử lý khi submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`http://localhost:3000/api/books/${id}`, book);
      toast.success("Book updated successfully!");
      navigate("/books");
    } catch (err) {
      toast.error("Error when updating book!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

    const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBook({ ...book, coverImage: reader.result }); // lưu base64
        setPreviewUrl(reader.result); // preview luôn
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="edit-container">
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
        <input
          type="text"
          placeholder="Category"
          value={book.category}
          onChange={(e) => setBook({ ...book, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Location"
          value={book.location}
          onChange={(e) => setBook({ ...book, location: e.target.value })}
        />
        <input
          type="number"
          placeholder="TotalBooks"
          value={book.totalCopies}
          onChange={(e) => setBook({ ...book, totalCopies: e.target.value })}
        />
        <input
          type="number"
          placeholder="availableBooks"
          value={book.availableCopies}
          onChange={(e) => setBook({ ...book, availableCopies: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={book.coverImage || ""}
          onChange={(e) => {
            setBook({ ...book, coverImage: e.target.value });
            setPreviewUrl(e.target.value); // preview luôn khi nhập URL
          }}
        />
        <input type="file" accept="image/*" onChange={handleFileChange} />

        {/* Preview */}
        {previewUrl && (
          <div className="image-preview">
            <img src={previewUrl} alt="Book cover preview" />
          </div>
        )}

        <div className="form-buttons">
          <button type="submit" className="btn-save" disabled={loading}>
            {loading ? "Updating..." : "Save Changes"}
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/books")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
  );
};

export default EditBook;
