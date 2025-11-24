import express from "express";
import { registerUser, loginUser, getAllUser, getUserById, updateUser, deletedUser } from "../controllers/userControllers.js";
import { changePassword } from "../controllers/userControllers.js";
const router = express.Router();

// Lấy tất cả users
router.get("/", getAllUser);

// Lấy 1 sách theo ID
router.get("/:id", getUserById);

// Đăng ký tài khoản
router.post("/register", registerUser);

// Đăng nhập
router.post("/login", loginUser);


// router.put("/:id/change-password", changePassword);
router.put("/:id/change", changePassword);
router.put("/:id", updateUser);
// Xóa user
router.delete("/:id", deletedUser);

// Lấy thông tin profile (sau này có thể cần token)
// router.get("/profile/:id", getUserProfile);

export default router;
