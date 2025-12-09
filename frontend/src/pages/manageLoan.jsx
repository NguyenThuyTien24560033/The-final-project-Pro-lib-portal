import { useEffect, useState } from "react";
import axios from "axios";
import "./ManageLoan.css";
import { Toaster, toast } from "sonner";

const ManageLoan = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
 

  
  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/loans");
        setLoans(res.data);
      } catch (err) {
        console.error("Error when loading list:", err);
        toast.error("Could not load borrowing/return list!");
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, []);


  if (loading) return <p>Processing...</p>;
  

  return (
    <div className="manage-loan-container">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      <h2 className="manage-loan-title">Borrow / Return Management</h2>

      {loans.length === 0 ? (
        <p>There are no borrowing transactions.</p>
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
