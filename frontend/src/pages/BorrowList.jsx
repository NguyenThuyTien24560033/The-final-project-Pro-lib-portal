// import React, { useEffect, useState } from "react";
// import "./BorrowList.css";

// const BorrowList = () => {
//   const [loans, setLoans] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     const fetchLoans = async () => {
//       const user = JSON.parse(localStorage.getItem("user"));
//       if (!user) return;

//       try {
//         const res = await fetch("http://localhost:3000/api/loans");
//         const allLoans = await res.json();
//         console.log("Loans data:", data);
//         const userLoans = allLoans.filter(
//           (loan) => loan.user.email === user.email
//         );
//         setLoans(userLoans);
//       } catch (err) {
//         console.error("Lỗi khi lấy danh sách mượn:", err);
//       }
//     };
//     fetchLoans();
//   }, []);

//   const filteredLoans = loans.filter((loan) =>
//     loan.book.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="borrow-list-container">
//       <h2>Borrow and Return List</h2>

//       <input
//         type="text"
//         placeholder="Search..."
//         className="borrow-search"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />

//       <table className="borrow-table">
//         <thead>
//           <tr>
//             <th>No</th>
//             <th>Book's Title</th>
//             <th>Borrow Date</th>
//             <th>Return Date</th>
//             <th>Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredLoans.map((loan, index) => (
//             <tr key={loan._id}>
//               <td>{index + 1}</td>
//               <td>{loan.book.title}</td>
//               <td>{new Date(loan.createdAt).toLocaleDateString()}</td>
//               <td>
//                 {loan.status === "returned"
//                   ? new Date(loan.returnDate).toLocaleDateString()
//                   : "---"}
//               </td>
//               <td
//                 style={{
//                   color: loan.status === "borrowed" ? "green" : "red",
//                   fontWeight: "bold",
//                 }}
//               >
//                 {loan.status === "borrowed" ? "Borrowing" : "Returned"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default BorrowList;




// import React, { useEffect, useState } from "react";

// const BorrowList = () => {
//   const [loans, setLoans] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 🧠 Giả sử userId đang lưu trong localStorage sau khi đăng nhập
//   const userId = localStorage.getItem("userId");

//   useEffect(() => {
//     const fetchLoans = async () => {
//       try {
//         const res = await fetch(`http://localhost:3000/api/loans/user/${userId}`);
//         const data = await res.json();

//         if (res.ok) {
//           setLoans(data);
//         } else {
//           console.error("Lỗi khi lấy danh sách:", data.message);
//         }
//       } catch (error) {
//         console.error("Lỗi kết nối:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchLoans();
//   }, [userId]);

//   if (loading) return <p>Đang tải danh sách mượn...</p>;

//   return (
//     <div className="borrow-list">
//       <h2>📚 Danh sách sách bạn đang mượn</h2>

//       {loans.length === 0 ? (
//         <p>Bạn chưa mượn quyển sách nào.</p>
//       ) : (
//         <table>
//           <thead>
//             <tr>
//               <th>Tựa sách</th>
//               <th>Tác giả</th>
//               <th>Ngày mượn</th>
//               <th>Hạn trả</th>
//               <th>Trạng thái</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loans.map((loan) => (
//               <tr key={loan._id}>
//                 <td>{loan.book?.title}</td>
//                 <td>{loan.book?.author}</td>
//                 <td>{new Date(loan.loanDate).toLocaleDateString()}</td>
//                 <td>{new Date(loan.dueDate).toLocaleDateString()}</td>
//                 <td>{loan.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default BorrowList;


// import React, { useEffect, useState } from "react";
// import "./BorrowList.css"

// const BorrowList = () => {
//   const [loans, setLoans] = useState([]);

//   useEffect(() => {
//   const fetchLoans = async () => {
//     try {
//       const userId = localStorage.getItem("userId"); // ✅ lấy userId từ localStorage
//       console.log("✅ userId hiện tại là:", userId);

//       if (!userId) {
//         console.error("⚠️ Không tìm thấy userId trong localStorage");
//         return;
//       }

//       const res = await fetch(`http://localhost:3000/api/loans/user/${userId}`);
//       const data = await res.json(); // ✅ data được khai báo đúng chỗ

//       if (res.ok) {
//         console.log("📦 Dữ liệu mượn:", data);
//         setLoans(data);
//       } else {
//         console.error("⚠️ Lỗi khi lấy danh sách:", data.message);
//       }
//     } catch (error) {
//       console.error("💥 Lỗi khi gọi API:", error);
//     }
//   };

//   fetchLoans();
// }, []);


//   return (
//     <div className="borrow-list-container">
//       <h2>📚 Borrowed Books</h2>

//       {loans.length === 0 ? (
//         <p>Bạn chưa mượn quyển sách nào.</p>
//       ) : (
//         <ul>
//           {loans.map((loan) => (
//             <li key={loan._id}>
//               <strong>{loan.book.title}</strong> — {loan.book.author}
//               <br />
//               <em>Status:</em> {loan.status}
//               <br />
//               <em>Due:</em> {new Date(loan.dueDate).toLocaleDateString()}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default BorrowList;


// import React, { useEffect, useState } from "react";
// import "./BorrowList.css"

// const BorrowList = () => {
//   const [loans, setLoans] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const userId = localStorage.getItem("userId");
//       if (userId && userId !== "undefined" && userId !== "null") {
//         console.log("✅ userId hiện tại là:", userId);
//         clearInterval(interval); // dừng kiểm tra khi có userId
//         fetchLoans(userId);
//       } else {
//         console.warn("⏳ Chưa có userId, chờ thêm...");
//       }
//     }, 500); // kiểm tra mỗi nửa giây

//     return () => clearInterval(interval);
//   }, []);

