// import thư viện express
import express from "express";
// import các hàm xử lí bên controller
import { registerUser, loginUser, getAllUser, getUserById, updateUser, changePassword } from "../controllers/userControllers.js";

// Tạo biến router để gán các route handler
const router = express.Router();

// Lấy tất cả users
router.get("/", getAllUser);

// Lấy 1 user bằng id
router.get("/:id", getUserById);

// Đăng ký
router.post("/register", registerUser);

// Đăng nhập
router.post("/login", loginUser);


// Đổi mật khẩu
router.put("/:id/change", changePassword);

// Cập nhật data
router.put("/:id", updateUser);



// export mặc định router
export default router;
