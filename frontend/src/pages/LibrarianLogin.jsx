
import React, { useState } from "react";
import "./LibrarianLogin.css";
import { loginLibrarian} from "../../API backend/librarian.jsx";
import { Toaster, toast } from "sonner";
import { useNavigate } from "react-router-dom";
const LibrarianLogin = ({ onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [librarianCode, setCode] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const data = await loginLibrarian(email, librarianCode);
        console.log("Data nhận được từ API:", data);
        if (data?.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("role", "librarian");
          toast.success("Login successful!");
          console.log("Token stored:", data.token);
          window.dispatchEvent(new Event("userChanged"));
          console.log(" userChanged event dispatched!");
          navigate("/");
          // <button type="button" onClick={() => navigate("/")}>Test Navigate</button>
          if (onBack) onBack(); // Đóng form sau khi login

        }}
    //   } else {
        // if (password !== confirmPassword) {
        //   toast.error("Passwords do not match!");
        //   return;
        // }
    //     await registerUser(email, password, confirmPassword);
    //     toast.success("Registered successfully!");
    //     setIsLogin(true);
    //   }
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
        <span className="close-x" onClick={() => navigate("/")} >
          &times;
        </span>
        <h2 className="title">Welcome Librarian</h2>

        <div className="tab">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          {/* <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button> */}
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
            type="librarianCode"
            placeholder="librarianCode"
            value={librarianCode}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          {/* {!isLogin && (
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )} */}

          {/* {isLogin && (
            <div className="forgot">
              <a href="#">Forgot password?</a>
            </div>
          )} */}

          <button type="submit" className="login-btn" disabled={loading}>
            {/* {loading ? "Processing..." : isLogin ? "Login" : "Register"} */}
             {loading ? "Processing..." : isLogin ? "Login" : "Register"}
          </button>

          {/* <p className="switch-text">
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
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default LibrarianLogin;
