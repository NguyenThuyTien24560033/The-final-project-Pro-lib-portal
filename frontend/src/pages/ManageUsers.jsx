import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import './ManageUsers.css'

const ManageUsers = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loans, setLoans] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserAndLoans = async () => {
      try {
        // Fetch thông tin người dùng
        const userRes = await fetch(`http://localhost:3000/api/users/${id}`);
        const userData = await userRes.json();
        setUser(userData);
        
        // Fetch thông tin giao dịch Loans
        const loansRes = await fetch(`http://localhost:3000/api/loans`);
        const loansData = await loansRes.json();
        setLoans(loansData); 

      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndLoans();
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Đang tải...</p>;
  if (!user) return <p style={{ textAlign: "center" }}>Không tìm thấy người dùng.</p>;

  // Lấy ID của người dùng
  const currentUserId = user.id || user._id;

  // LỌC DỮ LIỆU LOANS CHO NGƯỜI DÙNG HIỆN TẠI
  // Giả sử: loan.user là ID người dùng, loan.status là 'borrowed' hoặc 'returned'
  // VÀ: loan.book là đối tượng/ID của sách được mượn/trả
  
 
  const borrowedBooks = loans.filter(
  loan => String(loan.user?._id || loan.user) === String(currentUserId)
           && loan.status === 'borrowed'
);

 
const returnedBooks = loans.filter(
  loan => String(loan.user?._id || loan.user) === String(currentUserId)
           && loan.status === 'returned'
);
  return (
    <div className="user-profile-container">
      <div className="user-profile-card">

        {/* --- THÔNG TIN CÁ NHÂN --- */}
        <h2>{user.name}</h2>
        <p><strong>ID:</strong> {currentUserId}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>phoneNumber:</strong> {user.phoneNumber}</p>

        {user.createdAt && (
          <p>
            <strong>Registered Date:</strong>{" "}
            {new Date(user.createdAt).toLocaleDateString("vi-VN")}
          </p>
        )}

        <hr/>

        {/* --- DANH SÁCH SÁCH ĐANG MƯỢN --- */}
        <h3>BORROWED BOOKS ({borrowedBooks.length})</h3>
        {borrowedBooks.length > 0 ? (
          <ul>
            {borrowedBooks.map((loan) => (
              // KEY ở đây là loan._id hoặc loan.id
              <li key={loan._id || loan.id} style={{ marginBottom: '10px' }}>
                {/* Giả sử loan.book.title là tên sách */}
                <strong>{loan.book?.title || 'Unknown Book Title'}</strong> 
                (Borrow: {new Date(loan.borrowDate).toLocaleDateString("vi-VN")})
              </li>
            ))}
          </ul>
        ) : (
          <p>There are no currently borrowed books.</p>
        )}

        <hr/>

        {/* --- DANH SÁCH SÁCH ĐÃ TRẢ --- */}
        <h3>Returned Books ({returnedBooks.length})</h3>
        {returnedBooks.length > 0 ? (
          <ul>
            {returnedBooks.map((loan) => (
              <li key={loan._id || loan.id} style={{ marginBottom: '10px' }}>
                {/* Giả sử loan.book.title là tên sách */}
                <strong>{loan.book?.title || 'Unknown Book Title'}</strong>
                (Return: {new Date(loan.returnDate).toLocaleDateString("vi-VN")})
              </li>
            ))}
          </ul>
        ) : (
          <p>There are no currently returned books.</p>
        )}

      </div>
    </div>
  );
};

export default ManageUsers;