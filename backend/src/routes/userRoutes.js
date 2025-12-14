// import thư viện express
import express from "express";
// import các hàm xử lí bên controller
import { registerUser, loginUser, getAllUser, getUserById, updateUser, changePassword } from "../controllers/userControllers.js";

// tạo biến router để gán các route handler
const router = express.Router();

// lấy tất cả users
router.get("/", getAllUser);

// lấy 1 user bằng id
router.get("/:id", getUserById);

// đăng ký
router.post("/register", registerUser);

// đăng nhập
router.post("/login", loginUser);


// đổi mật khẩu
router.put("/:id/change", changePassword);

// cập nhật profile user
router.put("/:id", updateUser);



// export mặc định router để dùng
export default router;


