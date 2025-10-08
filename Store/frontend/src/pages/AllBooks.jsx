import React from 'react'
import Loader from '../component/Loader/Loader'
import BookCard from '../component/BookCard/BookCard'
import  { useEffect, useState } from 'react'
import axios from "axios";

const AllBooks = () => {

   const [Data , setData] = useState();
    useEffect(() => {
  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:8000/api/v1/get-all-book");

    setData(response.data.data); // Should show books in console
    
  };
  fetchBooks();
}, []);

    
  return (
    <div className='bg-zinc-900 px-0 md:px-12  h-auto py-8 '>
       <h4 className='text-3xl text-yellow-100'>All Books</h4>
     {!Data && <div className='flex , items-center justify-center my-8'><Loader/></div> }
     <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4 '>
      
     
      {Data && Data.map((items , i) => {
        return <div key={i}> <BookCard data = {items} />  </div>
      } )}
     </div>
    </div>
  )
}

export default AllBooks
