import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    price: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch existing book details
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/v1/get-book/${id}`);
        console.log("Fetched Book Data:", res.data);
        if (res.data?.status === "Success") {
          setBook(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching book data:", error);
      }
    };
    fetchBook();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  // Handle submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting update for book:", book);
    try {
      setLoading(true);
      const res = await axios.put(
        `http://localhost:8000/api/v1/update-book/${id}`,
        book,
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            id: localStorage.getItem("id"),
          },
        }
      );

      console.log("Update response:", res.data);
      if (res.data?.status === "Success") {
        alert("Book updated successfully!");
        navigate("/profile/manage-books");
      }
      else {
      console.warn("Unexpected response:", res.data);
      alert("Unexpected server response.");
    }
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update the book!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 min-h-screen text-white flex flex-col items-center pt-16">
      <h1 className="text-3xl font-semibold mb-6">Update Book</h1>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-zinc-800 p-6 rounded-lg shadow-md space-y-4"
      >
        <input
          type="text"
          name="title"
          value={book.title}
          onChange={handleChange}
          placeholder="Book Title"
          className="w-full p-2 rounded text-black"
          required
        />
        <input
          type="text"
          name="author"
          value={book.author}
          onChange={handleChange}
          placeholder="Author Name"
          className="w-full p-2 rounded text-black"
          required
        />
        <input
          type="number"
          name="price"
          value={book.price}
          onChange={handleChange}
          placeholder="Book Price"
          className="w-full p-2 rounded text-black"
          required
        />
        <input
          type="text"
          name="image"
          value={book.image}
          onChange={handleChange}
          placeholder="Book Image URL"
          className="w-full p-2 rounded text-black"
          required
        />
        <textarea
          name="description"
          value={book.description}
          onChange={handleChange}
          placeholder="Book Description"
          className="w-full p-2 rounded text-black"
          rows="4"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-2 rounded"
        >
          {loading ? "Updating..." : "Update Book"}
        </button>
      </form>
    </div>
  );
};

export default UpdateBook;
