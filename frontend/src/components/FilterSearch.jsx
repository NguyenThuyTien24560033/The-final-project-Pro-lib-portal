import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import './FilterSearch.css'

const FilterSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const type = searchParams.get("type") || "book"; // book/user
  const keyword = (searchParams.get("keyword") || "").toLowerCase().trim();

  useEffect(() => {
    const fetchData = async () => {
      try {
        let url;

        if (type === "book") {
          url = "http://localhost:3000/api/books";
        } else if (type === "user") {
          url = "http://localhost:3000/api/users";
        }

        const res = await fetch(url);
        const data = await res.json();

        // lọc theo keyword
        const filtered = data.filter((item) => {
          if (type === "book") {
            return (
              item.title?.toLowerCase().includes(keyword) ||
              item.author?.toLowerCase().includes(keyword)
            );
          }

          if (type === "user") {
            return (
              item.name?.toLowerCase().includes(keyword) ||
              item.email?.toLowerCase().includes(keyword)
            );
          }
        });

        setResults(filtered);
      } catch (err) {
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [keyword, type]);

  if (loading) return <p>Processing...</p>;

  return (
    <div className="filter-page">
      <h2>
        {type === "book" ? "Book search results" : "User search results"}
        {keyword && ` for: "${keyword}"`}
      </h2>

      {results.length === 0 ? (
        <p>No matching results found.</p>
      ) : (
        <div className="result-grid">
          {results.map((item) =>
            type === "book" ? (
              <div
                key={item._id}
                className="book-card"
                onClick={() => navigate(`/books/${item._id}`)}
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
                {/* <h3>{item.name}</h3> */}
                <p>{item.email}</p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default FilterSearch;

