// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import Hook useNaviage dùng để điều hướng
// import Hook userParams để lấy tham số động từ URL, ở đây là id
import { useParams, useNavigate } from "react-router-dom";
//import css
import "./BookDetail.css" 
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";

//khai báo hàm BookDetail 
const BookDetail = () => {
  //lấy id
  const { id } = useParams();
  //khai báo state book chứa data cụ thể của book và hàm cập nhật xử lí việc trả về dữ liệu book mỗi khi có thay đổi
  const [book, setBook] = useState(null);
  // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);
  //điều hướng
  const navigate = useNavigate();

//khai báo role ban đầu với giá trị null
let role = null;
//đến localStorage lấy dữ liệu theo key user và lưu vào userString
const userString = localStorage.getItem("user");
//kiểm tra userString có tồn tại ko, có thì thực hiện code
  if (userString) {
      try {
        //khai báo user chứa dữ liệu userString từ dạng json đổi thành object js
          const user = JSON.parse(userString);
          //đến user lấy role rồi lưu vào biến role
          role = user.role; 
          //có lỗi thì bắt lỗi
      } catch (e) {
          console.error("Err parsing:", e);
      }
  }

  // gửi req lên API và nhận về res về dữ liệu chi tiết của 1 quyển sách theo id, chạy lại mỗi khi id sách đổi
  useEffect(() => {
    const fetchBook = async () => {
      try {
        // khai báo res nhận giá trị trả về khi gọi API backend http://localhost:3000/api/books/${id}
        const res = await fetch(`http://localhost:3000/api/books/${id}`);
        // khai báo biến data chứa dữ liệu res dạng object JS
        const data = await res.json();
        //hàm cập nhật state setBook thành giá trị trong data
        setBook(data);
        //hàm cập nhật setLoading là false kết thúc việc bắt users chờ server 
        setLoading(false);
        //nếu có lỗi thì bắt lỗi và hàm cập nhật setLoading là false kết thúc việc bắt users chờ server 
      } catch (error) {
        console.error("Error retrieving book details:", error);
        setLoading(false);
      }
    };
    //gọi hàm thực hiện
    fetchBook();
  }, [id]);

  //nếu state loading đang true thì báo client biết là chờ server xử lí và phản hồi
  if (loading) return <p>Processing...</p>;
  // ko tìm thấy sách thì trả về text
  if (!book) return <p>Book not found.</p>;

// khai báo hàm handleDelete xử lí xóa sách
const handleDelete = async () => {
  //khi mà trước khi xóa phải hỏi xác nhận lại, nếu user ok thì thực hiện hàm
  if (confirm("Are you sure you want to delete this book?")) {
    try {
      //đến localStorage lấy key role rồi lưu vào biến role
      const role = localStorage.getItem("role");

      //gọi API backend http://localhost:3000/api/books/${id} truyền phương thức DELETE 
      const res = await fetch(`http://localhost:3000/api/books/${id}`, {
        method: "DELETE",
        //dạng gửi đi là json
        headers: {
          "Content-Type": "application/json",
        },
        //chuyển đổi role thành json để gửi lên server
        body: JSON.stringify({ role }), 
      });

      //khai báo biến data chứa giá trị res trả về dạng object js
      const data = await res.json();

      //nếu res trả về ok thì thông báo thành công và linh về /books ko thì báo lỗi 
      if (res.ok) {
        toast.success(data.message || "Delete successfully");
        navigate("/books");
      } else {
        toast.error(data.message || "Delete failed");
      }
      //nếu có lỗi thì bắt lỗi và thông báo lỗi
    } catch (error) {
      console.error("Error when deleting book:", error);
      toast.error("Deletion failed.");
    }
  }
};

//  khai báo hàm handleBorrow xử lí việc trả sách
const handleBorrow = async () => {
  //đến localStorage lấy dữ liệu dựa trên key user và lưu vào biến ủe
  const user = JSON.parse(localStorage.getItem("user"));
  //nếu user ko tồn thì báo lỗi và dừng
  if (!user) {
    toast.error("Please log in before borrowing a book!");
    return;
  }


  try {
    // gửi request đến backend có endponit là http://localhost:3000/api/loans/borrow và nhận về res
    const res = await fetch("http://localhost:3000/api/loans/borrow", {
      // phương thức POST
      method: "POST",
      // dữ liệu gửi đi dạng json
      headers: {
        "Content-Type": "application/json",
      },
      //chuyển đổi dữ liệu của trường gửi đi thành json
      body: JSON.stringify({
        email: user.email,
        bookId: id,
      }),
    });

    //khai báo biến data chứa res dạng object JS
    const data = await res.json();
    //nếu res trả về ok thì thông báo thành công và render UI
    if (res.ok) {
      toast.success("Book borrowed successfully!");
      // cập nhật lại số lượng sách availableCopies: -1 trên UI
      setBook((prev) => ({
        ...prev,
        availableCopies: prev.availableCopies - 1,
      }));
      // nếu res ko ok thì thông báo lỗi 
    } else {
      toast.error(data.message || "Book borrowing failed!");
    }
    //có lỗi thì bắt lỗi và hiển thị thông báo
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
      {/* hiển thị hình ảnh sách bằng trường coverImage trong book, có lỗi thì hiển thị No Image nếu ko đc thì alt tiêu đề */}
      <img
        src={book.coverImage || "https://placehold.co/300x400?text=No+Image"}
        alt={book.title}
        className="book-cover-large"
      />
      <div className="book-info">
      {/* hiển thị các nội dung của book */}
        <h2>{book.title}</h2>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Category:</strong> {book.category}</p>
        <p><strong>Description:</strong> {book.description}</p>
        <p><strong>Location:</strong> {book.location}</p>
        <p><strong>the total number of books:</strong> {book.totalCopies}</p>
        <p><strong>Available:</strong> {book.availableCopies}</p>

        {/* nếu là user thì hiện nút Borrow */}
        {role === "user" && (
          //click borrow thì gọi hàm handleBorrow để xử lí việc mượn sách
          <button onClick={handleBorrow} className="btn btn-borrow">
            Borrow
          </button>
        )}

        {/* nếu là librarian thì hiện Edit / Delete */}
        {role === "librarian" && (
          <div className="admin-buttons">
          {/* khi click Edit thì link tới route /books/edit/:id để xử lí việc chỉnh sửa sách */}
            <button
              onClick={() => navigate(`/books/edit/${book._id}`)}
              className="btn btn-edit"
            >
              Edit
            </button>
            {/* khi click nút Delete thì gọi hàm handleDelete xử lí xóa sách */}
            <button onClick={handleDelete} className="btn btn-delete">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

//export mặc định BookDetail
export default BookDetail;