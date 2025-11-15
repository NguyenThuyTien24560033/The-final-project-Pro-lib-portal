import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ReturnList.css"; // có thể dùng lại CSS bảng

const ReturnList = () => {
  const [returns, setReturns] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (userId) fetchReturns(userId);

    // 🟢 Lắng nghe sự kiện "loanReturned" để tự reload
    const updateHandler = () => fetchReturns(userId);
    window.addEventListener("loanReturned", updateHandler);

    return () => window.removeEventListener("loanReturned", updateHandler);
  }, []);

  const fetchReturns = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:3000/api/loans/user/${userId}`);
      const returned = res.data.filter((loan) => loan.status === "returned");
      setReturns(returned);
    } catch (error) {
      console.error("❌ Lỗi khi lấy sách đã trả:", error);
    }
  };

  return (
    <div className="table-list">
      <h3 className="table-name">Returned Books</h3>
      {returns.length === 0 ? (
        <p style={{ paddingLeft: "75px", paddingTop: "20px" }}>Chưa có sách nào được trả.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Book's Title</th>
              <th>Return Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {returns.map((loan) => (
              <tr key={loan._id}>
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                <td>{loan.book?.title || "N/A"}</td>
                <td>{new Date(loan.returnDate).toLocaleDateString()}</td>
                <td className="returned">Returned</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ReturnList;
