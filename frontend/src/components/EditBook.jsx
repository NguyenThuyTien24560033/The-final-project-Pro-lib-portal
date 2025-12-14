// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useState, useEffect } from "react";
// import Hook useNaviage dùng để điều hướng
// import Hook userParams để lấy tham số động từ URL, ở đây là id
import { useParams, useNavigate } from "react-router-dom";
// import axios thay cho fetch gọi API bakend
import axios from "axios";
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";
//import css
import "./EditBook.css";

// khai báo hàm EditBook để xử lí việc edit sách
const EditBook = () => {
  // lấy trường id bằng hook useParams
  const { id } = useParams();
  // hook điều hướng
  const navigate = useNavigate();
  // input state book với các trường có giá trị mặc định và hàm cập nhật state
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
  // state loading với giá trị ban đầu là false và hàm cập nhật state setLoading
  const [loading, setLoading] = useState(false);
 

  //  useEffect sẽ chạy lại nếu id thay đổi
  useEffect(() => {
    // khai báo hàm fetchBook lấy chi tiết sách từ API
    const fetchBook = async () => {
      try {
        // dùng axios để gửi req phương thức get lên url: http://localhost:3000/api/books/{id}
        // sau đó res sẽ trực tiếp nhận về dữ liệu dạng object JS
        const res = await axios.get(`http://localhost:3000/api/books/${id}`);
       
        // cập nhật state setBook bằng giá trị của data
        setBook(res.data); 
        
        // nếu có lỗi thì bắt lỗi và hiện thông báo lỗi
      } catch (error) {
        toast.error("Could not load book information.");
        console.error("Could not load book information.", error);
      }
    };
    // gọi hàm detchBook để thực hiện
    fetchBook();
  }, [id]);

  // khai báo hàm handleSubmit để xử lí việc submit
  const handleSubmit = async (e) => {
    // ngăn chặn việc reload mặc định của trang
    // tránh việc hàm xử lí chưa xong hoặc bị reload rồi mất dữ liệu
    e.preventDefault();
    // cập nhật state setLoading là true để báo chờ server xử lí tránh việc submit nhiều lần
    setLoading(true);

    // check số lượng sách hợp lệ ko
        if (book.availableCopies > book.totalCopies) {
          toast.error("Available copies cannot exceed total copies" );
          setLoading(false);
          return ;
        }
        if (book.totalCopies < 1) {
          toast.error("Total copies must be at least 1");
          setLoading(false);
          return;
        }
        if (book.availableCopies < 0) {
          toast.error("Available copies cannot be negative" );
          setLoading(false);
          return;
        }
        
    //dùng try..catch xử lí phần cập nhật thông tin book
    try {
      // gửi req bằng axios phương thức put tới http://localhost:3000/api/books/id
      // book là object muốn gửi lên server
      await axios.put(`http://localhost:3000/api/books/${id}`, book);
      
      // nếu ok thì báo thành công và chuyển hướng về book
      toast.success("Book updated successfully!");
      navigate("/books");
      // nếu có lỗi thì bắt lỗi và hiện thông báo lỗi
    } catch (error) {
      toast.error("Error when updating book!");
      console.error("Error when updating book!", error);
      // dù cho là thực hiện try hay catch thì cũng vào fibally để tắt loading
    } finally {
      setLoading(false);
    }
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
         setBook({ ...book, coverImage: reader.result });
       
      };
      // gọi để đọc file thành data URL
      reader.readAsDataURL(file); 
    };

    

  return (
    <div className="edit-container">
    <div className="edit-book-container">
      {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      {/* tiêu đề */}
      <h2>Edit Book</h2>
      {/* nếu nhấn submit thù gọi hàm handleSubmit để xử lí */}
      <form onSubmit={handleSubmit}>

        {/* title field */}
        <input
          type="text"
          placeholder="Title"
          value={book.title}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị title
          onChange={(e) => setBook({ ...book, title: e.target.value })}
        />

        {/* author field */}
        <input
          type="text"
          placeholder="Author"
          value={book.author}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị author
          onChange={(e) => setBook({ ...book, author: e.target.value })}
        />

        {/* descrition field là 1 khoảng text */}
        <textarea
          placeholder="Description"
          value={book.description}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị description
          onChange={(e) => setBook({ ...book, description: e.target.value })}
        />

        {/* category field */}
        <input
          type="text"
          placeholder="Category"
          value={book.category}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị category
          onChange={(e) => setBook({ ...book, category: e.target.value })}
        />
        
        {/* location field */}
        <input
          type="text"
          placeholder="Location"
          value={book.location}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị location
          onChange={(e) => setBook({ ...book, location: e.target.value })}
        />

        {/* tổng số lượng sách */}
        <input
          type="number"
          placeholder="TotalBooks"
          value={book.totalCopies}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị totalCopies
          onChange={(e) => setBook({ ...book, totalCopies: e.target.value })}
        />

        {/* tổng số lượng sách hiện tại có sẵn*/}
        <input
          type="number"
          placeholder="availableBooks"
          value={book.availableCopies}
          // khi gõ input thì cập nhật state setBook
          // lấy giá trị cũ của state book ghi đề giá trị availableCopies
          onChange={(e) => setBook({ ...book, availableCopies: e.target.value })}
        />
        {/* user chọn file từ local(máy tính) 
            accept="image/*": chấp nhận file ảnh (png, jpg,..)
            khi chọn thì gọi hàm handleFileChange để xử lí
        */}
        <input type="file" accept="image/*" onChange={handleFileChange} />


        <div className="form-buttons">
          <button type="submit" className="btn-save" disabled={loading}>
            {loading ? "Updating..." : "Save Changes"}
          </button>

          {/* nút Cancel khi nhấn thì điều hướng về /books */}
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
// export mặc định hàm EditBook
export default EditBook;
