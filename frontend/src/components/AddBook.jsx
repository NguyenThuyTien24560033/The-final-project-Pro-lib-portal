import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";
import "./AddBook.css";

const AddBook = () => {
  const navigate = useNavigate();
  let role= localStorage.getItem("role")||"user"
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    totalCopies: 1,
    availableCopies: 1,
    location: "",
  });
 
  if (role !== "librarian") {
  return <p>You are not authorized to add books.</p>;
}
  
  const handleChange = (e) => {
   
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

   // khai báo hàm handleFileChange xử lý khi users chọn file ảnh
    const handleFileChange = (e) => {
      
      // lấy file đầu tiên
      const file = e.target.files[0]; 
      // nếu file ko tồn tại thì dừng
      if (!file) return;
      // đọc file client-side (từ <input type="file" />) và lưu vào reader
      const reader = new FileReader();
      // reader.onloadend : callback gọi sau khi đọc file xong
      reader.onloadend = () => {
        // cập nhật state book với coverImage là data URL:data:image/png;base64,... được lấy từ reader.result
        setNewBook({ ...newBook, coverImage: reader.result });
      }
      reader.readAsDataURL(file);
      ;}

  const handleSave = async () => {
   
  try {
    await axios.post("http://localhost:3000/api/books", newBook, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    toast.success("Book added successfully!");
    navigate("/books");
  } catch (err) {
    console.error("Error when adding book:", err);
    toast.error("Could not add book!");
  }
};

  

  return (
    <div className="add-container">
      <div className="add-book-container">
      {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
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

        <input type="file" accept="image/*" onChange={handleFileChange} />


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
