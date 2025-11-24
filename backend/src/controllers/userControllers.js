// import User from "../models/userModels.js";
// // import bcrypt from "bcryptjs";

// //  [POST] /api/users/register - Đăng ký tài khoản
// export const registerUser = async (req, res) => {
//   try {
//     // const { name, email, password, confirmPassword, role } = req.body;
//     const { name, email, password, confirmPassword, role, librarianCode } = req.body;

//     // Kiểm tra trùng email
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email đã được sử dụng" });
//     }

//      //  Kiểm tra xác nhận mật khẩu
//     // if (password !== confirmPassword) {
//     //   return res.status(400).json({ message: "Mật khẩu xác nhận không khớp" });
//     // }
//     const userRole = role || "user";

//     // Nếu là user, kiểm tra password
//     if (userRole === "user") {
//       if (!password || !confirmPassword) return res.status(400).json({ message: "Vui lòng nhập mật khẩu" });
//       if (password !== confirmPassword) return res.status(400).json({ message: "Mật khẩu xác nhận không khớp" });
//     }

//     // Nếu là librarian, kiểm tra librarianCode
//     if (userRole === "librarian" && !librarianCode) {
//       return res.status(400).json({ message: "Vui lòng nhập mã thủ thư" });
//     }

//     // Mã hoá mật khẩu
//     // const hashedPassword = await bcrypt.hash(password, 10);

//     // Tạo user mới
//     const newUser = new User({
//       name,
//       email,
//       role: userRole,
//       password: password || undefined,
//       librarianCode: librarianCode || undefined,
//     });

//     const savedUser = await newUser.save();
//     res.status(201).json({
//       message: "Đăng ký thành công",
//       user: {
//         id: savedUser._id,
//         name: savedUser.name,
//         email: savedUser.email,
//         role: savedUser.role,
//       },
//     });
//   } catch (error) {
//     console.error("Lỗi khi gọi registerUser", error);
//     res.status(500).json({ message: "Lỗi khi đăng ký", error });
//   }
// };

// // [POST] /api/users/login - Đăng nhập
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password, librarianCode } = req.body;

//     // Tìm user theo email
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "Email không tồn tại" });
//     }

//      if (user.role === "user") {
//       // Kiểm tra password
//       // const isMatch = await bcrypt.compare(password, user.password);
//       // const isMatch = await bcrypt.compare(password, user.password);
//       // if (!isMatch) return res.status(401).json({ message: "Sai mật khẩu" });

//     } else if (user.role === "librarian") {
//       // Kiểm tra librarianCode
//       if (user.librarianCode !== librarianCode) {
//         return res.status(401).json({ message: "Mã thủ thư không đúng" });
//       }
//     }

//     res.status(200).json({
//       message: "Đăng nhập thành công",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   } catch (error) {
//     console.error("Lỗi khi gọi loginUser", error);
//     res.status(500).json({ message: "Lỗi khi đăng nhập", error });
//   }
// };

// export default {
//   registerUser,
//   loginUser,
// //   getUserProfile,
// };



import User from "../models/userModels.js";
// import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// [GET] /api/books - Lấy toàn bộ sách
export const getAllUser = async (req, res) => {
  try {
    const users = await User.find().select("-__v");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách user", error });
  }
};

// [GET] /api/books/:id - Lấy 1 sách theo ID
export const getUserById = async (req, res) => {
  try {
    const users = await User.findById(req.params.id);
    if (!users) return res.status(404).json({ message: "Không tìm thấy user" });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy user", error });
  }
};

