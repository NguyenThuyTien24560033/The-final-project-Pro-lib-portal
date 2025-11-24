// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./UserProfile.css";
// import { User } from "lucide-react";


// const UserProfile = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState({});
//   const [showChangePassword, setShowChangePassword] = useState(false);
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordMessage, setPasswordMessage] = useState("");
//   const API_BASE = "http://localhost:3000/api/users";

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/users"); // nếu chưa login thì quay về login
//       return;
//     }
//     const userData = JSON.parse(storedUser);
//     setUser(userData);
//     setFormData(userData);
//   }, [navigate]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       console.log(" user._id:", user._id || user.id);
//       console.log("formData gửi đi:", formData);

//       const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           gender: formData.gender,
//           phoneNumber: formData.phoneNumber,
//           address: formData.address,

//         }),
//       });

//       if (!response.ok) throw new Error("update failure");

//       const updated = await response.json();
//       localStorage.setItem("user", JSON.stringify(updated));
//       setUser(updated);
//       setEditing(false);
//       window.dispatchEvent(new Event("userChanged"));
//       alert("Update successful!");
//     } catch (err) {
//       console.error("Error when updating:", err);
//       alert("Failed to update:");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     window.dispatchEvent(new Event("userChanged"));
//     navigate("/");
//   };

//   // Đổi mật khẩu
//   const handleChangePassword = async (e) => {
//     e.preventDefault();

//     if (newPassword !== confirmPassword) {
//       setPasswordMessage("Confirmation password does not match");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       const res = await fetch(`${API_BASE}/${user._id || user.id}/change`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           oldPassword,
//           newPassword,
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Error changing password");
//       setPasswordMessage(data.message);
//       setOldPassword("");
//       setNewPassword("");
//       setConfirmPassword("");
//     } catch (err) {
//       setPasswordMessage(err.message);
//     }
//   };

//   if (!user) return null;

//   return (
//     <div className="profile-container">
//       {/* LOGIC MỚI: Chỉ hiển thị Modal đổi mật khẩu nếu showChangePassword là true */}
//       {showChangePassword ? (
//         // Modal đổi mật khẩu
//         <div className="modal-overlay"> 
//           <div className="modal-content">
//             <h3>Change Password</h3>
//             <form className="change-password-form" onSubmit={handleChangePassword}>
//               <input
//                type="password"
//                placeholder="Old password"
//                value={oldPassword}
//                onChange={(e) => setOldPassword(e.target.value)}
//                required
//                />
//                <input
//                 type="password"
//                 placeholder="New password"
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 required
//                />
//                <input
//                  type="password"
//                  placeholder="Confirm new password"
//                 value={confirmPassword}
//                  onChange={(e) => setConfirmPassword(e.target.value)}
//                  required
//                />
//                <button type="submit" className="save-btn">
//                  Save
//               </button>
//              </form>
//              {passwordMessage && (
//                <p className="status-message">{passwordMessage}</p>
//              )}
//              <button
//               onClick={() => setShowChangePassword(false)}
//                className="close-btn"
//             >
//                Cancel
//              </button>
//            </div>
//          </div>
//       ) : (
//         // Card Profile chính
//         <div className="profile-card">
//           <User className="profile-icon" />
//           <div className="profile-info">
//             <input
//               type="text"
//               name="name"
//               value={formData.name || ""}
//               onChange={handleChange}
//               disabled={!editing}
//               placeholder="Full name"
//             />
//             <input
//               type="text"
//               name="gender"
//               value={formData.gender || ""}
//               onChange={handleChange}
//               disabled={!editing}
//               placeholder="Gender"
//             />
//             <input
//               type="email"
//               name="email"
//               value={formData.email || ""}
//               onChange={handleChange}
//               disabled={!editing}
//               placeholder="Email"
//             />
//             <input
//               type="text"
//               name="phoneNumber"
//               value={formData.phoneNumber || ""}
//               onChange={handleChange}
//               disabled={!editing}
//               placeholder="Phone number"
//             />
//             <input
//               type="text"
//               name="address"
//               value={formData.address || ""}
//               onChange={handleChange}
//               disabled={!editing}
//               placeholder="Address"
//             />

//             <p className="registration-date">
//               Registration date:{" "}
//               {user.createdAt
//                 ? new Date(user.createdAt).toLocaleDateString("vi-VN")
//                 : "13/10/2025"}
//             </p>
//           </div>

