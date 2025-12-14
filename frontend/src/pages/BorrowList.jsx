// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import axios thay cho fetch gọi API bakend
import axios from "axios";
// import css
import "./BorrowList.css";
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";

const BorrowList = () => {
  //state loans và hàm cập nhật state setLoans dùng để xử lí việc lưu dữ liệu mượn/trả
  const [loans, setLoans] = useState([]);
   // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const interval = setInterval(() => {

  //     const userId = localStorage.getItem("userId");
  //     if (userId && userId !== "undefined" && userId !== "null") {
  //       clearInterval(interval);
  //       fetchLoans(userId);
  //     }
  //   }, 500);

  //   return () => clearInterval(interval);
  // }, []);
    // state userId và hàm cập nhật state setUserId xử lí cập nhật id của user
    const [userId, setUserId] = useState(null);

    // chạy 1 lần khi để lấy id
    useEffect(() => {
      // đến localStorage lấy data theo key userId
      const id = localStorage.getItem("userId");
      // nếu id tồn tại và ko phải giá trị underfined hay null thì hàm cập nhật state setUserId sẽ là giá trị id
      if (id && id !== "undefined" && id !== "null") {
        setUserId(id);
      }
    }, []);

    // chạy mỗi khi userId thay đổi
    useEffect(() => {
      // nếu userId tồn tại thì truyền vào fetchLoans để gọi API lấy loans
      if (userId) {
        fetchLoans(userId);
      }
    }, [userId]);
  
    // khai báo hàm fetchLoans để xử lí gọi API trả về loans theo userId
  const fetchLoans = async (userId) => {
    try {
      // gọi API lấy danh sách loans theo userId và trả về res dạng object js vì axios đã tự chuyển
      const res = await axios.get(`http://localhost:3000/api/loans/user/${userId}`);
      //  từ những gì mà res trả về lọc ra những loans đang ở trạng thái "borrowed"
      // (chỉ hiển thị các sách đang mượn, không lấy sách đã trả)
      const data = res.data.filter((loan) => loan.status === "borrowed");
      //hàm cập nhật state setLoans về giá trị của data
      setLoans(data);
      //nếu có lỗi thì dừng và hiện thông báo lỗi bên server
    } catch (error) {
      console.error("Error when fetching:", error);
      //dù chạy try hay catch thì cuối cùng cũng phải dùng hàm cập nhật state setLoading về 0
    } finally {
      setLoading(false);
    }
  };

 
  // khai báo hàm handleReturn xử lí việc user xử lí
  const handleReturn = async (loanId) => {
    try {
      //trước khi user return sách phải cần xác nhận đã, nếu ko xác nhận thì dừng
      const confirmReturn = window.confirm("Are you sure you want to return this book?");
      if (!confirmReturn) return;

      // gửi req PUT tới API backend http://localhost:3000/api/loans/${loanId}/return 
      // cập nhật status thành returned 
      const res = await axios.put(`http://localhost:3000/api/loans/${loanId}/return`);

      // thông báo thành công
      toast(res.data.message || "Return successfully");

      // xóa dòng đó khỏi BorrowList
      // tạo ra 1 bảng mới lưu tất cả loan._id trừ loanId vừa truyền sau đó dùng hàm cập nhật state setLoans để cập nhật state
      setLoans((prev) => prev.filter((loan) => loan._id !== loanId));

      // gửi tín hiệu để ReturnList.jsx nghe, sau đó sẽ có cập nhật mới
      window.dispatchEvent(new Event("loanReturned"));

      //nếu có lỗi thì bắt lỗi và hiển thị thông báo
    } catch (error) {
      console.error("Error when returning book:", error);
      toast.error("Error when returning book, please try again!");
    }
  };

  // nếu state loading true thì hiện text báo cho client biết phải chờ server xử lí và phản hồi
  if (loading) return <p>Processing borrowing list...</p>;

  return (
    <div className="table-list">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      <h3 className="table-name">Borrow and Return List</h3>
      {/* kiểm tra độ dài của loans, nếu = 0 thì báo text */}
      {loans.length === 0 ? (
        <p>
          You haven't borrowed any books.
        </p>
      ) : (
        //nếu có giá trị thì hiện bảng danh sách thể hiện borrow list
        <table>
          <thead>
            <tr>
            {/* thể hiện cột tiêu đề tương ứng với dữ liệu của mỗi loan */}
              <th>ID</th>
              <th>Book's Title</th>
              <th>Borrow Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
          {/* dùng map để duyệt qua từng item trong loan theo id */}
            {loans.map((loan) => (
              // 1 row là 1 id của loan
              <tr key={loan._id}>
              {/* hiển thị id dạng rút gọn của loan bằng 6 ký tự cuối, viết hoa */}
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                {/* tiêu đề sách */}
                <td>{loan.book?.title || "N/A"}</td>
                {/* hiển thị thời gian theo dạng object JS theo VN*/}
                <td>{new Date(loan.loanDate).toLocaleDateString("vi-VN")}</td>
                {/* hiển thị trạng thái borrowed */}
                <td className="borrow">Borrowed</td>
                <td className="returnaction">
                {/* khi nhấn nút Return thì gọi hàm handleReturn truyền loan._id để xử lí việc trả sách */}
                  <button onClick={() => handleReturn(loan._id)} className="return-act">Return</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
//export mặc định hàm BorrowList
export default BorrowList;


