
import mongoose from "mongoose";

const loanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // người mượn
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book", // sách được mượn
      required: true,
    },
    loanDate: {
      type: Date,
      default: Date.now, // ngày mượn
    },
    dueDate: {
      type: Date, // hạn trả
      required: true,
    },
    returnDate: {
      type: Date, // ngày thực tế trả (nếu có)
    },
    status: {
      type: String,
      enum: ["borrowed", "returned", "overdue"],
      default: "borrowed",
    },
  },
  {
    timestamps: true,
  }
);

const Loan = mongoose.model("Loan", loanSchema);
export default Loan;
