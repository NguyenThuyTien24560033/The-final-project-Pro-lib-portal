import Loan from "../models/loanModels.js";
import Book from "../models/bookModels.js";
import User from "../models/userModels.js";

// [POST] /api/loans/borrow - Mượn sách
export const borrowBook = async (req, res) => {
  try {
    const { email, bookId, dueDate } = req.body;

    // Kiểm tra đầu vào
    if (!email || !bookId || !dueDate) {
      return res.status(400).json({ message: "Thiếu thông tin mượn sách" });
    }

    // Kiểm tra user tồn tại
    const user = await User.findOne({email});
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Kiểm tra sách tồn tại và còn bản copy
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Không tìm thấy sách" });
    }
    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: "Sách không khả dụng" });
    }

    //  Kiểm tra user đã mượn quyển này mà chưa trả chưa
    const existingLoan = await Loan.findOne({
      user: user._id,
      book: bookId,
      status: "borrowed", // chỉ xét các loan chưa trả
    });

    if (existingLoan) {
      return res.status(400).json({
        message: "Người dùng đã mượn quyển sách này và chưa trả!",
      });
    }

    // Tạo loan mới
    const newLoan = new Loan({
      user: user._id,
      book: bookId,
      dueDate,
      status: "borrowed", // tuỳ schema loan của cậu
    });
    await newLoan.save();

    // Giảm số lượng sách còn lại
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({
      message: "Mượn sách thành công",
      loan: newLoan,
    });
  } catch (error) {
    console.error("Lỗi khi mượn sách:", error);
    res.status(500).json({ message: "Lỗi khi mượn sách", error });
  }
};

// // [PUT] /api/loans/return - Trả sách
// export const returnBook = async (req, res) => {
//   try {
//     const loan = await Loan.findById(req.params.id).populate("book");
//     if (!loan) return res.status(404).json({ message: "Không tìm thấy đơn mượn" });

//     loan.status = "returned";
//     loan.returnDate = new Date();
//     await loan.save();

//     // Tăng lại số lượng sách
//     loan.book.availableCopies += 1;
//     await loan.book.save();

//     res.status(200).json({ message: "Trả sách thành công", loan });
//   } catch (error) {
//     res.status(500).json({ message: "Lỗi khi trả sách", error });
//   }
// };

//  [GET] /api/loans - Xem danh sách mượn

//  [PUT] /api/loans/:id/return - Trả sách
export const returnBook = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id).populate("book");
    if (!loan) {
      return res.status(404).json({ message: "Không tìm thấy đơn mượn" });
    }

    if (loan.status === "returned") {
      return res.status(400).json({ message: "Sách này đã được trả rồi" });
    }

    // Cập nhật trạng thái
    loan.status = "returned";
    loan.returnDate = new Date();
    await loan.save();

    // Tăng lại số lượng sách (dùng model Book riêng)
    const book = await Book.findById(loan.book._id);
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    res.status(200).json({
      message: "Trả sách thành công",
      loan,
    });
  } catch (error) {
    console.error(" Lỗi khi trả sách:", error);
    res.status(500).json({ message: "Lỗi khi trả sách", error });
  }
};

//xem ds mượn
export const getAllLoans = async (req, res) => {
  try {
    const loans = await Loan.find().populate("user", "name email").populate("book", "title author");
    res.status(200).json(loans);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách mượn", error });
  }
};
// Xem danh sách mượn sách của 1 user
export const getLoansByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Tìm tất cả loan của user
    const loans = await Loan.find({ user: userId })
      .populate("book", "title author")
      .populate("user", "name email");

    if (!loans || loans.length === 0) {
      return res.status(404).json({ message: "Người dùng này chưa mượn sách nào" });
    }

    res.status(200).json(loans);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách mượn theo user:", error);
    res.status(500).json({ message: "Lỗi khi lấy danh sách mượn theo user", error });
  }
};
export default {
borrowBook,
returnBook,
getAllLoans,
getLoansByUser,
};