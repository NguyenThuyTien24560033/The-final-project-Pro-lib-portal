// import hook useState tạo state trong component function
import { useState } from "react";
// import Hook useNaviage dùng để điều hướng
import { useNavigate } from "react-router-dom";
// import axios thay cho fetch gọi API bakend
import axios from "axios";
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";
//import css
import "./AddBook.css";

//khai báo hàm AddBook xử lí việc thêm sách
const AddBook = () => {
  //điều hướng
  const navigate = useNavigate();
  //đến localStorage lấy dữ liệu theo key role nếu ko có thì mặc định là user
  let role= localStorage.getItem("role")||"user"
  //state newBook với các giá trị khởi tạo ban đầu, hàm cập nhật state setNewBook dùng để cập nhật giá trị khi thay đổi
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    totalCopies: 1,
    availableCopies: 1,
    location: "",
  });
 //trường hợp role ko phải là librarian thì dừng lại và báo text
  if (role !== "librarian") {
  return <p>You are not authorized to add books.</p>;
}
  
//khai báo hàm handleChange xử lí việc thay đổi giá trị của state
  const handleChange = (e) => {
//  ...newBook lấy toàn bộ data của object cũ, tạo thành 1 object mới
// [e.target.name]: e.target.value ghi đè những trường dữ liệu muốn thay đổi
// lưu vào hàm cập nhật setNewBook => cập nhật sate newBook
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
      //bắt đầu đọc file, chuyển thành base64 và kích hoạt onloadend
      reader.readAsDataURL(file);
      ;}

  //khai báo hàm handleSave để lưu 
  const handleSave = async () => {
   
   
    // check số lượng sách hợp lệ ko
        if (newBook.availableCopies > newBook.totalCopies) {
          toast.error("Available copies cannot exceed total copies" );
          return ;
        }
        if (newBook.totalCopies < 1) {
          toast.error("Total copies must be at least 1");
          return;
        }
        if (newBook.availableCopies < 0) {
          toast.error("Available copies cannot be negative" );
          return;
        }
        try {
          // dùng axios gọi API backend phương thức POST với endpoint http://localhost:3000/api/books truyền state newBook
          await axios.post("http://localhost:3000/api/books", newBook, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          //thông báo thành công
          toast.success("Book added successfully!");
          //điều hướng về book
          navigate("/books");
          //nếu có lỗi thì bắt lỗi và báo lỗi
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
      {/* tiêu đề */}
      <h2>Add new book.</h2>

      <div className="add-book-form">
      {/* tiêu đề */}
        <input
          type="text"
          name="title"
          placeholder="title"
          value={newBook.title}
          onChange={handleChange}
        />
        {/* tác giả */}
        <input
          type="text"
          name="author"
          placeholder="author"
          value={newBook.author}
          onChange={handleChange}
        />
        {/* thể loại sách */}
        <input
          type="text"
          name="category"
          placeholder="category"
          value={newBook.category}
          onChange={handleChange}
        />
        {/* phần mô tả sách */}
        <textarea
          name="description"
          placeholder="description"
          value={newBook.description}
          onChange={handleChange}
        />
        {/* tổng số sách mà thư viện sở hữu */}
        <input
          type="number"
          name="totalCopies"
          placeholder="totalCopies"
          value={newBook.totalCopies}
          onChange={handleChange}
        />
        {/* số sách còn lại có sẵn trong thư viện */}
        <input
          type="number"
          name="availableCopies"
          placeholder="availableCopies"
          value={newBook.availableCopies}
          onChange={handleChange}
        />
        {/* location field */}
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={newBook.location}
          onChange={handleChange}
        />

        {/* chọn file ảnh từ máy chấp nhận các file ảnh image/... khi có thay đổi thì gọi hàm handleFileChange xử lí */}
        <input type="file" accept="image/*" onChange={handleFileChange} />


        <div className="form-buttons">
        {/* khi click Save thì gọi hàm handleSave ra xử lí */}
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
          {/* khi click Cancel thì điều hướng về path /books */}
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
// export mặc định hàm AddBook
export default AddBook;
