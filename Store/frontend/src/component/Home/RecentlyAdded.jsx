import React, { useEffect, useState } from 'react';
import axios from "axios";
import BookCard from "../BookCard/BookCard.jsx";
import Loader from '../Loader/Loader.jsx';

const RecentlyAdded = () => {
  const [Data, setData] = useState();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/v1/get-recent-book");
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className='mt-0 px-8'>
      <h4 className='text-3xl text-yellow-100'>Recently added Books</h4>
      {!Data && (
        <div className='flex items-center justify-center my-8'>
          <Loader />
        </div>
      )}
      <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
        {Data && Data.map((items, i) => (
          <div key={i}>
            <BookCard data={items} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentlyAdded;
