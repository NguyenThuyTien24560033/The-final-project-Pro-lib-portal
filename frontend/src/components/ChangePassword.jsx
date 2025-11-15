// import "./ChangePassword.css"
// import React, { useState } from "react";

// const ChangePassword = ({ userId }) => {
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const API_BASE = "http://localhost:3000/api/users";

//   const handleChangePassword = async (e) => {
//     e.preventDefault();
//      // ✅ Kiểm tra xác nhận mật khẩu
//   if (newPassword !== confirmPassword) {
//     setMessage("❌ Mật khẩu xác nhận không khớp");
//     return;
//   }
//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE}/${userId}/change-password`, {
//   method: "PUT",
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${token}`,
//   },
//   body: JSON.stringify({
//     oldPassword,
//     newPassword,
//   }),
// });
// // if (newPassword !== confirmPassword) {
// //   setMessage("❌ Mật khẩu xác nhận không khớp");
// //   return;
// // }
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Lỗi khi đổi mật khẩu");

//       setMessage("✅ " + data.message);
//       setOldPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       setMessage("❌ " + err.message);
//     }
//   };

//   return (
//     <div className="change-password-section">
//       <h3 className="section-title">Đổi mật khẩu</h3>
//       <form className="change-password-form" onSubmit={handleChangePassword}>
//         <input
//           type="password"
//           placeholder="Mật khẩu cũ"
//           value={oldPassword}
//           onChange={(e) => setOldPassword(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Mật khẩu mới"
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Xác nhận mật khẩu mới"
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           required
//         />
//         <button type="submit" className="save-btn">Save</button>
//       </form>
//       {message && <p className="status-message">{message}</p>}
//     </div>
//   );
// };

// export default ChangePassword;



// import "./ChangePassword.css";
// import React, { useState } from "react";

// const ChangePassword = ({ id }) => {
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const API_BASE = "http://localhost:3000/api/users";

//   const handleChangePassword = async (e) => {
//     e.preventDefault();

//     // ✅ Kiểm tra xác nhận mật khẩu trước khi gửi
//     if (newPassword !== confirmPassword) {
//       setMessage("❌ Mật khẩu xác nhận không khớp");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE}//${id}/change-password`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           oldPassword,
//           newPassword,
//           confirmPassword, // ✅ gửi đủ 3 trường
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Lỗi khi đổi mật khẩu");

//       setMessage("✅ " + data.message);
//       setOldPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       setMessage("❌ " + err.message);
//     }
//   };

//   return (
//     <div className="change-password-section">
//       <h3 className="section-title">Đổi mật khẩu</h3>
//       <form className="change-password-form" onSubmit={handleChangePassword}>
//         <input
//           type="password"
//           placeholder="Mật khẩu cũ"
//           value={oldPassword}
//           onChange={(e) => setOldPassword(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Mật khẩu mới"
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Xác nhận mật khẩu mới"
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           required
//         />
//         <button type="submit" className="save-btn">Lưu</button>
//       </form>
//       {message && <p className="status-message">{message}</p>}
//     </div>
//   );
// };

// export default ChangePassword;
