import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageLoan.css";

const ManageLoan = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🧠 Lấy toàn bộ danh sách mượn từ backend
  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/loans");
        setLoans(res.data);
      } catch (err) {
        console.error("❌ Lỗi khi tải danh sách:", err);
        setError("Không thể tải danh sách mượn/trả!");
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, []);

  // 🟢 Librarian xử lý trả sách
  const handleReturn = async (loanId) => {
    const confirmReturn = window.confirm("Xác nhận đánh dấu là 'đã trả'?");
    if (!confirmReturn) return;

    try {
      const res = await axios.put(`http://localhost:3000/api/loans/${loanId}/return`);
      alert(res.data.message || "✅ Đã cập nhật trạng thái trả!");
      // Cập nhật lại UI
      setLoans((prev) =>
        prev.map((loan) =>
          loan._id === loanId ? { ...loan, status: "returned" } : loan
        )
      );
    } catch (err) {
      console.error("❌ Lỗi khi trả sách:", err);
      alert("Không thể cập nhật trạng thái!");
    }
  };

  if (loading) return <p style={{ padding: "20px" }}>Đang tải dữ liệu...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="manage-loan-container">
      <h2 className="manage-loan-title">📘 Borrow / Return Management</h2>

      {loans.length === 0 ? (
        <p>Không có giao dịch mượn nào.</p>
      ) : (
        <table className="manage-loan-table">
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
            {loans.map((loan, index) => (
              <tr key={loan._id}>
                <td>{index + 1}</td>
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                <td>{loan.user?.name || loan.user?.email}</td>
                <td>{loan.book?.title}</td>
                <td>{new Date(loan.loanDate).toLocaleDateString()}</td>
                <td>
                  {loan.returnDate
                    ? new Date(loan.returnDate).toLocaleDateString()
                    : "---"}
                </td>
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

export default ManageLoan;
