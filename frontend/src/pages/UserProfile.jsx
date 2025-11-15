// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./UserProfile.css";
// import { User } from "lucide-react";

// const UserProfile = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState({});
//   const [showChangePassword, setShowChangePassword] = useState(false);
//   const API_BASE = "http://localhost:3000/api/users"; // đổi nếu cần

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/users"); // nếu chưa login thì quay về login
//       return;
//     }
//     const userData = JSON.parse(storedUser);
//     setUser(userData);
//     setFormData(userData);
//   }, [navigate]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       console.log(" user._id:", user._id || user.id);
//     console.log("formData gửi đi:", formData);

//       const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error("udate failure");

//       const updated = await response.json();
//       localStorage.setItem("user", JSON.stringify(updated));
//       setUser(updated);
//       setEditing(false);
//       window.dispatchEvent(new Event("userChanged"));
//       alert("Cập nhật thành công!");
//     } catch (err) {
//       console.error(" Lỗi khi cập nhật:", err);
//       alert("Cập nhật thất bại!");
//     }
//   };


//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     window.dispatchEvent(new Event("userChanged"));
//     navigate("/");
//   };

//   if (!user) return null;

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <User className="profile-icon" />
//         <div className="profile-info">
//           <input
//             type="text"
//             name="name"
//             value={formData.name || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Full name"
//           />
//           <input
//             type="text"
//             name="gender"
//             value={formData.gender || ""}
//             onChange={handleChange}
//             disabled={!editing}
//              placeholder="gender"
//           />
//           <input
//             type="email"
//             name="email"
//             value={formData.email || ""}
//             onChange={handleChange}
//             disabled={!editing}
//              placeholder="email"
//           />
//           <input
//             type="text"
//             name="phoneNumber"
//             value={formData.phoneNumber || ""}
//             onChange={handleChange}
//             disabled={!editing}
//              placeholder="phonenNumber"
//           />
//           <input
//             type="text"
//             name="address"
//             value={formData.address || ""}
//             onChange={handleChange}
//             disabled={!editing}
//              placeholder="address"
//           />

//           <p className="registration-date">
//             Registration date:{" "}
//             {user.createdAt
//               ? new Date(user.createdAt).toLocaleDateString("vi-VN")
//               : "13/10/2025"}
//           </p>
//         </div>

        {/* <div className="profile-buttons">
          {editing ? (
            <>
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button onClick={() => setEditing(true)}>Edit</button>
              <button>Change password</button>
            </>
          )} */}
          {/* <div className="profile-buttons">
  {editing ? (
    <>
      <button onClick={handleSave}>Save</button>
      <button onClick={() => setEditing(false)}>Cancel</button>
    </>
  ) : (
    <>
      <button onClick={() => setEditing(true)}>Edit</button>
      <button onClick={() => setShowChangePassword(!showChangePassword)}>
        {showChangePassword ? "Cancel" : "Change password"}
      </button>
    </>
  )}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button> */}
//           <div className="profile-buttons">
//   {editing ? (
//     <>
//       <button onClick={handleSave}>Save</button>
//       <button onClick={() => setEditing(false)}>Cancel</button>
//     </>
//   ) : showChangePassword ? (
//     <>
//       <button onClick={() => setShowChangePassword(false)}>Cancel</button>
//     </>
//   ) : (
//     <>
//       <button onClick={() => setEditing(true)}>Edit</button>
//       <button onClick={() => {
//         setShowChangePassword(true);
//         setEditing(false);
//       }}>
//         Change password
//       </button>
//     </>
//   )}
//   <button className="logout-btn" onClick={handleLogout}>
//     Logout
//   </button>
// </div>

//         </div>
//       </div>
    
//   );
// };

// export default UserProfile;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./UserProfile.css";
// import { User } from "lucide-react";
// import ChangePassword from "../components/ChangePassword.jsx";

// const UserProfile = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState({});
//   const [showChangePassword, setShowChangePassword] = useState(false);
//   const API_BASE = "http://localhost:3000/api/users"; // đổi nếu cần

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/users"); // nếu chưa login thì quay về login
//       return;
//     }
//     const userData = JSON.parse(storedUser);
//     setUser(userData);
//     setFormData(userData);
//   }, [navigate]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSave = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       console.log(" user._id:", user._id || user.id);
//       console.log("formData gửi đi:", formData);

//       const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error("update failure");

//       const updated = await response.json();
//       localStorage.setItem("user", JSON.stringify(updated));
//       setUser(updated);
//       setEditing(false);
//       window.dispatchEvent(new Event("userChanged"));
//       alert("Cập nhật thành công!");
//     } catch (err) {
//       console.error("Lỗi khi cập nhật:", err);
//       alert("Cập nhật thất bại!");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     window.dispatchEvent(new Event("userChanged"));
//     navigate("/");
//   };

