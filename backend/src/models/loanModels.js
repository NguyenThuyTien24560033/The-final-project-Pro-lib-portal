// import thư viện mongoose
import mongoose from "mongoose";
// tạo Schema
const loanSchema = new mongoose.Schema(
  {
    // user field
    user: {
      // lưu ObjectId trỏ tới 1 document trong collection users
      type: mongoose.Schema.Types.ObjectId,
      // để populate lấy thông tin user đầy đủ
      ref: "User", 
      // bắt buộc
      required: true,
    },
    // book field
    book: {
      // lưu ObjectId trỏ tới 1 document trong collection users
      type: mongoose.Schema.Types.ObjectId,
      // để populate lấy thông tin book đầy đủ
      ref: "Book",
      // bắt buộc
      required: true,
    },
    // ngày mượn
    loanDate: {
      type: Date,
      default: Date.now, 
    },
    // ngày trả
    returnDate: {
      type: Date, 
    },
    // trạng thái 1 trong 2 borrowed hoặc returned, mặc định là borrowed
    status: {
      type: String,
      enum: ["borrowed", "returned"],
      default: "borrowed",
    },
  },
  {
    // mongoose tự động tạo và cập nhật createdAt và updatedAt cho document
    timestamps: true,
  }
);

// tạo Model
const Loan = mongoose.model("Loan", loanSchema);
// export mặc định model Loan
export default Loan;
