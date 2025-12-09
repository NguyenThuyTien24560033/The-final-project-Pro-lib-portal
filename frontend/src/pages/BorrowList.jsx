import { useEffect, useState } from "react";
import axios from "axios";
import "./BorrowList.css";
import { Toaster, toast } from "sonner";

const BorrowList = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      const userId = localStorage.getItem("userId");
      if (userId && userId !== "undefined" && userId !== "null") {
        clearInterval(interval);
        fetchLoans(userId);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  
  const fetchLoans = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:3000/api/loans/user/${userId}`);
      const data = res.data.filter((loan) => loan.status === "borrowed");
      console.log("Borrowing data:", data);
      setLoans(data);
    } catch (error) {
      console.error("Error when fetching:", error);
    } finally {
      setLoading(false);
    }
  };

 
  const handleReturn = async (loanId) => {
    try {
      const confirmReturn = window.confirm("Are you sure you want to return this book?");
      if (!confirmReturn) return;

      const res = await axios.put(`http://localhost:3000/api/loans/${loanId}/return`);
      toast(res.data.message);

      //Xóa dòng đó khỏi BorrowList
      setLoans((prev) => prev.filter((loan) => loan._id !== loanId));

      //Gửi tín hiệu để ReturnList.jsx biết có cập nhật mới
      window.dispatchEvent(new Event("loanReturned"));
    } catch (error) {
      console.error("Error when returning book:", error);
      toast.error("Error when returning book, please try again!");
    }
  };

  if (loading) return <p>Processing borrowing list...</p>;

  return (
    <div className="table-list">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      <h3 className="table-name">Borrow and Return List</h3>
      {loans.length === 0 ? (
        <p>
          You haven't borrowed any books.
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Book's Title</th>
              <th>Borrow Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan._id}>
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                <td>{loan.book?.title || "N/A"}</td>
                <td>{new Date(loan.loanDate).toLocaleDateString()}</td>
                <td className="borrow">Borrowed</td>
                <td className="returnaction">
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

export default BorrowList;


