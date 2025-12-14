// import Book từ /models/bookModels.js để sử dụng
import Book from "../models/bookModels.js";

// tạo hàm tên getAllBooks và export để xử lí req yêu cầu lấy toàn bộ danh sách books
// hàm này ko cần req bởi chỉ đơn giản là lấy mọi books từ database
export const getAllBooks = async (_req, res) => {
  // dùng try...catch để bắt lỗi
  try {
    // dùng hàm find lấy dữ liệu books từ collections books rồi lưu vào biến books
    const books = await Book.find();
    // trả về mã 200 và dữ liệu của books dạng json
    res.status(200).json(books);
    // nếu có lỗi thì bắt lỗi, trả mã 500 và thông báo lỗi
  } catch (error) {
    console.error("Failed to get books", error);
    // mã trạng thái 500 báo lỗi, thông báo lỗi
    res.status(500).json({ message: "Failed to get books" });
  }
};

// tạo hàm tên getLatestBooks và xuất nó để xử lí việc lấy 3 sách được tạo gần nhất
export const getLatestBooks = async (_req, res) => {
  try {
    // đến collections books trên MongoDB, tìm tất cả books bằng find
    // sắp xếp giảm dần theo thời gian (sort({ createdAt: -1 }))
    // nhưng chỉ lấy tối đa 3 quyển books gần nhất
    const latestBooks = await Book.find().sort({ createdAt: -1 }).limit(3);
    // trả về phản hồi dạng json
    res.json(latestBooks);

    // nếu có lỗi thì bắt lỗi, trả mã 500 và thông báo lỗi
  } catch (error) {
    console.error("Failed to get the 3 lastes books", error);
    res.status(500).json({ message: "Failed to get the 3 lastes books" });
  }
};

// tạo và xuất hàm tên getBookById xử lí việc lấy sách bằng id
export const getBookById = async (req, res) => {
  // dùng try...catch để bắt lỗi
  try {
    // req.params.id: lấy id từ mà client gửi lên url trong request
    // Book.findById: đến collection books trong MongoDB rồi lấy sách có id như trong req rồi lưu data bào biến book
    const book = await Book.findById(req.params.id);
    // nếu book ko tồn tại, báo mã 404 và thông báo lỗi
    if (!book) return res.status(404).json({ message: "Book not found" });
    // nếu có thì trả mã 200 và dữ liệu book dạng json
    res.status(200).json(book);
    // nếu có lỗi, bắt lỗi và hiện thông báo lỗi
  } catch (error) {
     console.error("Failed to get a book", error);
    // mã trạng thái 500 báo lỗi, thông báo lỗi
    res.status(500).json({ message: "Failed to get a book" });
  }
};

// tạo và xuất hàm createBook xử lí việc tạo book 
export const createBook = async (req, res) => {
  // dùng try...catch để bắt lỗi
  try {
    // lấy các trường dữ liệu cần trong json body mà client đã gửi lên url trong request 
    const { title, author, category, description, totalCopies, availableCopies, location,coverImage} = req.body;
    // khai báo hàm newBook chứa 1 object book mới chứa còn dữ liệu mong muốn
    const newBook = new Book({ title, author, category, description,  totalCopies, availableCopies, location,coverImage});
    // check số lượng sách hợp lệ ko
     if (availableCopies > totalCopies) {
      return res.status(400).json({ message: "Available copies cannot exceed total copies" });
    }
    if (totalCopies < 1) {
      return res.status(400).json({ message: "Total copies must be at least 1" });
    }
    if (availableCopies < 0) {
      return res.status(400).json({ message: "Available copies cannot be negative" });
    }
    // lưu book vào MongoDB và trả về trong hàm saveBook
    const savedBook = await newBook.save();
    // respone, mã 201, data dạng json
    res.status(201).json(savedBook);
    // neeys có lỗi thì bắt lỗi, báo mã 500 và hiện thông báo lỗi
  } catch (error) {
    console.error("Err calling createBook", error);
    res.status(500).json({ message: "Err calling createBook"});
  }
};


//  khai báo và xuất hàm updateBook xử lí việc cập nhật data sách
export const updateBook = async (req, res) => {
  try {
    // lấy các trường dữ liệu cần từ req
    const { title, author, category, description, totalCopies, availableCopies, location, coverImage} = req.body;
    // Book.findByIdAndUpdate: đến collection books tìm book dựa theo id có trong req và update nó
    // update các trường dữ liệu theo mong muốn, còn lại thì giữ nguyên document cũ
    // sau đó new: true chính là trả về file đã update
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
       {title, author, category, description, totalCopies, availableCopies, location, coverImage},
      {new: true,}
    );
    // nếu ko tìm thấy updateBook thì trả về mã 404 và thông báo loix
    if (!updatedBook)
      return res.status(404).json({ message: "Book not found" });
    
    // check số lượng sách hợp lệ ko
     if (availableCopies > totalCopies) {
      return res.status(400).json({ message: "Available copies cannot exceed total copies" });
    }
    if (totalCopies < 1) {
      return res.status(400).json({ message: "Total copies must be at least 1" });
    }
    if (availableCopies < 0) {
      return res.status(400).json({ message: "Available copies cannot be negative" });
    }
    // nếu ok thì trả mã 200 và dữ liệu dạng json
    res.status(200).json(updatedBook);
    // nếu có lỗi thì bắt lỗi, trả mã 500 và thông báo lỗi
  } catch (error) {
    console.error("Err calling updatedBook", error);
    res.status(500).json({ message: "Err calling updatedBook"});
  }
};

// khai báo và xuất hàm deleteBook xử lí việc xóa sách
export const deleteBook = async (req, res) => {
  try {
    // findByIdAndDelete: hàm tìm sách theo id của req và xóa nó
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    // nếu ko có thì báo mã 404 và thông báo lỗi 
    if (!deletedBook)
      return res.status(404).json({ message: "book not found" });
    // nếu ok thì res mã 200 và thông báo thành công
    res.status(200).json({ message: "Delete a book succesfully" });
    // có lỗi thì bắt lỗi, báo mã 500 và thông báo lỗi
  } catch (error) {
    console.error("Erro calling deleteBook", error);
    res.status(500).json({ message: "Erro calling deleteBook" });
  }
};

