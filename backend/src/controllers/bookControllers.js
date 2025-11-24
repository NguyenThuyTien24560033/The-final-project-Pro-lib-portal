import Book from "../models/bookModels.js";
// import multer from "multer";

// [GET] /api/books - Lấy toàn bộ sách
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách sách", error });
  }
};

// 📘 [GET] /api/books/latest - Lấy 3 sách mới nhất
export const getLatestBooks = async (req, res) => {
  try {
    const latestBooks = await Book.find().sort({ createdAt: -1 }).limit(3);
    res.json(latestBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// [GET] /api/books/:id - Lấy 1 sách theo ID
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy sách", error });
  }
};

// [POST] /api/books - Thêm sách mới
export const createBook = async (req, res) => {
  try {
    const { title, author, category, description, totalCopies, availableCopies, location,coverImage} = req.body;
    // if (role !== "librarian") {
    //   return res.status(403).json({ message: "Bạn không có quyền thêm sách" });
    // }
    const newBook = new Book({ title, author, category, description,  totalCopies, availableCopies, location,coverImage});
    const savedBook = await newBook.save();
    res.status(201).json(savedBook);
  } catch (error) {
    console.error("Lỗi khi gọi createBook", error);
    res.status(400).json({ message: "Lỗi khi thêm sách", error });
  }
};


//  [PUT] /api/books/:id - Cập nhật thông tin sách
export const updateBook = async (req, res) => {
  try {
    const { title, author, category, description, totalCopies, availableCopies, location,coverImage} = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
       {title, author, category, description, totalCopies, availableCopies, location,coverImage},
      {new: true,}
    );
    if (!updatedBook)
      return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json(updatedBook);
  } catch (error) {
    console.error("Lỗi khi gọi updatedBook", error);
    res.status(400).json({ message: "Lỗi khi cập nhật sách", error });
  }
};

// [DELETE] /api/books/:id - Xóa sách
export const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook)
      return res.status(404).json({ message: "Không tìm thấy sách" });
    res.status(200).json({ message: "Đã xóa sách thành công" });
  } catch (error) {
    console.error("Lỗi khi gọi deleteBook", error);
    res.status(400).json({ message: "Lỗi khi xóa sách", error });
  }
};

export default {
  getAllBooks,
  getLatestBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};