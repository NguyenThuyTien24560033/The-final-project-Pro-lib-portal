import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import './FilterSearch.css'
// import Toaster và toast từ thư viện sonner để hiển thị thông báo
import { Toaster, toast } from "sonner";

const FilterSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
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

      {results.length === 0 ? (
        <p>No matching results found.</p>
      ) : (
        <div className="result-grid">
        {/* tạo danh sách và duyệt qua từng item */}
          {results.map((item) =>
            type === "book" ? (
              <div
                key={item._id}
                className="book-card"
                onClick={() => navigate(`/books/${item._id}`)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={item.coverImage || "https://placehold.co/200x300?text=No+Image"}
                  className="book-cover"
                />
                <h3>{item.title}</h3>
                <p>Author: {item.author}</p>
              </div>
            ) : (
              <div
                key={item._id}
                className="user-card"
                onClick={() => navigate(`/users/${item._id}`)}
                style={{ cursor: "pointer" }}
              >
               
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