//   const fetchLoans = async (userId) => {
//     try {
//       const res = await fetch(`http://localhost:3000/api/loans/user/${userId}`);
//       const data = await res.json();

//       if (res.ok) {
//         console.log("📚 Dữ liệu mượn:", data);
//         setLoans(data);
//       } else {
//         console.error("⚠️ Lỗi API:", data.message);
//       }
//     } catch (error) {
//       console.error("💥 Lỗi khi fetch:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) return <p>Đang tải danh sách mượn...</p>;

//   return (
//     <div>
//       <h2>Danh sách mượn sách</h2>
//       {loans.length > 0 ? (
//         <ul>
//           {loans.map((loan) => (
//             <li key={loan._id}>
//               {loan.book.title} - {loan.book.author}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>Không có sách nào được mượn.</p>
//       )}
//     </div>
//   );
// };
// return (
//     <div className="borrow-list-container">
//       <h2>📚 Borrowed Books</h2>

//       {loans.length === 0 ? (
//         <p>Bạn chưa mượn quyển sách nào.</p>
//       ) : (
//         <ul>
//           {loans.map((loan) => (
//             <li key={loan._id}>
//               <strong>{loan.book.title}</strong> — {loan.book.author}
//               <br />
//               <em>Status:</em> {loan.status}
//               <br />
//               <em>Due:</em> {new Date(loan.dueDate).toLocaleDateString()}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// 🟡 Trả sách
//   const handleReturn = async (loanId) => {
//     try {
//       const confirmReturn = window.confirm("Bạn có chắc chắn muốn trả sách này?");
//       if (!confirmReturn) return;

//       const res = await axios.put(`http://localhost:3000/api/loans/${loanId}/return`);
//       alert("✅ " + res.data.message);

//       // Cập nhật lại danh sách mượn (ẩn sách vừa trả)
//       setLoans((prev) => prev.filter((loan) => loan._id !== loanId));
//     } catch (error) {
//       console.error(" Lỗi khi trả sách:", error);
//       alert("Lỗi khi trả sách, vui lòng thử lại!");
//     }
//   };
// return (
//   // Dùng class 'table-list' để bao bọc bảng theo CSS của bạn
//   <div className="table-list"> 
//     {/* Dùng class 'table-name' cho tiêu đề */}
//     <h3 className="table-name">Borrow and Return List</h3> 

//     {loans.length === 0 ? (
//       <p style={{ paddingLeft: '75px', paddingTop: '20px' }}>Bạn chưa mượn quyển sách nào.</p>
//     ) : (
//       <table>
//         {/* Tiêu đề bảng */}
//         <thead>
//           <tr>
//             {/* Giả định trường 'ID' tương ứng với một trường nào đó trong API */}
//             <th>ID</th> 
//             <th>Book's Title</th>
//             <th>Borrow Date</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
        
        {/* Nội dung bảng */}
//         <tbody>
//           {/* Lặp qua danh sách loans */}
//           {loans.map((loan) => (
//             // Dùng <tr> cho mỗi dòng, CSS của bạn sẽ tạo màu nền và border-bottom
//             <tr key={loan._id}> 
//               {/* 💡 Lưu ý: Cần đảm bảo API của bạn có trường 'loanId' hoặc tương tự 
//                   để hiển thị cột ID. Ở đây tôi dùng một phần của loan._id tạm thời.
//               */}
//               <td>{loan._id.slice(-6).toUpperCase()}</td> 
//               <td>{loan.book?.title || 'N/A'}</td>
//               <td>{new Date(loan.loanDate).toLocaleDateString()}</td>              
//               <td className="borrow">
//                 Borrowed
//                 </td>
//                 {/* 💡 Cột Action mới */}
//               <td className="returnaction">
//                   <button 
//                     onClick={() => handleReturn(loan._id)}>
//                     Return
//                   </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     )}
//   </div>
// );
// };

// export default BorrowList;


import React, { useEffect, useState } from "react";
import axios from "axios";
import "./BorrowList.css";

const BorrowList = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      const userId = localStorage.getItem("userId");
      if (userId && userId !== "undefined" && userId !== "null") {
        console.log(" userId hiện tại là:", userId);
        clearInterval(interval);
        fetchLoans(userId);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // 🟢 Lấy danh sách các sách đang mượn (status = borrowed)
  const fetchLoans = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:3000/api/loans/user/${userId}`);
      const data = res.data.filter((loan) => loan.status === "borrowed");
      console.log("📚 Dữ liệu mượn:", data);
      setLoans(data);
    } catch (error) {
      console.error("💥 Lỗi khi fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🟡 Trả sách
  const handleReturn = async (loanId) => {
    try {
      const confirmReturn = window.confirm("Bạn có chắc chắn muốn trả sách này?");
      if (!confirmReturn) return;

      const res = await axios.put(`http://localhost:3000/api/loans/${loanId}/return`);
      alert("✅ " + res.data.message);

      // ❌ Xóa dòng đó khỏi BorrowList
      setLoans((prev) => prev.filter((loan) => loan._id !== loanId));

      // 🟢 Gửi tín hiệu để ReturnList.jsx biết có cập nhật mới
      window.dispatchEvent(new Event("loanReturned"));
    } catch (error) {
      console.error("❌ Lỗi khi trả sách:", error);
      alert("Lỗi khi trả sách, vui lòng thử lại!");
    }
  };

  if (loading) return <p>Đang tải danh sách mượn...</p>;

  return (
    <div className="table-list">
      <h3 className="table-name">Borrow and Return List</h3>
      {loans.length === 0 ? (
        <p style={{ paddingLeft: "75px", paddingTop: "20px" }}>
          Bạn chưa mượn quyển sách nào.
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
                  <button onClick={() => handleReturn(loan._id)}>Return</button>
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


