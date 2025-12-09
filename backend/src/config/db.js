// import thư viện mongoose
import mongoose from 'mongoose';

// khai báo hàm tên connectDB để xử lí nhiệm vụ kết nối db
//  dùm hàm bất đồng bộ để chờ db xử lí thành công mới tiếp tục
const connectDB =async () =>{
    // dùng try...catch bắt lỗi
    try {
        // chờ kết nối db
        await mongoose.connect(process.env.MONGODB);
        // thông báo khi db connect thành công
        console.log("Database connection successful!");
        // có lỗi thì bắt rồi hiện thông báo lỗi
    } catch (error) {
        console.error("Error connecting to the database", error);
        // dừng server ngay lập tức vì lỗi
        process.exit(1);
    }
}
// export mặc định hàm xử lí db bằng tên connectDB,
export default connectDB;