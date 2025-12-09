// import useState để quản lý state trong component
import { useState } from "react";
// import css
import "./LibrarianLogin.css";
// import Toaster và toast để hiệ thông báo pop-up
import { Toaster, toast } from "sonner";
// import useNavigate để quản lí chuyển hướng
import { useNavigate } from "react-router-dom";
// khai báo hàm tên LibrarianLogin để quản lí việc đăng nhập của role librarian, nhận props onBack
const LibrarianLogin = ({ onBack }) => {
  // input các state
  // isLogin, email, librarianCode, loading là biến state
  // setIsloging, setEmail, setCode, setLoading là hàm cập nhật sate
  // đầu tiên là trạng thái login true
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [librarianCode, setCode] = useState("");
  // loading là trạng thái báo cho users biết là server đang xử lí
  // loading true để vô hiệu hóa việc bấm nút nhiều lần
  // tránh lỗi ko mong muốn hoặc việc gửi yêu cầu trùng lặp 
  const [loading, setLoading] = useState(false);
  // hook điều hướng
  const navigate = useNavigate();


  
// URL trỏ đến server chạy trên máy local (localhost) ở cổng 3000
// /api/users là endpoint của server, thường dùng để gửi request liên quan tới user
const API = "http://localhost:3000/api/users";

// khai báo hàm loginLibrarian xử lí việc đăng nhập của librarian
// gửi request đăng nhập user
// nhận vào 2 tham số: email, librarianCode
const loginLibrarian = async (email, librarianCode) => {
  // dùng try...catch để bắt lỗi
  try {
    // URL đầy đủ sẽ là "http://localhost:3000/api/users/login"
    const res = await fetch(`${API}/login`, {
      // phương thức POST -> tạo user account
      method: "POST",
      // dữ liệu gửi đi là JSON
      headers: { "Content-Type": "application/json" },
      // chuyển đối tượng { email, librarianCode } thành JSON để gửi lên server
      body: JSON.stringify({ email, librarianCode }),
    });

    // khai báo biến data rồi chuyển response từ server thành đối tượng JavaScript lưu vào
    const data = await res.json();

    // ko thành công thì hiện thông báo pop-up và trả về null
    if (!res.ok) {
      toast.error(data.message || "Login failed");
      return null;
    }

    // thành công thì respone data
    return data; 
    // nếu có lỗi thì báo lỗi, hiện thông báo, trả về null
  } catch (error) {
    console.error(" Error fetching login:", error);
    toast.error("Login failed");
    return null;
  }
};

  // khai báo hàm handleSubmit: quản lý toàn bộ quá trình submit form
  // e là event object do trình duyệt gửi khi form được submit
  const handleSubmit = async (e) => {
    // ngăn chặn việc reload mặc định của trang
    // tránh việc hàm xử lí chưa xong hoặc bị reload rồi mất dữ liệu
    e.preventDefault();
    // cập nhật trạng thái loading là true, báo cho users biết là đang chờ server phản hồi
    setLoading(true);

    // dùng try...catch để bắt lỗi
    try {
       // kiểm tra trạng thái isLogin
      if (isLogin) {
        // isLogin = true -> form đang ở Login mode
        // khai báo biến data nhận res object JS từ hàm loginLibrarian
        const data = await loginLibrarian(email, librarianCode);
        console.log("Data received from the API:", data);
        // nếu API trả về token, nghĩa là đăng nhập thành công
        if (data?.token) {
          // lưu dữ liệu vào localStorage 
          // lưu JWT hoặc token server trả về để giữ trạng thái đăng nhập
          localStorage.setItem("token", data.token);
          // lưu thông tin user -> hiển thị thông tin user trên UI hoặc lấy ra sau này
          localStorage.setItem("user", JSON.stringify(data.user));
          // lưu role của user -> phân quyền, và để ẩn/hiện UI theo role
          localStorage.setItem("role",  data.user.role);
          // hiển thị popup thông báo thành công cho người dùng
          toast.success("Login successful!");
          // kiểm tra user nhận từ server đã đúng chưa
          console.log("User from API:", data.user);
          // kiểm tra token đã được lưu vào localStorage đúng chưa
          console.log("Token stored:", data.token);
          // tạo event toàn cục để các component khác biết user đã thay đổi, từ đó lắng nghe và tự render mà ko cần reload
          window.dispatchEvent(new Event("userChanged"));
          // chuyển hướng về homepage
          navigate("/");
          // kiểm tra và gọi callback onBack nếu có
          // đóng modal hoặc quay về màn hình trước sau khi hoàn thành login/register
          if (onBack) onBack();

        }}
    
      // nếu có lỗi thì bắt lỗi, hiện thông báo
    } catch (err) {
      // hiển thị popup thông báo lỗi cho users
      toast.error(err.message || "Something went wrong");
      // dù cho là thực hiện code trong try hay catch đều phải đến finally thực hiện việc tắt trạng thái loading
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="login-container">
      {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
       {/* khối box */}
      <div className="login-box">
      {/* nút x => đóng form */}
        {/* onClick={() => navigate("/")} : khi click, dùng hook useNavigate để quay về homepage */}
        <span className="close-x" onClick={() => navigate("/")} >
        {/* render trên trình duyệt, sẽ hiển thị × trên màn hình */}
          &times;
        </span>
        {/* tiêu đề form */}
        <h2 className="title">Welcome Librarian</h2>

        {/* 2 nút tab để chuyển giữa Login và Register mode */}
        <div className="tab">
          {/* nếu đang login -> gán class active để style nút hiện đang chọn */}
          {/* onClick={() => setIsLogin(true)}: chuyển trạng thái form sang login */}
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          
        </div>

        {/* onSubmit={handleSubmit}: gọi hàm handleSubmit khi user submit form */}
        <form className="login-form" onSubmit={handleSubmit}>
           {/* input email
              value={email}: liên kết với state email
              onChange={(e) => setEmail(e.target.value)}: cập nhật state setEmail khi user nhập
              required: bắt buộc phải nhập 
          */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* input librarianCode
              value={librarianCode}: liên kết với state password
              onChange={(e) => setCode(e.target.value)}: cập nhật state setPassword khi user nhập
              required: bắt buộc phải nhập 
          */}
          <input
            type="librarianCode"
            placeholder="librarianCode"
            value={librarianCode}
            onChange={(e) => setCode(e.target.value)}
            required
          />

       
          {/* nút submit */}
          {/* disabled={loading}: loading=true -> tránh bấm nhiều lần */}
          {/* loading ? "Processing..." : ...
              loading = true -> hiển thị "Processing..."
              loading = false -> đánh giá tiếp phần sau (isLogin ? "Login" : "")
              isLogin ? "Login" : ""
              isLogin = true -> hiển thị "Login"
          */}
          <button type="submit" className="login-btn" disabled={loading}>
            
             {loading ? "Processing..." : isLogin ? "Login" : ""}
          </button>

          
        </form>
      </div>
    </div>
  );
};
// export mặc định hàm LibrarianLogin
export default LibrarianLogin;
