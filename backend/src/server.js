// import các thư viện và file cần thiết
// tạo server API
import express from "express";
// kết nối MongoDB
import connectDB  from "./config/db.js";
// đọc biến môi trường
import dotenv from "dotenv";
// routers
import bookRoutes from "./routes/bookRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import loanRoutes from "./routes/loanRoutes.js";
// tránh lỗi CORS
import cors from 'cors';

// tạo ứng dụng Express và bật dotenv để đọc .env
const app = express();
dotenv.config();
// cho phép server nhận JSON và form-data nhưng tối đa là 20mb
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));
// cho React (5173) gọi và kết nối API
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
// gắn router bookRoutes vào path /api/books
app.use("/api/books", bookRoutes);
// gắn router userRoutes vào path /api/users
app.use("/api/users", userRoutes);
// gắn router loanRoutes vào path /api/loans
app.use("/api/loans", loanRoutes);

// kết nối MongoDB rồi mới chạy server trên cổng 3000
connectDB().then( () => {
    app.listen(3000, () => {
    console.log("server starts in a port 3000");
    });

});