// [POST] /api/users/register - Đăng ký tài khoản
export const registerUser = async (req, res) => {
  try {
    // const { name, email, password, confirmPassword, role } = req.body;
    const { name, email, password, confirmPassword, role, librarianCode } = req.body;

    // Kiểm tra trùng email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã được sử dụng" });
    }

    const userRole = role || "user";

    // Nếu là user, kiểm tra password
    if (userRole === "user") {
      if (!password || !confirmPassword) return res.status(400).json({ message: "Vui lòng nhập mật khẩu" });
      if (password !== confirmPassword) return res.status(400).json({ message: "Mật khẩu xác nhận không khớp" });
    }

    // Nếu là librarian, kiểm tra librarianCode
    if (userRole === "librarian" && !librarianCode) {
      return res.status(400).json({ message: "Vui lòng nhập mã thủ thư" });
    }

    // Tạo user mới
    const newUser = new User({
      name,
      email,
      role: userRole,
      password: password || undefined,
      librarianCode: librarianCode || undefined,
    });

    const savedUser = await newUser.save();
    res.status(201).json({
      message: "Đăng ký thành công",
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        role: savedUser.role,
      },
    });
  } catch (error) {
    console.error("Lỗi khi gọi registerUser", error);
    res.status(500).json({ message: "Lỗi khi đăng ký", error });
  }
};

// // [POST] /api/users/login - Đăng nhập tài khoản
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password, librarianCode } = req.body;

//     const user = await User.findOne({ email }).select("+password");
//     if (!user) {
//       return res.status(400).json({ message: "Email không tồn tại" });
//     }

//     if (user.role === "user") {
//       if (!password) {
//         return res.status(400).json({ message: "Vui lòng nhập mật khẩu" });
//       }

//       // const isMatch = await bcrypt.compare(password, user.password);
//       if (user.password !== password) {
//         return res.status(401).json({ message: "Sai mật khẩu" });
//       }

//     } else if (user.role === "librarian") {
//       if (!librarianCode) {
//         return res.status(400).json({ message: "Vui lòng nhập mã thủ thư" });
//       }
//       if (user.librarianCode !== librarianCode) {
//         return res.status(401).json({ message: "Mã thủ thư không đúng" });
//       }
//     }

//      //  Tạo token trước khi gửi phản hồi
//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       "yourSecretKey", //  tạm thời hardcode, sau này để trong .env
//       { expiresIn: "1d" }
//     );
//     res.status(200).json({
//       message: "Đăng nhập thành công",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },token,
//     });
//   } catch (error) {
//     console.error("Lỗi khi gọi loginUser", error);
//     res.status(500).json({ message: "Lỗi khi đăng nhập", error });
//   }
  
// };


export const loginUser = async (req, res) => {
  try {
    const { email, password, librarianCode } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Email không tồn tại" });
    }

    if (user.role === "user") {
      if (!password) {
        return res.status(400).json({ message: "Vui lòng nhập mật khẩu" });
      }

      // const isMatch = await bcrypt.compare(password, user.password);
      if (user.password !== password) {
        return res.status(401).json({ message: "Sai mật khẩu" });
      }
    } else if (user.role === "librarian") {
      if (!librarianCode) {
        return res.status(400).json({ message: "Vui lòng nhập mã thủ thư" });
      }
      if (user.librarianCode !== librarianCode) {
        return res.status(401).json({ message: "Mã thủ thư không đúng" });
      }
    }

    //  Tạo token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      "yourSecretKey",
      { expiresIn: "1d" }
    );

    //  Gửi đầy đủ thông tin user về frontend
    res.status(200).json({
      message: "Đăng nhập thành công",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        gender: user.gender,
        address: user.address,
        phoneNumber: user.phoneNumber,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Lỗi khi gọi loginUser", error);
    res.status(500).json({ message: "Lỗi khi đăng nhập", error });
  }
};



// export const changePassword = async (req, res) => {
//   try {
//     const { oldPassword, newPassword} = req.body;
//     const { id } = req.params;

//     // Tìm user trong DB
//     const user = await User.findById(id);
//     if (!user) return res.status(404).json({ message: "Không tìm thấy user" });

//     // Kiểm tra mật khẩu cũ
//     if (user.password !== oldPassword) {
//       return res.status(400).json({ message: "Mật khẩu cũ không đúng" });
//     }

//     //  Cập nhật và lưu mật khẩu mới
//     user.password = newPassword;
//     await user.save({ validateBeforeSave: false });

//     return res.status(200).json({ message: "Đổi mật khẩu thành công" });
//   } catch (error) {
//     console.error("Lỗi khi đổi mật khẩu:", error);
//     return res.status(500).json({ message: "Lỗi khi đổi mật khẩu", error });
//   }
// };

// PUT password
// export const changePassword = async (req, res) => {
//   try {
     
