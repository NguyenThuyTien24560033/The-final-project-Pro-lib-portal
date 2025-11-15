// import React, {useState} from "react";
// import './UserLogin.css'
// import { loginUser, registerUser } from "../../API backend/userApi";
// import { Toaster, toast } from "sonner";

// const UserLogin = ({onBack}) => {
//   const API = "http://localhost:3000/api/users";
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setLoading(true);

//     try {
//       const data = isLogin
//         ? await loginUser(email, password)
//         : await registerUser(email, password, confirmPassword);

//       setMessage(isLogin ? "Login successful!" : "Registered successfully!");

//       if (isLogin && data.token) {
//         localStorage.setItem("token", data.token);
//         console.log("Token stored:", data.token);
//       }
//     } catch (err) {
//       setMessage(`${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };







//   return (
//     <div className="login-container">
//       <div className="login-box">
//       <h2 className="title">Welcome to the Library Login</h2>
//       <div className="tab">
//         <button 
//         className={isLogin ? "active": ""}
//         onClick={()=>setIsLogin(true)}
//         >
//         Login
//         </button>

//        <button 
//         className={!isLogin ? "active": ""}
//         onClick={()=>setIsLogin(false)}
//         >
//         Register
//         </button>
//         {/* <button
//             className={!isLogin ? "active" : ""}
//             onClick={() => navigate("/users/register")}
//           >
//             Register
//           </button> */}
//       </div>
//       {isLogin ? (
//           <form className="login-form">
//             <input type="email" placeholder="Email" />
//             <input type="password" placeholder="Password" />
//             <div className="forgot">
//               <a href="#">Forgot password?</a>
//             </div>
//             <button type="submit" className="login-btn">
//               Login
//             </button>
//             <p className="switch-text">
//               Don't have an account?{" "}
//               <span onClick={() => setIsLogin(false)}>Sign up now</span>
//             </p>
//           </form>
//         ) : (
//           <form className="register-form">
//             <input type="email" placeholder="Email" />
//             <input type="password" placeholder="Password" />
//             <input type="password" placeholder="Confirm password" />
//             <button type="submit" className="login-btn" onClick={() => navigate("/users/register")}>
//               Register
//             </button>
//             <p className="switch-text">
//               Already have an account?{" "}
//               <span onClick={() => setIsLogin(true)}>Login</span>
//             </p>
//           </form>
//         )}
//     </div>
//     </div>
//   )
// }

// export default UserLogin;




// import React, { useState } from "react";
// import "./UserLogin.css";
// import { loginUser, registerUser } from "../../API backend/userApi";
// import { Toaster, toast } from "sonner";
// import { useNavigate } from "react-router-dom";
// const UserLogin = ({ onBack }) => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (isLogin) {
//         const data = await loginUser(email, password);
//         console.log("Data nhận được từ API:", data);
//         if (data?.token) {
//           localStorage.setItem("token", data.token);
//           localStorage.setItem("user", JSON.stringify(data.user));
//           toast.success("Login successful!");
//           console.log("Token stored:", data.token);
//           window.dispatchEvent(new Event("userChanged"));
//           console.log(" userChanged event dispatched!");
//           navigate("/");
//           // <button type="button" onClick={() => navigate("/")}>Test Navigate</button>
//           if (onBack) onBack(); // 🟢 Đóng form sau khi login

//         }
//       } else {
//         if (password !== confirmPassword) {
//           toast.error("Passwords do not match!");
//           return;
//         }
//         await registerUser(email, password, confirmPassword);
//         toast.success("Registered successfully!");
//         setIsLogin(true);
//       }
//     } catch (err) {
//       toast.error(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <div className="login-container">
//       <Toaster position="top-center" richColors />
//       <div className="login-box">
//         <h2 className="title">Welcome to the Library Portal</h2>

//         <div className="tab">
//           <button
//             className={isLogin ? "active" : ""}
//             onClick={() => setIsLogin(true)}
//           >
//             Login
//           </button>
//           <button
//             className={!isLogin ? "active" : ""}
//             onClick={() => setIsLogin(false)}
//           >
//             Register
//           </button>
//         </div>

//         <form className="login-form" onSubmit={handleSubmit}>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           {!isLogin && (
//             <input
//               type="password"
//               placeholder="Confirm password"
//               value={confirmPassword}
//               onChange={(e) => setConfirmPassword(e.target.value)}
//               required
//             />
//           )}

//           {isLogin && (
//             <div className="forgot">
//               <a href="#">Forgot password?</a>
//             </div>
//           )}

//           <button type="submit" className="login-btn" disabled={loading}>
//             {loading ? "Processing..." : isLogin ? "Login" : "Register"}
//           </button>

//           <p className="switch-text">
//             {isLogin ? (
//               <>
//                 Don’t have an account?{" "}
//                 <span onClick={() => setIsLogin(false)}>Sign up now</span>
//               </>
//             ) : (
//               <>
//                 Already have an account?{" "}
//                 <span onClick={() => setIsLogin(true)}>Login</span>
//               </>
//             )}
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UserLogin;


import React, { useState } from "react";
import "./UserLogin.css";
import { loginUser, registerUser } from "../../API backend/userApi";
import { Toaster, toast } from "sonner";
import { useNavigate } from "react-router-dom";
const UserLogin = ({ onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const data = await loginUser(email, password);
        console.log("Data nhận được từ API:", data);
        if (data?.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("token", data.token);
          localStorage.setItem("role", data.user.role); // ⬅️ Ở đây nè
          localStorage.setItem("userId", data.user._id || data.user.id);
          console.log("User từ API:", data.user);
          toast.success("Login successful!");
          console.log("Token stored:", data.token);
          window.dispatchEvent(new Event("userChanged"));
          console.log(" userChanged event dispatched!");
          navigate("/");
          // <button type="button" onClick={() => navigate("/")}>Test Navigate</button>
          if (onBack) onBack(); // 🟢 Đóng form sau khi login

        }
      } else {
        if (password !== confirmPassword) {
          toast.error("Passwords do not match!");
          return;
        }
        await registerUser(email, password, confirmPassword);
        toast.success("Registered successfully!");
        setIsLogin(true);
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="login-container">
      <Toaster position="top-center" richColors />
      <div className="login-box">
        <h2 className="title">Welcome to the Library Portal</h2>

        <div className="tab">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}

          {isLogin && (
            <div className="forgot">
              <a href="#">Forgot password?</a>
            </div>
          )}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Processing..." : isLogin ? "Login" : "Register"}
          </button>

          <p className="switch-text">
            {isLogin ? (
              <>
                Don’t have an account?{" "}
                <span onClick={() => setIsLogin(false)}>Sign up now</span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span onClick={() => setIsLogin(true)}>Login</span>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
