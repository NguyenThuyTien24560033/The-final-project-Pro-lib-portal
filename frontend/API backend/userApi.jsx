// // import React from 'react'
// // import axios from "axios";
// import { Toaster, toast } from "sonner";
// const API="http://localhost:3000/api/users";
// export const loginUser = async (email, password) =>{
//     try {
//         const res = await fetch(`${API}/login`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//         });
//         const data = await res.json();

//     } catch (error) {
//         console.error("Lỗi khi truy xuất login",error);
//         toast.error("Login failed");
//     }
    
// }

// export const registerUser = async (email, password, confirmPassword) =>{
//     try {
//         const res = await fetch(`${API}/register`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password, confirmPassword}),
//         });
//         const data = await res.json();

//     } catch (error) {
//         console.error("Lỗi khi truy xuất register",error);
//         toast.error("Register failed");
//     }
    
// }



// // const userApi = () => {
// //   return (
// //     <div>
      
// //     </div>
// //   )
// // }

// // export default userApi



import { toast } from "sonner";

const API = "http://localhost:3000/api/users";

// LOGIN
export const loginUser = async (email, password) => {
  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      // nếu backend trả lỗi (VD: sai mật khẩu)
      toast.error(data.message || "Login failed");
      return null;
    }

    toast.success("Login successful!");
    return data; // Trả data về để component dùng tiếp
  } catch (error) {
    console.error(" Lỗi khi truy xuất login:", error);
    toast.error("Login failed");
    return null;
  }
};

// REGISTER
export const registerUser = async (email, password, confirmPassword) => {
  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, confirmPassword }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Register failed");
      return null;
    }

    toast.success("Register successful!");
    return data;
  } catch (error) {
    console.error(" Lỗi khi truy xuất register:", error);
    toast.error("Register failed");
    return null;
  }
};
