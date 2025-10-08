import axios from "axios";
import React, { useEffect, useState } from "react";
import BookCard from "../BookCard/BookCard";

const Favourites = () => {
  const [favouriteBooks, setFavouriteBooks] = useState([]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // Fetch favourite books
  const fetchFavourites = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8000/api/v1/get-favourite-books",
        { headers }
      );
      setFavouriteBooks(res.data.data);
    } catch (err) {
      console.error("Error fetching favourites:", err);
    }
  };

  // Toggle favourite status
  // Toggle favourite status
const toggleFavourite = async (bookId) => {
  try {
    const isFav = favouriteBooks.some((book) => book._id === bookId);

    if (isFav) {
      // Remove
      await axios.put(
        "http://localhost:8000/api/v1/remove-book-from-favourite",
        null,
        { headers: { ...headers, bookid: bookId } }
      );
      setFavouriteBooks((prev) =>
        prev.filter((book) => book._id !== bookId)
      );
    } else {
      // Add
      await axios.put(
        "http://localhost:8000/api/v1/add-book-to-favourite",
        null,
        { headers: { ...headers, bookid: bookId } }
      );
      await fetchFavourites();
    }
  } catch (err) {
    console.error("Error toggling favourite:", err);
  }
};


  useEffect(() => {
    fetchFavourites();
  }, [favouriteBooks]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-zinc-900 min-h-screen">
      {favouriteBooks.length > 0 ? (
        favouriteBooks.map((book) => (
          <BookCard
            key={book._id}
            data={book}
            favourite={true}
            
          />
        ))
      ) : (
        <p className="text-white text-3xl font-bold text-center col-span-full">
          No Favourite Books Found
        </p>
      )}
    </div>
  );
};

export default Favourites;
