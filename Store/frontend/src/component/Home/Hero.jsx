import React from 'react'
import libimg from "../../assets/img.jpg";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <div className='h-screen  md:h-[75vh] flex flex-col md:flex-row  items-center justify-center '>
      <div className=' w-full mb-12 md:mb-0 lg:w-3/6 flex flex-col items-center lg:items-start justify-center'>
        <h1 className='text-4xl  lg:text-6xl text-yellow-100 font-semibold text-center lg:text-left'>Discover Your Next Great Read </h1>
        <p className='mt-4 lg:text-xl text-zinc-300 text-center lg:text-left'>
          uncover captivating stories , enrinchig knowledge , and endless
          inspiration in our curated collection of books
        </p>
         <div className='mt-8 '>
            <button className='text-yellow-100 text-xl lg:text-2xl font-semibold border border-yellow-100 px-10 py-3 hover:bg-zinc-800 rounded-full '>
             <Link to={"/all-books"} >Discover Books</Link>
            </button>
         </div>
       </div>
      <div className=' w-full lg:w-3/6 h-auto lg:h-[100%] flex items-center justify-center  '> 
        <img src={libimg}alt="" />
        </div>
      
    </div>
  )
}

export default Hero
