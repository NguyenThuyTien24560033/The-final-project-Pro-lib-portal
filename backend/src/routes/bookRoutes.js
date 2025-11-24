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



// import express from "express";
// import multer from "multer";
// import {
//   getAllBooks,
//   getLatestBooks,
//   getBookById,
//   createBook,
//   updateBook,
//   deleteBook,
// } from "../controllers/bookControllers.js";

// const router = express.Router();

// /* ========== MULTER UPLOAD CONFIG ========== */
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // lưu ảnh vào thư mục uploads/
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname); // đặt tên file
//   },
// });

// const upload = multer({ storage });
// /* ========================================== */

// // Lấy tất cả sách
// router.get("/", getAllBooks);

// // Lấy 3 sách mới nhất
// router.get("/latest", getLatestBooks);

// // Lấy 1 sách theo ID
// router.get("/:id", getBookById);

// // Thêm sách mới ( CHỖ QUAN TRỌNG)
// router.post("/", upload.single("coverImage"), createBook);

// // Cập nhật sách
// router.put("/:id", upload.single("coverImage"), updateBook);

// // Xóa sách
// router.delete("/:id", deleteBook);

// export default router;
