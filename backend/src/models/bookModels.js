// import thư viện moongoose
import mongoose from "mongoose";

// tạo schema
const bookSchema = new mongoose.Schema(
  {
    // title field, kiểu dữ liệu string, bắt buộc có và xóa khoảng trắng ở đầu và cuối 
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // authror field
    author: {
      type: String,
      required: true,
      trim: true,
    },

    // category field
    category: {
      type: String,
      trim: true,
    },

    // description field
    description: {
      type: String,
    },

    // totalCopies field, tổng số sách hiện có, mặc định giá trị ban đầu là 1
    totalCopies: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },

    // availableCopies field, số sách hiện còn lại, mặc định giá trị ban đầu là 1
    availableCopies: {
      type: Number,
      required: true,
      default: 1,
      min: 0,
    },

    // location field
     location: {
      type: String, 
      required: true,
      trim: true,
    },
    
    // coverImage,  URL ảnh bìa sách
    coverImage: {
      type: String, 
      required: true,
    },
  },

  // MongoDB tự thêm createdAt, updatedAt thời điểm tạo sách và thời điểm cuối cập nhật sách
  {
    timestamps: true, 
  }
);

// biến Schema thành Model
const Book = mongoose.model("Book", bookSchema);

// export mặc định model Book
export default Book;
