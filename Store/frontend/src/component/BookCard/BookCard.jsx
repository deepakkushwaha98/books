import React from 'react'
import {Link} from "react-router-dom"
import axios from 'axios'
const BookCard = ({data , favourite}) => {
    const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id,
  };

  const handleRemoveBook = async ()=> {
    const response = await axios.put("http://localhost:8000/api/v1/remove-book-to-favourite" , 
      {}
       , {headers})
    alert(response.data.message)
  } 
  
  return (
     <div className='bg-zinc-800 h-[50vh] rounded flex flex-col'>
       <Link to={`/view-book-details/${data._id}`}>
         <div className='bg-zinc-800 rounded p-4 flex flex-col '>
           <div className='bg-zinc-900 rounded'>
            <img src={data.url} alt="/"className='h-[25vh]' />
            </div>
            <h2 className='mt-4 text-xl text-zinc-200 font-semibold'>{data.title}</h2>
            <p className='mt-2 text-zinc-400 font-semibold'>{data.author} </p>
            <p className='mt-2 text-zinc-200 font-semibold'>₹ {data.price}</p>

            
         </div>
       
       </Link>

       {favourite && (
        <button
          className='mt-4 bg-yellow-50 px-4 py-2 rounded border border-yellow-500 text-yellow-500 text-sm sm:text-base hover:bg-yellow-100 transition'
          onClick={handleRemoveBook}
        >
          Remove from Favourite
        </button>
      )}
     </div>
  )
}

export default BookCard
