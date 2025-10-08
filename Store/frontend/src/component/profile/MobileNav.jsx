import React from 'react'

const MobileNav = () => {
  return (
     <>
        {role === "user" &&  <div className='w-full mt-6 flex flex-col items-center gap-2'>
        <Link 
          to="/profile" 
          className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 transition-all duration-300'>
          Favourites
        </Link>
        <Link 
          to="/profile/orderHistory" 
          className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 transition-all duration-300'>
          Order History
        </Link>
        <Link 
          to="/profile/settings" 
          className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 transition-all duration-300'>
          Settings
        </Link>
      </div>
       
       }






       {role === "admin" &&  <div className='w-full mt-6 flex flex-col items-center gap-2'>
        <Link 
          to="/profile" 
          className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 transition-all duration-300'>
          All Orders
        </Link>
        <Link 
          to="/profile/orderHistory" 
          className='text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 transition-all duration-300'>
          Add Book
        </Link>
        
      </div>
       
       }
     </>
  )
}

export default MobileNav