//   if (!user) return null;

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         {/* Nếu đang đổi mật khẩu thì chỉ hiện ChangePassword */}
//         {showChangePassword ? (
//           <>
//             <h2 className="change-title">Đổi mật khẩu</h2>
//             <ChangePassword
//               userId={user._id || user.id}
//               onCancel={() => setShowChangePassword(false)}
//             />
//           </>
//         ) : (
//           <>
//             <User className="profile-icon" />
//             <div className="profile-info">
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name || ""}
//                 onChange={handleChange}
//                 disabled={!editing}
//                 placeholder="Full name"
//               />
//               <input
//                 type="text"
//                 name="gender"
//                 value={formData.gender || ""}
//                 onChange={handleChange}
//                 disabled={!editing}
//                 placeholder="Gender"
//               />
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email || ""}
//                 onChange={handleChange}
//                 disabled={!editing}
//                 placeholder="Email"
//               />
//               <input
//                 type="text"
//                 name="phoneNumber"
//                 value={formData.phoneNumber || ""}
//                 onChange={handleChange}
//                 disabled={!editing}
//                 placeholder="Phone number"
//               />
//               <input
//                 type="text"
//                 name="address"
//                 value={formData.address || ""}
//                 onChange={handleChange}
//                 disabled={!editing}
//                 placeholder="Address"
//               />

//               <p className="registration-date">
//                 Registration date:{" "}
//                 {user.createdAt
//                   ? new Date(user.createdAt).toLocaleDateString("vi-VN")
//                   : "13/10/2025"}
//               </p>
//             </div>

//             <div className="profile-buttons">
//               {editing ? (
//                 <>
//                   <button onClick={handleSave}>Save</button>
//                   <button onClick={() => setEditing(false)}>Cancel</button>
//                 </>
//               ) : (
//                 <>
//                   <button onClick={() => setEditing(true)}>Edit</button>
//                   <button
//                     onClick={() => {
//                       setShowChangePassword(true);
//                       setEditing(false);
//                     }}
//                   >
//                     Change password
//                   </button>
//                 </>
//               )}
//               <button className="logout-btn" onClick={handleLogout}>
//                 Logout
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserProfile;



import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./UserProfile.css";
import { User } from "lucide-react";
// import ChangePassword from "../components/ChangePassword.jsx"; // ✅ thêm import

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
//   // const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const API_BASE = "http://localhost:3000/api/users";

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/users"); // nếu chưa login thì quay về login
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

      console.log(" user._id:", user._id || user.id);
      console.log("formData gửi đi:", formData);

      const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // body: JSON.stringify(formData),
        body: JSON.stringify({
          name: formData.name,
          gender: formData.gender,
          phoneNumber: formData.phoneNumber,
          address: formData.address,

        }),
      });

      if (!response.ok) throw new Error("update failure");

      const updated = await response.json();
      localStorage.setItem("user", JSON.stringify(updated));
      setUser(updated);
      setEditing(false);
      window.dispatchEvent(new Event("userChanged"));
      alert("Cập nhật thành công!");
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
      alert("Cập nhật thất bại!");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("userChanged"));
    navigate("/");
  };

  // ✅ Đổi mật khẩu (viết trực tiếp trong đây)
  const handleChangePassword = async (e) => {
    e.preventDefault();

    // if (newPassword !== confirmPassword) {
    //   setPasswordMessage("❌ Mật khẩu xác nhận không khớp");
    //   return;
    // }

    try {
      const token = localStorage.getItem("token");
      // const res = await fetch(`${API_BASE}/${user._id || user.id}/change-password`, {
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
      if (!res.ok) throw new Error(data.message || "Lỗi khi đổi mật khẩu");
      setPasswordMessage("✅ " + data.message);
      setOldPassword("");
      setNewPassword("");
      // setConfirmPassword("");
    } catch (err) {
      setPasswordMessage("❌ " + err.message);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-container">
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

        {/* 🧩 Các nút chức năng */}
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
              {/* <button onClick={() => setEditing(true)} className="edit-btn">
                Sửa thông tin
              </button>
              <button
                onClick={() => setShowChangePassword(true)}
                className="password-btn"
              >
                Đổi mật khẩu
              </button>
               */}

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

           {/* 🔐 Modal đổi mật khẩu */}
      {showChangePassword && (
      <div className="modal-overlay"> 
          <div className="modal-content">
            <h3>Change Password</h3>
            <form className="change-password-form" onSubmit={handleChangePassword}>
              <input
               type="password"
               placeholder="Mật khẩu cũ"
               value={oldPassword}
                 onChange={(e) => setOldPassword(e.target.value)}
                 required
               />
               <input
                type="password"
                placeholder="Mật khẩu mới"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
               />
               {/* <input
                 type="password"
                 placeholder="Xác nhận mật khẩu mới"
                value={confirmPassword}
                 onChange={(e) => setConfirmPassword(e.target.value)}
                 required
               /> */}
               <button type="submit" className="save-btn">
                 Save
              </button>
             </form>
             {passwordMessage && (
               <p className="status-message">{passwordMessage}</p>
             )}
             <button
              onClick={() => setShowChangePassword(false)}
               className="close-btn"
            >
               Cancel
             </button>
           </div>
         </div>
       )}
     </div>
   );
 };

 export default UserProfile;




// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./UserProfile.css";
// import { User } from "lucide-react";
// // import { changePassword } from "../../../backend/src/controllers/userControllers";

// const UserProfile = () => {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState({});
//   const [showChangePassword, setShowChangePassword] = useState(false);
//   const [oldPassword, setOldPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   // const [confirmPassword, setConfirmPassword] = useState("");
//   const [passwordMessage, setPasswordMessage] = useState("");

//   const API_BASE = "http://localhost:3000/api/users";

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (!storedUser) {
//       navigate("/users");
//       return;
//     }
//     const userData = JSON.parse(storedUser);
//     setUser(userData);
//     setFormData(userData);
//   }, [navigate]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ Lưu thông tin cá nhân
//   const handleSave = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const response = await fetch(`${API_BASE}/${user._id || user.id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) throw new Error("Update failed");

//       const updated = await response.json();
//       localStorage.setItem("user", JSON.stringify(updated));
//       setUser(updated);
//       setEditing(false);
//       window.dispatchEvent(new Event("userChanged"));
//       alert("Cập nhật thành công!");
//     } catch (err) {
//       console.error("Lỗi khi cập nhật:", err);
//       alert("Cập nhật thất bại!");
//     }
//   };

//   // ✅ Đăng xuất
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     window.dispatchEvent(new Event("userChanged"));
//     navigate("/");
//   };

//   // ✅ Đổi mật khẩu (viết trực tiếp trong đây)
//   const handleChangePassword = async (e) => {
//     e.preventDefault();

//     // if (newPassword !== confirmPassword) {
//     //   setPasswordMessage("❌ Mật khẩu xác nhận không khớp");
//     //   return;
//     // }

//     try {
//       const token = localStorage.getItem("token");
//       // const res = await fetch(`${API_BASE}/${user._id || user.id}/change-password`, {
//         const res = await fetch(`${API_BASE}/${user._id || user.id}/change`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           oldPassword,
//           newPassword,
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.message || "Lỗi khi đổi mật khẩu");
//       setPasswordMessage("✅ " + data.message);
//       setOldPassword("");
//       setNewPassword("");
//       // setConfirmPassword("");
//     } catch (err) {
//       setPasswordMessage("❌ " + err.message);
//     }
//   };

//   if (!user) return null;

//   return (
//     <div className="profile-container">
//       <div className="profile-card">
//         <User className="profile-icon" />
//         <div className="profile-info">
//           <input
//             type="text"
//             name="name"
//             value={formData.name || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Full name"
//           />
//           <input
//             type="text"
//             name="gender"
//             value={formData.gender || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Gender"
//           />
//           <input
//             type="email"
//             name="email"
//             value={formData.email || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Email"
//           />
//           <input
//             type="text"
//             name="phoneNumber"
//             value={formData.phoneNumber || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Phone number"
//           />
//           <input
//             type="text"
//             name="address"
//             value={formData.address || ""}
//             onChange={handleChange}
//             disabled={!editing}
//             placeholder="Address"
//           />

//           <p className="registration-date">
//             Registration date:{" "}
//             {user.createdAt
//               ? new Date(user.createdAt).toLocaleDateString("vi-VN")
//               : "13/10/2025"}
//           </p>
//         </div>

//         {/* 🧩 Các nút chức năng */}
//         <div className="button-group">
//           {!editing ? (
//             <>
//               <button onClick={() => setEditing(true)} className="edit-btn">
//                 Sửa thông tin
//               </button>
//               <button
//                 onClick={() => setShowChangePassword(true)}
//                 className="password-btn"
//               >
//                 Đổi mật khẩu
//               </button>
//               <button onClick={handleLogout} className="logout-btn">
//                 Đăng xuất
//               </button>
//             </>
//           ) : (
//             <>
//               <button onClick={handleSave} className="save-btn">
//                 Lưu
//               </button>
//               <button onClick={() => setEditing(false)} className="cancel-btn">
//                 Hủy
//               </button>
//             </>
//           )}
//         </div>
//       </div>

//       {/* 🔐 Modal đổi mật khẩu */}
//       {showChangePassword && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3>Đổi mật khẩu</h3>
//             <form className="change-password-form" onSubmit={handleChangePassword}>
//               <input
//                 type="password"
//                 placeholder="Mật khẩu cũ"
//                 value={oldPassword}
//                 onChange={(e) => setOldPassword(e.target.value)}
//                 required
//               />
//               <input
//                 type="password"
//                 placeholder="Mật khẩu mới"
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 required
//               />
//               {/* <input
//                 type="password"
//                 placeholder="Xác nhận mật khẩu mới"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 required
//               /> */}
//               <button type="submit" className="save-btn">
//                 Lưu
//               </button>
//             </form>
//             {passwordMessage && (
//               <p className="status-message">{passwordMessage}</p>
//             )}
//             <button
//               onClick={() => setShowChangePassword(false)}
//               className="close-btn"
//             >
//               Đóng
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;
