import express from "express";
import connectDB  from "./config/db.js";
import dotenv from "dotenv";
import bookRoutes from "./routes/bookRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import loanRoutes from "./routes/loanRoutes.js";
import cors from 'cors';


const app = express();
dotenv.config();
// connectDB();
// app.use(express.json());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));
// app.use(cors({origin:"http://localhost:5173"}))
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);
app.use("/api/loans", loanRoutes);

const PORT = process.env.PORT || 3000
connectDB().then( () => {
    app.listen(PORT, () => {
    console.log(`server bắt đầu trên cổng ${PORT}`);
    });

});
