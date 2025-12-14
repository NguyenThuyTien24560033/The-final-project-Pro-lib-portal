// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import Hook useNaviage dùng để điều hướng
import { useNavigate } from "react-router-dom";
//import css 
import "./BookPage.css";

//khai báo hàm book xử lí dữ liệu ở page hiển thị books
const Books = () => {
  //khai báo state book chứa data cụ thể của book và hàm cập nhật xử lí việc trả về dữ liệu book mỗi khi có thay đổi
  const [books, setBooks] = useState([]);
  // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);
  //điều hướng
  const navigate = useNavigate();

 
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        // gọi API lấy danh sách books từ backend và trả về res
        const res = await fetch("http://localhost:3000/api/books");
        //chuyển res trả về thành object js và lưu vào data
        const data = await res.json();
        // hàm cập nhật state setBook bằng dữ liệu data
        setBooks(data);
        // hàm cập nhật state 
        setLoading(false);
        //có lỗi thì bắt lỗi và hàm cập nhật setLoading về false
      } catch (error) {
        console.error("Error when fetching book list:", error);
        setLoading(false);
      }
    };
    // chạy hàm 
    fetchBooks();
  }, []);

  // nếu state loading true thì hiện text báo cho client biết phải chờ server xử lí và phản hồi
  if (loading) return <p>Processing...</p>;

  return (
    <div className="book-list">
    {/* nếu như độ dài của books là 0 nghĩa là ko có sách nào thì báo text */}
      {books.length === 0 ? (
        <p>There are no books in the library yet.</p>
      ) : (
        //ngược lại thì dùng map render toàn bộ item có trong books
        <div className="book-grid-list">
          {books.map((book) => (
            <div
            // khi click vào sách thì link tới path /books/:id hiển thị chi tiết của sách
              key={book._id}
              className="book-card"
              onClick={() => navigate(`/books/${book._id}`)} 
              style={{ cursor: "pointer" }}
            >
            {/* hiện ảnh */}
              <img
                src={book.coverImage || "https://placehold.co/200x300?text=No+Image"}
                alt={book.title}
                className="book-cover"
              />
              {/* hiện tiêu đề sách  */}
              <h3>{book.title}</h3>
              {/* tên tác giả */}
              <p>Author: {book.author}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// export mặc định hàm Books
export default Books;

