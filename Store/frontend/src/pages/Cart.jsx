import React, { useState, useEffect } from 'react';
import Loader from "../component/Loader/Loader";
import { AiFillDelete } from 'react-icons/ai';
import axios from 'axios';
import emptycart from "../assets/empty cart.png"
import {useNavigate} from "react-router-dom"
const Cart = () => {

  const navigate = useNavigate()
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get("http://localhost:8000/api/v1/get-user-cart", { headers });
      setCart(response.data.data);
    };
    fetch();
  }, [cart]);

  const deleteItem = async (bookid) => {
    try {
     const res =  await axios.put(`http://localhost:8000/api/v1/remove-to-cart/${bookid}`,{}, { headers });
         alert(res.data.message); // ✅ Correct message now
    setCart((prev) => prev.filter((item) => item._id !== bookid));
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };
  useEffect(() => {

    if(cart && cart.length > 0){
      let total = 0;
      cart.map((items) =>{
        total += items.price;
      });
      setTotal(total);
      total = 0;
    }

  }, [cart])

  const PlaceOrder = async () => {
    try {
    const response = await axios.post(
  `http://localhost:8000/api/v1/place-order`,
  { order: cart },
  { headers }
);
    alert(response.data.message);
    navigate("/profile/orderHistory");
  } catch (err) {
    console.log(err);
  }
    
  }

  return (
    <>
      {!cart && <div className='w-full flex items-center justify-center '><Loader /></div> }

      {cart && cart.length === 0 && (
        <div className="h-screen">
          <div className="h-[25vh] flex items-center justify-center flex-col">
            <h1 className="text-5xl lg:text-6xl font-semibold text-zinc-400">
              Empty Cart
            </h1>

          </div>
          <div className='flex justify-center items-center'>
            <img src={emptycart} alt="" />
          </div>
        </div>
      )}

      {cart && cart.length > 0 && (
        <>
          <h1 className="text-5xl font-semibold text-zinc-500 mb-8 text-center">
            Your Cart
          </h1>

          {cart.map((item, i) => (
            <div
              className="w-full my-4 rounded flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center"
              key={i}
            >
              <img
                src={item.url}
                alt="Book"
                className="h-[20vh] md:h-[10vh] object-cover"
              />

              <div className="w-full md:w-auto px-4">
                <h1 className="text-2xl text-zinc-300 mt-2 hidden lg:block">
                  {item.title}
                </h1>
                <p className="text-sm text-zinc-300 mt-2 hidden lg:block">
                  {item.desc?.slice(0, 100)}...
                </p>
                <p className="text-sm text-zinc-300 mt-2 hidden md:block lg:hidden">
                  {item.desc?.slice(0, 65)}...
                </p>
                <p className="text-sm text-zinc-300 mt-2 md:hidden block">
                  {item.desc?.slice(0, 100)}...
                </p>
              </div>

              <div className="flex mt-4 w-full md:w-auto items-center justify-between px-4">
                <h2 className="text-zinc-100 text-3xl font-semibold">
                  ₹{item.price}
                </h2>
                <button
                  className="bg-red-100 text-red-700 border border-red-700 rounded p-2 ms-12"
                  onClick={() => deleteItem(item._id)}
                >
                  <AiFillDelete className="text-xl" />
                </button>
              </div>
            </div>
          ))}
        </>
      )}

       {cart && cart.length > 0 && (
        <div className='mt-4 w-full flex items-center justify-end'>
          <div className='p-4 bg-zinc-800 rounded'>
            <h1 className='text-3xl text-zinc-200 font-semibold'> Total Amount</h1>

            <div className='mt-3 flex items-center justify-between text-xl text-zinc-200'>
              <h2>{cart.length} books  </h2> <h2>₹ {total} </h2>
            </div>
            <div className='w-[100%] mt-3'>
              <button className='bg-zinc-100 rounded px-4 py-2 flex justify-center w-full font-semibold hover:bg-zinc-500' onClick={PlaceOrder} >Place your order</button>
            </div>
          </div>
        </div>
       ) }
    </>
  );
};

export default Cart;
