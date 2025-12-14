// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
// import hook useRef tạo biến lưu giá trị mà thay đổi nhưng không render lại component
import { useEffect, useState, useRef } from "react";
// import Hook Link và useNaviage dùng để điều hướng
import { Link, useNavigate } from "react-router-dom";
// import ảnh logo uit
import LogoImage from "../assets/logo-uit.webp";
// import css
import "./Header.css";
// import icon User từ thư viện lucide
import { User } from "lucide-react";

// khai báo hàm Header nhận props onLoginClick, khi gọi onLoginClick thì setShowLoginForm bên HomePage sẽ nhận true và mở form
const Header = ({ onLoginClick }) => {
  // đến localStorage lấy giá trị theo key role và lưu vào state role
  const [role, setRole] = useState(localStorage.getItem("role"));
  // điều hướng 
  const navigate = useNavigate();
  // state user và hàm cập nhật state setUser chứa data user
  // đến localStorage lấy dữ theo theo key user lưu vào stored
  // nếu stored tồn tại thì chuyển từ json sang object js nếu ko thì null
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  // state menuOpen và hàm cập nhật state setMenuOpen dùng để điều khiển dropdown
  const [menuOpen, setMenuOpen] = useState(false);
  // khai báo biến menuRef lưu current, kiểm tra xem user có click ra ngoài menu không
  const menuRef = useRef(null);

  // lắng nghe sự kiện userChanged 
  useEffect(() => {
    const handleUserChange = () => {
      // dùng JWT để lấy data user trong browser và lưu vào stored
      // // kiểm tra xem stored có tồn tại ko, nếu có thì chuyển data thành dạng object JS, nếu ko thì trả về null 
      // cập nhật lại user khi có thay đổi
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    };
    // lắng nghe, nếu có userChanged xảy ra phải chạy lại hàm handleUserChange để mà cập nhật lại user
    window.addEventListener("userChanged", handleUserChange);
   // khi mà unmount (log out) thì hủy việc lắng nghe, tránh việc rò rỉ bộ nhớ và duplicate listeners gây bug
    return () => window.removeEventListener("userChanged", handleUserChange);
  }, []);

  // xử lí đóng menu khi click ra ngoài
  useEffect(() => {
    // khai báo hàm handleClickOutside xử lí việc đóng menu dropdown khi click ra ngoài
    const handleClickOutside = (e) => {
      // kiểm tra xem menu tồn tại ko và users click ra ngoài menu thì đóng menu
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    // lắng nghe sự kiện click, mỗi khi click trong trong thì gọi hàm handleClickOutside xử lí
    document.addEventListener("click", handleClickOutside);
    // sau khi unmount thì hủy việc lắng nghe, tránh việc rò rỉ bộ nhớ và duplicate listeners gây bug
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // khai báo hàm handleLogout xử lý logout
  const handleLogout = () => {
    // xóa JWT user => log out => user =null
    localStorage.removeItem("user");
    // xóa token
    localStorage.removeItem("token");
    // báo cho toàn bộ ứng dụng rằng user đã thay đổi
    window.dispatchEvent(new Event("userChanged"));
    // cập nhật state setMenuOpen thành false
    setMenuOpen(false);
     // quay về trang chủ
    navigate("/");
  };

  // state filtertype xử lí thanh search, state filterType mặc định ban đầu là booj
    const [filterType, setFilterType] = useState("book");
  // state keyword xử lí việc lưu từ khóa users nhập vào ô tìm kiếm
    const [keyword, setKeyword] = useState("");

  return (
    <header className="main-header">
      <div className="top-content-header">
        {/* Logo */}
        <Link to="/" className="logo-header">
          <img src={LogoImage} alt="Logo library of UIT" className="logo-image" />
        </Link>

        {/* menu chính */}
        <nav className="main-top-header">
        {/* click Home thì link về path chính / */}
          <Link to="/" className="nav-item">
            Home
          </Link>
          {/* click Book thì link tới path /books xem sách*/}
          <Link to="/books" className="nav-item">
            Books
          </Link>
          {/* chỉ với role là yser thì UI mới hiện Borrow và Return */}
          {/* click borrow thì link tới path /borrow  */}
          {role ==="user" && <Link to="/borrow" className="nav-item">
            Borrow
          </Link>}
          {/* click Return thì link tới path /return */}
          { role ==="user" && <Link to="/return" className="nav-item">
            Return
          </Link>}
          {/* với rolw là librarian thì UI render Borrow/Return list và AddBook */}
          {/* click Borrow/Return list thì link tới path /manageLoan coi loan list */}
          { role ==="librarian" && <Link to="/manageLoan" className="nav-item">
            Borrow/Return list
          </Link>}
          {/* click AddBook link tới /add-book xử lí việc thêm sách */}
          { role ==="librarian" && <Link to="/add-book" className="nav-item">
            AddBook
          </Link>}
        </nav>

        {/* góc phải: Login hoặc User Dropdown */}
        <div className="login-container-bt" ref={menuRef}>
        {/* kiểm tra xem đã có user chưa, nghĩa là login chưa */}
          {user ? (
            <div className="user-menu">
            {/* nếu login rồi, thì khi click vào icon + name/email thì hàm cập nhật nhật statw setMenuOpen sẽ nhận giá trị phủ định của menuOpen */}
            {/* nếu mà menuOpen đang false nghĩa là dropdown đang đóng, khi click thì mở dropdown và ngược lại */}
              <button
                className="user-btn"
                onClick={() => setMenuOpen(!menuOpen)}
              >
              {/* hiện icon User có kích thước 40 */}
                <User className="user-icon" size={40} />
              {/* nếu như data user có name thì hiện name, ko có name thì hiện email */}
                <span className="user-name">{user.name || user.email}</span>
              </button>
              {/* nếu dropdown đang mở, thì sẽ hiển thị Profile và Logout */}
              {menuOpen && (
                <div className="dropdown-menu">
                {/* khi mà click vào Profile thì navigate tới path /profilw và đóng dropdown */}
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                   {/* còn nếu nhấn Logout thì gọi hàm handleLogout để xử lí logout */}
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            // trường hợp user chưa tồn tại, nghĩa là chưa có login  
            //lúc này bên trên thanh header sẽ hiển thị nút login, khi click vào thì gọi onLoginClik để đăng nhập
            <button
              className="login-bt"
              onClick={() => {
                if (onLoginClick) onLoginClick();
              }}
            >
              Login
            </button>
            
          )}
        </div>
      </div>

      {/* thanh tìm kiếm */}
      <div className="header-search">
      {/* chỗ input nội dung tìm kiếm, dạng text lấy giá trị của state keyword */}
        <input
          type="text"
          placeholder="Search..."
          value={keyword}
          // nếu thay đổi thì cập nhật giá trị theo hàm cập nhật state setKeyword
          onChange={(e) => setKeyword(e.target.value)}
          // dùng onKeyDown bắt sự kiện nhấn phím Enter
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              // điều hướng sang path /filter nếu role là librarian thì tim theo giá trị state filterTypenhưng nếu ko thì chỉ được tìm book và keyword thì phải đc encode
              navigate(
                `/filter?type=${role === "librarian" ? filterType : "book"}&keyword=${encodeURIComponent(keyword)}`
              );
            }
          }}
        />

        {/* check xem role có là librarian ko, nếu có thì tạo 1 lựa chọn với 2 option là book và user */}
        {role === "librarian" && (
          //với mỗi thay đổi thì sẽ cập nhật state theo giá trị của option
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="book">Books</option>
            <option value="user">Users</option>
          </select>
        )}
      </div>


    </header>
  );
};

// export mặc định hàm Header
export default Header;
