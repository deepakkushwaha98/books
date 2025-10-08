import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const YourBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/v1/get-admin-books", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBooks(res.data.data);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const deleteBook = async (bookid) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete("http://localhost:8000/api/v1/delete-book", {
        headers: {
          Authorization: `Bearer ${token}`,
          bookid,
        },
      });
      setBooks(prev => prev.filter(book => book._id !== bookid));
      alert(response.data.message);
    } catch (error) {}
  };

  if (loading) return <p>Loading your books...</p>;
  if (books.length === 0) return <p className="flex justify-center items-center text-2xl font-semibold ">No books found!</p>;

  return (
    <div>
      <h2>Your Posted Books</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {books.map((book) => (
          <div key={book._id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
            <img
              src={book.url}
              alt={book.title}
              style={{ width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px" }}
            />
            <h4>{book.title}</h4>
            <p>{book.author}</p>
            <p>Price: ₹{book.price}</p>
            <button onClick={() => deleteBook(book._id)} style={{ color: "red", marginTop: "10px" }} >Remove from stocks </button>
            <button
              onClick={() => navigate(`/profile/update-book/${book._id}`)}
              style={{ color: "white", background: "#2563eb", marginTop: "10px", borderRadius: "4px", padding: "6px 10px", border: "none", fontWeight: "bold" }}
            >
              Update Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YourBooks;









/*
import React, { useEffect, useState } from "react";
import axios from "axios";

const YourBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:8000/api/v1/get-admin-books", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBooks(res.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching admin books:", error);
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

   const deleteBook = async (bookid) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete("http://localhost:8000/api/v1/delete-book", {
        headers: {
          Authorization: `Bearer ${token}`,
          bookid,
        },
      });
      setBooks((prevBooks) => prevBooks.filter((book) => book._id !== bookid));
      alert(response.data.message);
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  if (loading) return <p>Loading your books...</p>;
  if (books.length === 0) return <p className="flex justify-center items-center text-2xl font-semibold ">No books found!</p>;

return (
  <div>
    <h2>Your Posted Books</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {books.map((book) => (
        <div key={book._id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
          
          <img
            src={book.url}
            alt={book.title}
            style={{ width: "100%", height: "150px", objectFit: "cover", marginBottom: "10px" }}
          />
          <h4>{book.title}</h4>
          <p>{book.author}</p>
          <p>Price: ₹{book.price}</p>
          <button onClick={() => deleteBook(book._id)} style={{ color: "red", marginTop: "10px" }} >Remove from stocks </button>
          <button
  onClick={() => navigate(`/profile/update-book/${book._id}`)}
  className="...">Update Book</button>

        </div>
      ))}
    </div>
  </div>
);

};

export default YourBooks;
*/