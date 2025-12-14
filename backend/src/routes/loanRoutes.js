import express from "express";
// import các hàm controller tương ứng 
import { borrowBook, returnBook, getAllLoans, getLoansByUser} from "../controllers/loanControllers.js";
// tạo biến router để gán các route handler
const router = express.Router();
//mượn sacgs
router.post("/borrow", borrowBook);
//trả sách
router.put("/:id/return", returnBook);
//lấy danh sách mượn/trả của tất cả user
router.get("/", getAllLoans);
//lấy danh sách mượn/trả của 1 user theo id
router.get("/user/:userId", getLoansByUser);

//export mặc định router để dùng
export default router;
