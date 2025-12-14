// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import axios thay cho fetch gọi API bakend
import axios from "axios";


const ReturnList = () => {
  // state returns và hàm cập nhật state return xử lí việc lưu dữ liệu trả sách
  const [returns, setReturns] = useState([]);

  useEffect(() => {
    // đến localStorage lấy dữ liệu theo key userId và truyền vào userId
    const userId = localStorage.getItem("userId");
    // nếu userId tồn tại thì truyền userId vào hàm fetchReturn
    if (userId) fetchReturns(userId);
    // khai báo hàm updateHandler xử lí sự kiện khi mà có loanReturned xảy ra
    const updateHandler = () => fetchReturns(userId);
    // lắng nghe sự kiện trả sách bên borrow list theo tín hiệu loanReturned, sau đó gọi hàm updateHandler xử lí render UI
    window.addEventListener("loanReturned", updateHandler);
    // sau khi component unmount thì gỡ event listener
    return () => window.removeEventListener("loanReturned", updateHandler);
  }, []);

  // khai báo hàm fetchReturns để xử lí việc hiển thị trả sách
  const fetchReturns = async (userId) => {
    try {
      // gọi API lấy danh sách loans theo userId và trả về res dạng object js vì axios đã tự chuyển
      const res = await axios.get(`http://localhost:3000/api/loans/user/${userId}`);
      // từ những gì mà res trả về, lọc ra những loans đang ở trạng thái "returned"
      // (chỉ hiển thị các sách đax trả, không lấy sách đang mượn)
      const returned = res.data.filter((loan) => loan.status === "returned");
      // hàm cập nhật state setReturns thành returned
      setReturns(returned);
      //nếu có lỗi thì bắt lỗi và hiển thị thông báo ra console
    } catch (error) {
      console.error("Err get returnbook list:", error);
    }
  };

  return (
    <div className="table-list">
    {/* tiêu đề */}
      <h3 className="table-name">Returned Books</h3>
      {returns.length === 0 ? (
        <p>There are no returned books</p>
      ) : (
        <table>
          <thead>
          {/* tiêu đề với các cột tương ứng */}
            <tr>
              <th>ID</th>
              <th>Book's Title</th>
              <th>Return Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
          {/* dùng map lọc từng item loan theo id */}
            {returns.map((loan) => (
              <tr key={loan._id}>
              {/* hiển thị id dạng rút gọn của loan bằng 6 ký tự cuối, viết hoa */}
                <td>{loan._id.slice(-6).toUpperCase()}</td>
                {/* tiêu đề sách đã trả */}
                <td>{loan.book?.title || "N/A"}</td>
                {/* hiển thị thời gian theo dạng object JS theo vùng/ ngôn ngữ hiển thị */}
                <td>{new Date(loan.returnDate).toLocaleDateString()}</td>
                {/* status là returned */}
                <td className="returned">Returned</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// export mặc định hàm ReturnList
export default ReturnList;
