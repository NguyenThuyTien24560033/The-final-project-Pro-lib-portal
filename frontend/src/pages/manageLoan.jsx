// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import axios thay cho fetch gọi API bakend
import axios from "axios";
// import css
import "./ManageLoan.css";
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";

const ManageLoan = () => {
  // state loans và hàm cập nhật setLoans xử lí lưu dữ liệu của loans
  const [loans, setLoans] = useState([]);
  // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);
 

  
  useEffect(() => {
    const fetchLoans = async () => {
      try {
        // đến API backend http://localhost:3000/api/loans lấy tất cả danh sách loans trả về res dạng object js
        const res = await axios.get("http://localhost:3000/api/loans");
        // hàm cập nhật setLoans thành giá trị res.data
        setLoans(res.data);
        // nếu có lỗi thì bắt lỗi và hiển thị thông báo
      } catch (err) {
        console.error("Error when loading list:", err);
        toast.error("Could not load borrowing/return list!");
        // dù cho là try hay catch thì cuối cùng cũng dùng hàm cập nhật state setLoading thành false
      } finally {
        setLoading(false);
      }
    };
    // chạy hàm
    fetchLoans();
  }, []);


  // nếu state loading true thì hiện text báo cho client biết phải chờ server xử lí và phản hồi
  if (loading) return <p>Processing...</p>;
  

  return (
    <div className="manage-loan-container">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      {/* tiêu đề */}
      <h2 className="manage-loan-title">Borrow / Return Management</h2>
      {/* nếu loans chưa có phần tử nào thì hiện text ko thì thực hiện code */}
      {loans.length === 0 ? (
        <p>There are no borrowing transactions.</p>
      ) : (
        <table className="manage-loan-table">
        {/* cách cột tiêu đè tương ứng */}
          <thead>
            <tr>
              <th>No</th>
              <th>Borrow ID</th>
              <th>User</th>
              <th>Book</th>
              <th>Borrow Date</th>
              <th>Return Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
          {/* dùng map lọc qua từng item loans theo id của loan */}
            {loans.map((loan, index) => (
              <tr key={loan._id}>
              {/* số thứ tự được + 1 cho mỗi ô tiếp theo */}
                <td>{index + 1}</td>
                 {/* hiển thị id dạng rút gọn của loan bằng 6 ký tự cuối, viết hoa */}
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                {/* nếu user trong loan tồn tại thì hiện name hoặc email */}
                <td>{loan.user?.name || loan.user?.email}</td>
                {/* nếu book trong loan tồn tại thì hiện title */}
                <td>{loan.book?.title}</td>
                {/* hiển thị ngày mượn dạng theo vùng/ ngôn ngữ */}
                <td>{new Date(loan.loanDate).toLocaleDateString()}</td>
                <td>
                {/* lấy ngày trả chuyển thành dạng phù hợp vùng/ ngôn ngữ nếu ko có thì hiện --- thay thế */}
                  {loan.returnDate
                    ? new Date(loan.returnDate).toLocaleDateString()
                    : "---"}
                </td>
                {/* check status của loan, nếu là returned giá trị Returned ko thì hiện giá trị Borrowed */}
                <td
                  className={
                    loan.status === "returned" ? "status-returned" : "status-borrowed"
                  }
                >
                  {loan.status === "returned" ? "Returned" : "Borrowed"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// export mặc định hàm ManageLoan
export default ManageLoan;
