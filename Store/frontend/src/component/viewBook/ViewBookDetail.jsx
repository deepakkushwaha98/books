import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loader from '../Loader/Loader.jsx';
import axios from "axios";
import { GrLanguage } from "react-icons/gr";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";

const ViewBookDetail = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  console.log("isLoggedIn:", isLoggedIn); // should log true
  console.log("role:", role); // should log "user"

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/v1/get-book-by-id/${id}`);
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching book:", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) return <Loader />;

  if (!data) {
    return (
      <div className='h-screen bg-zinc-900 flex items-center justify-center text-white text-xl'>
        No Book Found
      </div>
    );
  }
  const headers= {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };
  const handleFavourite = async () => {
  try {
    const response = await axios.put(
      "http://localhost:8000/api/v1/add-book-to-favourite", // ✅ yaha correct spelling
      {},
      {
        headers: {
          id: localStorage.getItem("id"),
          authorization: `Bearer ${localStorage.getItem("token")}`,
          bookid: id,
        },
      }
    );
    alert(response.data.message);
  } catch (error) {
    console.error(error);
  }
};








  const handleCart = async ()=> {
    const response = await axios.put("http://localhost:8000/api/v1/add-to-cart" , {} , {headers})
    alert(response.data.message)
  }



  const deleteBook = async () => {
   const response =  await axios.delete("http://localhost:8000/api/v1/delete-book" , {headers}

   );
   alert(response.data.message);
   navigate("all-books")
  }
  

  return (
    <div className='px-4 lg:px-12 py-8 bg-zinc-900 flex flex-col lg:flex-row gap-8 min-h-screen'>
      {/* Left Section */}
      <div className='w-full lg:w-1/2'>
        <div className='bg-zinc-800 flex flex-col lg:flex-row items-center justify-between p-6 rounded'>
          <img
            src={data.url}
            alt={data.title || "book"}
            className='h-[50vh] lg:h-[70vh] rounded object-contain'
          />

          {/* Buttons */}
          {isLoggedIn && role.toLowerCase() === "user" && (
            <div className='flex flex-col md:flex-row lg:flex-col items-center justify-center gap-4 mt-6 lg:mt-0 lg:ml-6'>
              <button
                className='bg-white rounded lg:rounded-full text-2xl p-3 hover:scale-105 text-red-500 transition flex items-center' onClick={handleFavourite}
              >
                <FaHeart />
                <span className='ml-2 block lg:hidden text-sm font-semibold '>Favourite</span>
              </button>
              <button
                className='bg-blue-600 rounded mt-8 md:mt-0 lg:mt-8 lg:rounded-full text-2xl p-3 text-white hover:scale-105 transition flex items-center' onClick={handleCart}
              >
                <FaShoppingCart />
                <span className='ml-2 block lg:hidden text-sm font-semibold'>Add to Cart</span>
              </button>
            </div>
          )}


          {isLoggedIn && role.toLowerCase() === "admin" && (
            <div className='flex flex-col md:flex-row lg:flex-col items-center justify-center gap-4 mt-6 lg:mt-0 lg:ml-6'>
              <Link 
                 to={`/updateBook/${id}`}
                className='bg-white rounded-full text-2xl p-3 text-red-600 hover:scale-105 transition flex items-center'
              >
                <FaEdit />
                <span className='ml-2 block lg:hidden text-sm font-semibold text-black'>Edit</span>
              </Link>
              <button
                 className='bg-white mt-8 md:mt-0 lg:mt-8 rounded-full text-2xl p-3 text-red-600 hover:scale-105 transition flex items-center'
                 onClick={deleteBook}
              >
              <MdOutlineDelete />
           <span className='ml-2 block lg:hidden text-sm font-semibold'>Delete Books</span>
         </button>

            </div>
          )} 




        </div>
      </div>

      {/* Right Section */}
      <div className='p-4 w-full lg:w-1/2 text-white'>
        <h1 className="text-4xl text-zinc-300 font-semibold mb-4">{data.title}</h1>
        <p className="mb-2 text-zinc-400 text-xl"><strong>Author:</strong> {data.author}</p>
        <p className="mb-2 text-zinc-400 text-xl"><strong>Price:</strong> ₹{data.price}</p>
        <p className='mt-4'>
          <strong className='text-zinc-100 text-3xl font-semibold'>Description:</strong>
          <span className='block text-zinc-400 text-lg mt-2'>{data.desc}</span>
        </p>
        <p className='flex items-center mt-4 text-zinc-400 text-lg'>
          <GrLanguage className='mr-2' /> {data.language}
        </p>
      </div>
    </div>
  );
};

export default ViewBookDetail;
