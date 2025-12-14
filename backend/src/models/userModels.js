// import thư viện mongoose
import mongoose from "mongoose";

// tạo schema 
const userSchema = new mongoose.Schema(
  {
    // name field
    name: {
      // kiểu dữ liệu
      type: String,
      // tính bắt buộc: không
      required: false,
      // xóa khoảng trắng
      trim: true,
    },

    // email field
    email: {
      type: String,
      required: true,
      // tính duy nhất: có
      unique: true,
      // chuyển mọi email về chữ thường, ko phân biệt chữ hoa chữ thường
      lowercase: true,
      trim: true,
    },

    // role field
    role: {
      type: String,
      // role chỉ được phép nhận một trong các giá trị trong mảng là user hoặc librarian
      enum: ["user", "librarian"],
      // mặc định là user
      default: "user",
    },

    // password field
    password: {
      type: String,
      // chỉ bắt buộc nếu role là user
      required: function() { return this.role === "user"; } ,
      // chiều dài tối thiểu là 8 ký tự
      minlength: 8,
      // mặc định không được lấy ra khi query
      select: false, 
      trim:true,
    },

    // librarianCode field
    librarianCode: { 
      type: String, 
      // chỉ bắt buộc nếu role là librarian
      required: function() { return this.role === "librarian"; },
      trim:true,
    },

    // phoneNumber field, yêu cầu là 10 số
    phoneNumber: {
      type: String,
      trim:true,
      match: [/^\d{10}$/],
    },

    // gender field
    gender: {
      type: String,
      // chỉ có thể là 1 trong 3 giá trị trong mảng
      enum: ["female", "male", "other"],
      // mặc định là other
      default: "other",
    },

    // address field
    address: {
      type: String,
    },
  },

  {
    // mongoose tự động thêm 2 trường
    // createdAt -> lưu thời gian document được tạo
    // updatedAt -> lưu thời gian document được cập nhật lần cuối
    timestamps: true,
  }
);


// tạo model
const User = mongoose.model("User", userSchema);

// export mặc định model User
export default User;
