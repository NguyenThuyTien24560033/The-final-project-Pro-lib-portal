// import css
import './BookCard.css';

// khai báo hàm BookCard nhận 3 pros title, coverImage, author xử lí việc hiển thị bìa sách
const BookCard = ({ title, coverImage, author}) => {
  return (
    <div className="book-card">
      <div className="card-image-container">
        {/* hiển thị ảnh nếu ko có thì hiện text title thay thế */}
        <img src={coverImage} alt={`Cover of ${title}`} className="book-cover" />
      </div>
        {/* phần thông tin bên dưới dảnh hiện title và author */}
      <div className="card-info">
        <p className="book-title">{title}</p>
        <p className="book-author">{author}</p>
      </div>
    </div>
  );
}

// export mặc định hàm BookCard
export default BookCard;