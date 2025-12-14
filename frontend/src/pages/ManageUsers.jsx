// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import css
import './ManageUsers.css'

const ManageUsers = () => {
  // dùng useparams lấy tham số động trên URL, ở đây lấy id
  const { id } = useParams();
  // state user và hàm cập nhật state setUser, state lưu dữ liệu user
  const [user, setUser] = useState(null);
  // state loans và hàm cập nhật state setLoans, state lưu dữ liệu loans
  const [loans, setLoans] = useState([]); 
  // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);

  // chạy userEffect mỗi khi id thay đổi
  useEffect(() => {
    const fetchUserAndLoans = async () => {
      try {
        // đến API backend http://localhost:3000/api/users/${id} lấy dữ liệu user và trả về lưu trong res
        const res = await fetch(`http://localhost:3000/api/users/${id}`);
        // chuyển data trong res thành object js
        const userData = await res.json();
        // hàm cập nhật state setUser thành data trong userData
        setUser(userData);
        
        // đến API backend http://localhost:3000/api/loans lấy các loans
        const loansRes = await fetch(`http://localhost:3000/api/loans`);
        // chuyển data trả về trong loansRes thành object js
        const loansData = await loansRes.json();
        // hàm cập nhật state setLoans thành dữ liệu của loansData
        setLoans(loansData); 

        // nếu có lỗi thì bắt và hiển thị lỗi ra console
      } catch (err) {
        console.error("Error fetching data:", err);
        // cuối cùng dù cho là try hay catch cũng phải dùng hàm cập nhật setLoading thành false
      } finally {
        setLoading(false);
      }
    };
    // gọi hàm chạy 
    fetchUserAndLoans();
  }, [id]);

  // nếu state loading true thì hiện text báo cho client biết phải chờ server xử lí và phản hồi
  if (loading) return <p>Processing...</p>;
  // nếu state user ko tồn tại thì báo text và dừng lại
  if (!user) return <p >User not found</p>;

  // lưu id trả về của user vào biến curentUserId 
  const currentUserId = user.id || user._id;

    // khai báo 1 mảng tên là borrowedBooks chứa các loans thỏa mãn điều kiện
    // 
    // những loan đang ở trạng thái borrowed
    const borrowedBooks = loans.filter(
      // kiểm tra xem loan.user có tồn tại ko, nếu có thì lấy ._id nếu là dạng object, nếu ko thì loan.user dạng string
      // ép cả 2 giá trị so sánh về String, chỉ lấy loan có id user hiện tại
    loan => String(loan.user?._id || loan.user) === String(currentUserId)
        && loan.status === 'borrowed'
  );

  // khai báo 1 mảng tên là returnedBooks chứa các loans thỏa mãn điều kiện
  // những loan đang ở trạng thái returned
    const returnedBooks = loans.filter(
      // kiểm tra xem loan.user có tồn tại ko, nếu có thì lấy ._id nếu là dạng object, nếu ko thì loan.user dạng string
      // ép cả 2 giá trị so sánh về String, chỉ lấy loan có id user hiện tại
      loan => String(loan.user?._id || loan.user) === String(currentUserId)
          && loan.status === 'returned'
      );
  return (
    <div className="user-profile-container">
      <div className="user-profile-card">

        {/*thông tin các nhân tương ứng */}
        <h2>{user.name}</h2>
        <p><strong>ID:</strong> {currentUserId}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>phoneNumber:</strong> {user.phoneNumber}</p>
        {/* hiển thị ngày user đăng kí account lần đầu tiên */}
        {user.createdAt && (
          <p>
            <strong>Registered Date:</strong>{" "}
            {/* hiển thị theo tiếng việt */}
            {new Date(user.createdAt).toLocaleDateString("vi-VN")}
          </p>
        )}

        {/* dòng gạch ngang */}
        <hr/>

        {/* danh sách mượn */}
        <h3>BORROWED BOOKS ({borrowedBooks.length})</h3>
        {/* kiểm tra lenghth có lớn hơn 0 hay ko, có thì thực hiện code ko thì báo text */}
        {borrowedBooks.length > 0 ? (
          // thể hiện theo list
          <ul>
          {/* dùng map lọc qua từng item loans theo id trong mảng borrowedBooks*/}
            {borrowedBooks.map((loan) => (
              <li key={loan._id || loan.id} style={{ marginBottom: '10px' }}>
                {/* đến loan tìm book nếu có thì hiện title ko thì hiện text thay thế */}
                <strong>{loan.book?.title || 'Unknown Book Title'}</strong> 
                {/* lấy ngày mượn chuyển thành dạng VN*/}
                (Borrow: {new Date(loan.loanDate).toLocaleDateString("vi-VN")})
              </li>
            ))}
          </ul>
        ) : (
          <p>There are no currently borrowed books.</p>
        )}

        <hr/>

         {/* danh sách trả */}
        <h3>Returned Books ({returnedBooks.length})</h3>
        {/* kiểm tra lenghth có lớn hơn 0 hay ko, có thì thực hiện code ko thì báo text */}
        {returnedBooks.length > 0 ? (
          
          <ul>
           {/* dùng map lọc qua từng item loans theo id trong mảng returnedBooks*/}
            {returnedBooks.map((loan) => (
              <li key={loan._id || loan.id} style={{ marginBottom: '10px' }}>
                 {/* đến loan tìm book nếu có thì hiện title ko thì hiện text thay thế */}
                <strong>{loan.book?.title || 'Unknown Book Title'}</strong>
                {/* lấy ngày trả chuyển thành dạng phù hợp vùng/ ngôn ngữ */}
                (Return: {new Date(loan.returnDate).toLocaleDateString("vi-VN")})
              </li>
            ))}
          </ul>
        ) : (
          <p>There are no currently returned books.</p>
        )}

      </div>
    </div>
  );
};

// export mặc định hàm ManageUsers
export default ManageUsers;