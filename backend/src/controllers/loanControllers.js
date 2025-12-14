// import các Model để sử dụng
import Loan from "../models/loanModels.js";
import Book from "../models/bookModels.js";
import User from "../models/userModels.js";

// khai báo và xuất hàm borrowBook nhận req và trả res dùng xử lí việc mượn sách
export const borrowBook = async (req, res) => {
  try {
    // lấy trường dữ liệu trong req 
     const { email, bookId } = req.body;
     

    // kiểm tra đầu vào có hợp lệ ko, nếu ko thì báo lỗi
    if (!email || !bookId ) {
      return res.status(400).json({ message: "Missing book borrowing information" });
    }

    // dùng findOne tìm email trong collection users và lưu vào user
    const user = await User.findOne({email});
    // kiểm tra user tồn tại ko, nếu ko thì báo lỗi
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    //Book.findOneAndUpdate đến collection books tìm 1 quyển sách theo điều kiện và update và trả về 1 document mong muốn
    const book = await Book.findOneAndUpdate(
      //điều kiện tìm: tìm sách có id mà user muốn và số lượng còn lại trên 0
        { 
          //tìm sách theo _id 
          _id: bookId, 
          //$gt 0 => greater than 0, chỉ tìm sách có availableCopies lớn hơn 0
          availableCopies: { $gt: 0 } 
        },
        //update
        //$inc => increase: tăng giá trị của availableCopies lên -1 nghĩa là giảm đi 1
        { $inc: { availableCopies: -1 } }, 
        //trả về document sau khi update
        { new: true }                      
      );

      // kiểm tra sách có tồn tại ko(nếu mà kiểm tra bên trên trả về null thì ko tồn tại), nếu ko thì báo lỗi 
      if (!book) {
        return res.status(400).json({ 
          message: "The book is out of stock!" 
        });
      }
    

    //  kiểm tra user đã mượn quyển này mà chưa trả chưa
    // dùng findOne tìm các điều kiện user có id này có mượn sách có id đó ko và trạng thái là borrowed đúng ko
    // sau đó trả kết quả về existingLoan
    const existingLoan = await Loan.findOne({
      user: user._id,
      book: bookId,
      status: "borrowed", 
    });

    // nếu existingLoan hợp lệ, nghĩa là user này đang mượn book này rồi, báo lỗi
    if (existingLoan) {
      return res.status(400).json({
        message: "User borrowed this book and not return!",
      });
    }

    // nếu chưa có mượn book này thì tạo ra một object Loan mới trong bộ nhớ
    const newLoan = new Loan({
      user: user._id,
      book: bookId,
      status: "borrowed", 
    });

    // lưu document loan mới vào MongoDB
    await newLoan.save();

    // nếu mọi thứ ok thì báo mã, thông báo, gửi loan đã lưu về client
    res.status(201).json({
      message: "Borrow successfully!",
      loan: newLoan,
    });

    // nếu có lỗi nào thì bắt lỗi và thông báo lỗi
  } catch (error) {
    console.error("Fail to borrow:", error);
    res.status(500).json({ message: "Fail to borrow" });
  }
};



//  khai báo và xuất hàm returnBook nhận req và trả res, xử lí việc trả sách
export const returnBook = async (req, res) => {
  try {
    // tìm id của loan rồi sau đó lấy luôn giá trị đầy đủ của book rồi trả về trong biến loan
    const loan = await Loan.findById(req.params.id).populate("book");

    // nếu loan ko hợp lệ thì trả bề mã 404 và thông báo lỗi 
    if (!loan) {
      return res.status(404).json({ message: "Loan request not found" });
    }

    // kiểm tra trường status trong loan, nếu là returned thì báo là đã trả và dừng
    if (loan.status === "returned") {
      return res.status(400).json({ message: "This book has already been returned" });
    }

    // cập nhật trạng thái
    loan.status = "returned";
    // cập nhật ngày trả
    loan.returnDate = new Date();
    // lưu lại
    await loan.save();

    // 
    const book = await Book.findById(loan.book._id);
    // nếu book tồn tại thì tăng lại số lượng sách và lưu
    if (book) {
      book.availableCopies += 1;
      await book.save();
    }

    // gửi dữ liệu về cho frontend
    res.status(200).json({
      message: "Return successfully!",
      loan,
    });
    // bắt lỗi: thông báo lỗi
  } catch (error) {
    console.error(" Fail to return:", error);
    res.status(500).json({ message: "Fail to error"});
  }
};

//xem toàn bộ danh sách mượn, ko nhận req và trả res
export const getAllLoans = async (_req, res) => {
  try {
    // Loan.find() sẽ lấy tất cả document trong collection loans
    // populate("user", "name email"): dùng populate lấy đầy đủ dữ liệu của 2 trường name và email trong collection users
    // populate("book", "title author"): dùng populate lấy đầy đủ thông tin của 2 trường title và author trong collection books
    const loans = await Loan.find().populate("user", "name email").populate("book", "title author");
    //trả res về frontend kèm mã 200 và dữ liệu loans dạng json
    res.status(200).json(loans);
    //nếu có lỗi thì bắt lỗi và thông báo lỗi
  } catch (error) {
    res.status(500).json({ message: "Erro when get all loan list"});
  }
};


// Xem danh sách mượn sách của 1 user
export const getLoansByUser = async (req, res) => {
  try {
    // lấy id user
    const { userId } = req.params;

    // tìm tất cả loan của user có id đó
    // populate("user", "name email"): dùng populate lấy đầy đủ dữ liệu của 2 trường name và email trong collection users
    // populate("book", "title author"): dùng populate lấy đầy đủ thông tin của 2 trường title và author trong collection books
    const loans = await Loan.find({ user: userId })
      .populate("book", "title author")
      .populate("user", "name email");

    //nếu loans ko tồn tại hoặc độ dài của loans bằng 0 thì trả về mã 404 và thông báo lỗi
    if (!loans || loans.length === 0) {
      return res.status(404).json({ message: "This user do not borrow any books" });
    }
    //trả res về frontend kèm mã 200 và dữ liệu loans dạng json
    res.status(200).json(loans);
    //nếu có lỗi thì bắt lỗi và thông báo lỗi
  } catch (error) {
    console.error("Err geting loan list by user:", error);
    res.status(500).json({ message: "Err geting loan list by user"});
  }
};