//           {/* Các nút chức năng */}
//           <div className="button-group">
//             {!editing ? (
//               <>
//               {user.role !== "librarian" && (
//                 <>
//                 <button onClick={() => setEditing(true)} className="edit-btn">
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => setShowChangePassword(true)}
//                   className="password-btn"
//                 >
//                   Change Password
//                 </button>
//                 </>
//               )}
//                 <button onClick={handleLogout} className="logout-btn">
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleSave} className="save-btn">
//                   Save
//                 </button>
//                 <button onClick={() => setEditing(false)} className="cancel-btn">
//                   Cancel
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       )
//       }
//     </div>
//   );
// };

// export default UserProfile;



import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UserProfile.css";
import { User } from "lucide-react";


const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const API_BASE = "http://localhost:3000/api/users";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/users"); // Redirect to login if not authenticated
      return;
    }
    const userData = JSON.parse(storedUser);
    setUser(userData);
    setFormData(userData);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          gender: formData.gender,
          phoneNumber: formData.phoneNumber,
          address: formData.address,

        }),
      });

      if (!response.ok) throw new Error("Update failure"); // Changed: Lỗi khi cập nhật

      const updated = await response.json();
      localStorage.setItem("user", JSON.stringify(updated));
      setUser(updated);
      setEditing(false);
      window.dispatchEvent(new Event("userChanged"));
      alert("Update successful!"); // Changed: Cập nhật thành công!
    } catch (err) {
      console.error("Error when updating:", err);
      alert("Update failed: " + err.message); // Added error message
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("userChanged"));
    navigate("/");
  };

  // Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setPasswordMessage("Confirmation password does not match"); // Changed: Mật khẩu xác nhận không khớp
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE}/${user._id || user.id}/change`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          oldPassword,
          newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error changing password"); // Changed: Lỗi khi đổi mật khẩu
        
      setPasswordMessage(data.message || "Password changed successfully!");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordMessage(err.message);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-container">
      {/* Logic hiển thị Modal Đổi mật khẩu nếu showChangePassword là true */}
      {showChangePassword ? (
        // Change Password Modal
        <div className="modal-overlay"> 
          <div className="modal-content">
            <h3>Change Password</h3>
            <form className="change-password-form" onSubmit={handleChangePassword}>
              <input
               type="password"
               placeholder="Old password" // Changed: Mật khẩu cũ
               value={oldPassword}
               onChange={(e) => setOldPassword(e.target.value)}
               required
               />
               <input
                type="password"
                placeholder="New password" // Changed: Mật khẩu mới
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
               />
               <input
                 type="password"
                 placeholder="Confirm new password" // Changed: Xác nhận mật khẩu mới
                value={confirmPassword}
                 onChange={(e) => setConfirmPassword(e.target.value)}
                 required
               />
               <button type="submit" className="save-btn">
                 Save
              </button>
             </form>
             {passwordMessage && (
               <p className="status-message">{passwordMessage}</p>
             )}
             <button
              onClick={() => {
                setShowChangePassword(false);
                 setPasswordMessage(""); // Clear message when closing
                 setOldPassword("");
                 setNewPassword("");
                 setConfirmPassword("");
              }}
               className="close-btn"
            >
               Cancel
             </button>
           </div>
         </div>
      ) : (
        // Main Profile Card
        <div className="profile-card">
          <User className="profile-icon" />
          <div className="profile-info">
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Full name"
            />
            <input
              type="text"
              name="gender"
              value={formData.gender || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Gender"
            />
            <input
              type="email"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Email"
            />
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Phone number"
            />
            <input
              type="text"
              name="address"
              value={formData.address || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Address"
            />

            <p className="registration-date">
              Registration date:{" "}
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString("vi-VN")
                : "13/10/2025"}
            </p>
          </div>

          {/* Functional buttons */}
          <div className="button-group">
            {!editing ? (
              <>
              {user.role !== "librarian" && (
                <>
                <button onClick={() => setEditing(true)} className="edit-btn">
                  Edit
                </button>
                <button
                  onClick={() => setShowChangePassword(true)}
                  className="password-btn"
                >
                  Change Password
                </button>
                </>
              )}
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={handleSave} className="save-btn">
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="cancel-btn">
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )
      }
    </div>
  );
};

export default UserProfile;