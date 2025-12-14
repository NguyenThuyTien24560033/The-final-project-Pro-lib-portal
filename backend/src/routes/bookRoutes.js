// import thư viện express 
import express from "express";
// import hàm controller tương ứng
import {
  getAllBooks,
  getLatestBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookControllers.js";

// tạo biến router để gán các route handler
const router = express.Router();

// lấy tất cả sách
router.get("/", getAllBooks);

//lấy 3 sách mới nhất
router.get("/latest", getLatestBooks);

// lấy 1 sách theo id
router.get("/:id", getBookById);

// thêm sách mới
router.post("/", createBook);

// cập nhật sách
router.put("/:id", updateBook);

// xóa sách
router.delete("/:id", deleteBook);

//export mặc định router để dùng
export default router;




