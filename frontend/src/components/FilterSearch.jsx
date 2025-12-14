// import hook useState tạo state trong component function
// import hook useEffect xử lý side-effects
import { useEffect, useState } from "react";
// import Hook useNaviage dùng để điều hướng
//import Hook useSearchParams để lấy keyword và type từ URL -> gọi API -> hiện kết quả
import { useNavigate, useSearchParams } from "react-router-dom";
// import css 
import './FilterSearch.css'
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";

// khai báo hàm FilterSearch để xử lí việc tìm kiếm từ khóa
const FilterSearch = () => {
  // state result chứa kết quả tìm kiếm
  const [results, setResults] = useState([]);
  // state loading dùng để báo cho client biến là cần chờ server xử lí và phản hồi
  const [loading, setLoading] = useState(true);
  //lấy các query parameters trên URL, type và keyword
  const [searchParams] = useSearchParams();
  // điều hướng
  const navigate = useNavigate();

  // trả về giá trị của ?type=... trong URL còn ko thì mặc định là book
  const type = searchParams.get("type") || "book"; 
  // trả về giá trị của ?keyword=... trong URL còn ko thì mặc định là ""
  // sau đó giá trị trả về sẽ được chuyển thành chuỗi chữ thường và bỏ đi khoảng trắng
  const keyword = (searchParams.get("keyword") || "").toLowerCase().trim();

  // useEffect chạy mỗi khi keyword, type thay đổi
  useEffect(() => {
    const fetchData = async () => {
      try {
        // khai báo biến url
        let url;
        // nếu như type tìm trong url à book thì gán url là path chuyển đến trang xử lí books
        if (type === "book") {
          url = "http://localhost:3000/api/books";
          // ngược lại nếu type tìm trong url à user thì gán url là path chuyển đến trang xử lí users
        } else if (type === "user") {
          url = "http://localhost:3000/api/users";
        }

        // gửi req theo url và nhận res
        const res = await fetch(url);
        // chuyển res từ json sang object JS
        const data = await res.json();

        // đến data lọc từng phần tử
        const filtered = data.filter((item) => {
          // trường hợp 1 là type trong url là book
          if (type === "book") {
            return (
              // kiểm tra xem trường title của phần tử khi được viết thường rồi có bao gồm keyword ko 
              // hoặc là kiểm tra xem trường author của phần tử khi được viết thường rồi có bao gồm keyword ko 
              item.title?.toLowerCase().includes(keyword) ||
              item.author?.toLowerCase().includes(keyword)
            );
          }
          // trường hợp 2 là type trong url là user
          if (type === "user") {
            return (
              // kiểm tra xem trường name của phần tử khi được viết thường rồi có bao gồm keyword ko 
              // hoặc là kiểm tra xem trường email của phần tử khi được viết thường rồi có bao gồm keyword ko 
              item.name?.toLowerCase().includes(keyword) ||
              item.email?.toLowerCase().includes(keyword)
            );
          }
        });
        // cập nhật sate result chứa giá trị trả về của filtered
        setResults(filtered);
        // nếu có lỗi thì bắt lỗi và hiện thông báo
      } catch (err) {
        console.error("Err:", err);
        toast.error("Err serching keyword")
        // cuối cùng cập nhật lại setLoading là false
      } finally {
        setLoading(false);
      }
    };
    // gọi hàm fetchData chạy để xử lí
    fetchData();
  }, [keyword, type]);

  // nếu state loading là true thì hiện text
  if (loading) return <p>Processing...</p>;

  return (
    <div className="filter-page">
    {/* Toaster: component của thư viện sonner dùng để hiển thị thông báo toast */}
      {/* position="top-center": đặt toast ở giữa phía trên màn hình */}
      {/* richColors: dùng màu sắc đẹp hơn cho toast */}
      <Toaster position="top-center" richColors />
      {/* tiêu đề hiện khi search xong keyword */}
      <h2>
      {/* nếu type là book thì hiện Book search results ngược lại nghĩa là user thì hiện User search results */}
        {type === "book" ? "Book search results" : "User search results"}
        {keyword && ` for: "${keyword}"`}
      </h2>

      {/* nếu độ dài results là 0 thì có nghĩa ko có dữ liệu nào match với keyword  */}
      {results.length === 0 ? (
        //thông báo cho client
        <p>No matching results found.</p>
      ) : (
        <div className="result-grid">
        {/* tạo danh sách và duyệt qua từng item */}
          {results.map((item) =>
          //với type là book
            type === "book" ? (
              //lấy id của item book sau khi click vào thì linh tới route /books/:id để xem chi tiết sách
              <div
                key={item._id}
                className="book-card"
                onClick={() => navigate(`/books/${item._id}`)}
                //khi di chuột vào thì đổi thành bàn tay
                style={{ cursor: "pointer" }}
              >
              {/* phần ảnh hiển thị là phần lấy từ trường coverImage của item, nếu ko có thay thế bằng 1 ảnh No Image */}
                <img
                  src={item.coverImage || "https://placehold.co/200x300?text=No+Image"}
                  className="book-cover"
                />
                {/* hiện tiêu đề sách và tên tác giả */}
                <h3>{item.title}</h3>
                <p>Author: {item.author}</p>
              </div>
            ) : (
              //nếu ko phải book, nghĩa là user thì click link tới route /users/:id để xem user
              <div
                key={item._id}
                className="user-card"
                onClick={() => navigate(`/users/${item._id}`)}
                //khi di chuột vào thì đổi thành bàn tay
                style={{ cursor: "pointer" }}
              >
               {/* hiện email của user */}
                <p>{item.email}</p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

// export mặc định hàm FilterSearch 
export default FilterSearch;