//     const {newPassword} = req.body;
//     const userId = req.params.id;

//     console.log("📩 Body nhận được:", req.body);
//     console.log("🧍‍♀️ ID nhận được:", userId);

//     // Tìm user
//     // const users = await User.findById(userId);
//     const user = await User.findById(userId).select("+password");
//     console.log("🔑 Password trong DB:", user.password);
//     if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
//     // if (user.password !== oldPassword)
//     //   return res.status(404).json({ message: "Mật khẩu cũ không khớp" });
//     // if (user.password !== oldPassword) {
//     //   return res.status(400).json({ message: "Mật khẩu cũ không khớp" });
//     // }
//     // ✅ Cập nhật mật khẩu mới (text)
//     user.password = newPassword;
//     await user.save();

//     res.status(200).json({ message: "Đổi mật khẩu thành công!" });
//   } catch (error) {
//     console.error("Lỗi khi gọi changePassword", error);
//     res.status(400).json({ message: "Lỗi khi cập nhật password", error });
//   }
// };
// PUT /api/users/:id/change - Đổi mật khẩu
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body; // nhận cả oldPassword
    const userId = req.params.id;

    const user = await User.findById(userId).select("+password");
    if (!user) return res.status(404).json({ message: "User not found" });

    // Kiểm tra mật khẩu cũ
    if (user.password !== oldPassword) {
      return res.status(400).json({ message: "Old password is not correct" });
    }

    // Cập nhật mật khẩu mới
    user.password = newPassword;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully!" });
  } catch (error) {
    console.error("Error changing password:", error);
    return res.status(500).json({ message: "Error changing password", error });
  }
};



// export const changePassword = async (req, res) => {
//   try {
    
//     const { oldPassword, newPassword } = req.body;
//     console.log("📦 req.body nhận được:", req.body);
//     console.log("🆔 req.params.id:", req.params.id);

//     // 🔍 Tìm user theo id
//     const user = await User.findById(req.params.id);

//     if (!user) {
//       return res.status(404).json({ message: "Không tìm thấy user" });
//     }

//     // Nếu mật khẩu cũ không khớp
//     if (user.password !== oldPassword) {
//       return res.status(400).json({ message: "Mật khẩu cũ không chính xác" });
//     }

//     // ✅ Cập nhật mật khẩu mới (text)
//     user.password = newPassword;
//     await user.save();

//     res.status(200).json({ message: "Đổi mật khẩu thành công!" });
//   } catch (error) {
//     console.error("Lỗi khi đổi mật khẩu:", error);
//     res.status(500).json({ message: "Lỗi khi đổi mật khẩu", error });
//   }
// };


// [PUT] /api/users/:id - Cập nhật thông tin user
// export const updateUser = async (req, res) => {
//   try {
//     const { name, email, password, phoneNumber, gender, address} = req.body;
//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//        {name, email, password, phoneNumber, gender, address},
//       {new: true,}
//     );
//     if (!updatedUser)
//       return res.status(404).json({ message: "Không tìm thấy user" });
//     res.status(200).json(updatedUser);
//   } catch (error) {
//     console.error("Lỗi khi gọi updatedUser", error);
//     res.status(400).json({ message: "Lỗi khi cập nhật user", error });
//   }
// };

export const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }

    // Cập nhật từng trường có giá trị
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
    user.gender = req.body.gender || user.gender;
    user.address = req.body.address || user.address;

    // ⚠️ Không cập nhật password trực tiếp ở đây
    // (tránh hash trùng), có route riêng cho đổi mật khẩu

    const updatedUser = await user.save();
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Lỗi khi cập nhật user:", error);
    res.status(400).json({ message: "Lỗi khi cập nhật user", error });
  }
};



// [DELETE] /api/books/:id - Xóa sách
export const deletedUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ message: "Không tìm thấy user" });
    res.status(200).json({ message: "Đã xóa sách thành công" });
  } catch (error) {
    console.error("Lỗi khi gọi deleteBook", error);
    res.status(400).json({ message: "Lỗi khi xóa sách", error });
  }
};

export default {
  registerUser,
  loginUser,
  getAllUser,
  getUserById,
  updateUser,
  deletedUser,
  changePassword,
};