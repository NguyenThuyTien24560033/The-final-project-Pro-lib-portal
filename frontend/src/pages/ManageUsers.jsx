import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ManageUsers = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/users/${id}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Đang tải...</p>;
  if (!user) return <p style={{ textAlign: "center" }}>Không tìm thấy người dùng.</p>;

  return (
    <div className="user-profile-container">
      <div className="user-profile-card">

        <h2>{user.name}</h2>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>phoneNumber:</strong> {user.phoneNumber}</p>

        {user.createdAt && (
          <p>
            <strong>Ngày tạo:</strong>{" "}
            {new Date(user.createdAt).toLocaleDateString("vi-VN")}
          </p>
        )}

        {user.borrowedBooks && (
          <p><strong>Số sách đã mượn:</strong> {user.borrowedBooks.length}</p>
        )}
        {user.returnBooks && (
          <p><strong>Số sách đã trả:</strong> {user.returnBooks.length}</p>
        )}

      </div>
    </div>
  );
};

export default ManageUsers;
