/*
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {authActions} from "../Storage/auth"
import {useDispatch} from "react-redux"
const Login = () => {


    
      const [Value , setValue] = useState({
        username: "",
       
        password: "",
       
      })
    
      const navigate = useNavigate()
      const dispatch = useDispatch()
      
      const change = (e)=> {
        const {name , value} = e.target;
        setValue({...Value , [name]: value})
      }
    
     const submit = async (e) => {
      e.preventDefault();
    
      try {
        if (
          !Value.username ||      
          !Value.password
          
        ) {
          alert("All fields are required");
          return;
        }
        else{
          console.log("hello")
          const response = await axios.post("http://localhost:8000/api/v1/sign-in" , Value);
          dispatch(authActions.login())
          dispatch(authActions.changeRole(response.data.role))

          console.log(response.data.user._id);
          localStorage.setItem("id" , response.data.user._id);
          localStorage.setItem("token" , response.data.token)
          localStorage.setItem("role" , response.data.role)
          navigate("/profile")
        } 
         
      } catch (err) {
        console.error("Login error:", err.response?.data || err.message);

      }
    };

*/





// Login.jsx (onSubmit me)import React, { useState } from 'react';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { authActions } from "../Storage/auth";
import { useDispatch } from "react-redux";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [Value, setValue] = useState({
    username: "",
    password: ""
  });

  const change = (e) => {
    setValue({ ...Value, [e.target.name]: e.target.value });
  };

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post("http://localhost:8000/api/v1/sign-in", {
      username: Value.username,
      password: Value.password,
    });

    // Redux me login state aur role update karo
    dispatch(authActions.login());
    dispatch(authActions.changeRole(response.data.role));

    // LocalStorage me save karo
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("role", response.data.role);

    // ✅ Yahan id save karo (Favourite page me use hoga)
    if (response.data.user && response.data.user._id) {
      localStorage.setItem("id", response.data.user._id);
      console.log("User ID saved in localStorage:", response.data.user._id);
    } else {
      console.warn("No user ID found in login response");
    }

    alert("Login Successful");
    navigate("/profile"); // Ya apka dashboard route

  } catch (err) {
    console.error("Login error:", err);
    alert("Invalid username or password");
  }
};


  return (
    <div className="bg-black min-h-[77vh] lg:h-screen flex items-center justify-center py-6">
      <form
        onSubmit={handleLogin}
        className="bg-gray-800 w-[90vw] sm:w-[60vw] md:w-[40vw] lg:w-[30vw] rounded-lg p-8 flex flex-col gap-5 text-white"
      >
        <h2 className="text-2xl font-bold text-center mb-2">Login</h2>

        <div className="flex flex-col">
          <label htmlFor="username" className="mb-1">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={Value.username}
            onChange={change}
            placeholder="Enter username"
            className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="mb-1">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={Value.password}
            onChange={change}
            placeholder="Enter password"
            className="p-2 rounded bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-400 text-white font-semibold py-2 rounded"
        >
          Submit
        </button>

        <div className='flex flex-col items-center justify-center'>
          <h3 className="text-sm font-semibold text-gray-300">Or</h3>
          <div className='flex gap-3 '>
            <p>Don't have an account?</p>
            <Link to={"/SignUp"} className='text-blue-600 font-semibold hover:underline'>Sign-up</Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
