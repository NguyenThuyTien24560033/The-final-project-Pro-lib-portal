import express from "express";
import {
  getAllBooks,
  getLatestBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookControllers.js";

const router = express.Router();

// Lấy tất cả sách
router.get("/", getAllBooks);

//Lấy 3 sách mới nhất
router.get("/latest", getLatestBooks);

// Lấy 1 sách theo ID
router.get("/:id", getBookById);

// Thêm sách mới
router.post("/", createBook);

// Cập nhật sách
router.put("/:id", updateBook);

// Xóa sách
router.delete("/:id", deleteBook);

export default router;




