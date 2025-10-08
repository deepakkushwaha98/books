import React, { useState } from 'react';
import bookimg from "../../assets/book img.avif";
import { Link } from "react-router-dom";
import { FaGripLines } from "react-icons/fa";
import { useSelector } from "react-redux";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const [MobileNav, setMobileNav] = useState("hidden");

  // Dynamic Links
  // Dynamic Links
const links = [
  { title: "Home", link: "/" },
  { title: "All-Books", link: "/all-books" },
  ...(isLoggedIn ? [{ title: "Cart", link: "/cart" }] : []),
  ...(isLoggedIn
    ? role === "admin"
      ? [ 
         { title: "Admin Profile", link: "/profile" }
         
      ]
      : [
          { title: "Profile", link: "/profile" },
          
        ]
    : [])
];


  return (
    <>
      {/* Top Navbar */}
      <nav className="z-50 relative flex bg-zinc-800 text-white px-8 py-4 items-center justify-between">
        <div className="flex items-center">
          <img src={bookimg} alt="logo" className="h-10 me-4" />
          <h1 className="text-2xl font-semibold">BookHeaven</h1>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-4">
          {links.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className={`transition-all duration-300 hover:text-blue-500
                ${item.title === "Admin Profile"
                  ? "bg-white text-blue-500 px-3 py-1 rounded border border-blue-500"
                  : ""}
                ${item.title === "Profile"
                  ? "bg-zinc-700 px-3 py-1 rounded"
                  : ""}
              `}
            >
              {item.title}
            </Link>
          ))}

          {isLoggedIn === false && (
            <>
              <Link
                to="/Login"
                className="px-4 py-1 border border-blue-500 hover:bg-white hover:text-zinc-800 transition-all duration-300"
              >
                Login
              </Link>
              <Link to="/SignUp" className="px-4 py-1 bg-blue-500 rounded">
                Signup
              </Link>
            </>
          )}
        </div>

        {/* Mobile Nav Toggle Button */}
        <button
          className="text-white text-2xl hover:text-zinc-400 md:hidden"
          onClick={() =>
            setMobileNav((prev) => (prev === "hidden" ? "block" : "hidden"))
          }
        >
          <FaGripLines />
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      <div
        className={`${MobileNav} bg-zinc-800 h-screen fixed top-0 left-0 w-full z-40 flex flex-col items-center justify-center`}
      >
        {links.map((item, i) => (
          <Link
            key={i}
            to={item.link}
            onClick={() => setMobileNav("hidden")}
            className={`text-white text-4xl mb-4 font-semibold hover:text-blue-500 transition-all duration-300
              ${item.title === "Admin Profile"
                ? "bg-zinc-700 text-blue-500 border border-blue-500 px-6 py-2 rounded hover:bg-white"
                : ""}
              ${item.title === "Profile"
                ? "bg-zinc-700 px-6 py-2 rounded hover:bg-white"
                : ""}
            `}
          >
            {item.title}
          </Link>
        ))}

        {isLoggedIn === false && (
          <>
            <Link
              to="/Login"
              onClick={() => setMobileNav("hidden")}
              className="px-8 mb-8 text-3xl font-semibold py-2 border text-white border-blue-500 hover:bg-white cursor-pointer hover:text-zinc-800 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/SignUp"
              onClick={() => setMobileNav("hidden")}
              className="px-8 py-2 mb-8 text-3xl font-semibold bg-blue-500 rounded"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
