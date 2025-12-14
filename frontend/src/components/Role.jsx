//import thư viện
import "./Role.css";
//import 2 icon User và BookOpen từ thư viện lucide react
import { User, BookOpen } from "lucide-react";

// khai báo hàm Role nhận props onSelect xử lí việc lựa chọn role cho tài khoản
const Role = ({onSelect}) => {
  return (
    <div className='role-container'>
      <div className='role-card'>
      {/* tiêu đề chính và câu text hướng dẫn nhỏ */}
        <h2 className='role-title'>WHO ARE YOU</h2>
        <p className='role-subtitle'>Please choose your role to continue</p>
        <div className='option'>
        {/* khối lựa chọn 2 role: user hoặc librarian */}
            <div className='role-optional'>
            {/* lựa chọn user, icon user size 40 */}
                <User size={40} />
                <h3>User</h3>
                <p>Borrow and explore books</p>
                {/* khi click vào nút continue thì gọi onSelect("user") => báo cho parent biết là chọn role user*/}
                <button onClick={ () => onSelect("user")}>Continue</button>
            </div>
            <div className='role-optional'>
            {/* lựa chọn librarian, icon BookOpen size 40 */}
                <BookOpen size={40} />
                <h3>Librarian</h3>
                <p>Manage library system</p>
                {/* khi click vào nút continue thì gọi onSelect("librarian") => báo cho parent biết là chọn role librarian*/}
                <button onClick={() => onSelect("librarian")}>Continue</button>
            </div>
        </div>
      </div>
    </div>
  )
}

// export mặc định hàm Role
export default Role;
