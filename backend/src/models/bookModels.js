import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
    },
    totalCopies: {
      type: Number,
      required: true,
      default: 1,
    },
    availableCopies: {
      type: Number,
      required: true,
      default: 1,
    },

     location: {
      type: String, // 🔹 Thêm trường location
      trim: true,
    },
    
    coverImage: {
      type: String, // URL ảnh bìa sách (nếu có)
    },
  },
  {
    timestamps: true, // MongoDB tự thêm createdAt, updatedAt
  }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
