
import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar/navbar';
import Footer from "./component/Footer/Footer";
import Home from './pages/Home';
import AllBooks from "./pages/AllBooks";
import LogIn from "./pages/Login";
import SignUp from "./pages/Signup";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Favourites from "./component/profile/Favourites";
import UserOrderHistory from "./component/profile/UserOrderHistory";
import Settings from "./component/profile/Setting";
import AllOrder from "./pages/AllOrder";
import AddBook from './pages/AddBook';
import UpdateBook from './pages/UpdateBook';
import ViewBookDetail from './component/viewBook/ViewBookDetail';
import { useDispatch, useSelector } from 'react-redux';
import { authActions } from './Storage/auth';
import YourBooks from './component/adminbook/YourBooks';


function App() {
  const dispatch = useDispatch();
  const role = useSelector(state => state.auth.role);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("id") && localStorage.getItem("token") && localStorage.getItem("role")) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
    setLoaded(true);
  }, [dispatch]);

  if (!loaded) return null; // wait until localStorage data is read

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-books" element={<AllBooks />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/view-book-details/:id" element={<ViewBookDetail />} />

          {role && (
            <Route path="/profile" element={<Profile />}>
              {role === "user" ? (
                <Route index element={<Favourites />} />
              ) : (
                <Route index element={<AllOrder />} />
              )}
              <Route path="orderHistory" element={<UserOrderHistory />} />
              <Route path="settings" element={<Settings />} />
              {role === "admin" && (
                <>
                  <Route path="add-book" element={<AddBook />} />
                  <Route path="update-book/:id" element={<UpdateBook />} />
                  <Route path="your-posted-books" element={<YourBooks />} />
                </>
              )}
            </Route>
          )}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;



















/*
function App() {
  const dispatch = useDispatch();
  const role = useSelector(state => state.auth.role);

  useEffect(() => {
    if (localStorage.getItem("id") && localStorage.getItem("token") && localStorage.getItem("role")) {
      dispatch(authActions.login());
      dispatch(authActions.changeRole(localStorage.getItem("role")));
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-books" element={<AllBooks />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/view-book-details/:id" element={<ViewBookDetail />} />

          
          <Route path="/profile" element={<Profile />}>
            {role === "user" ? (
              <Route index element={<Favourites />} />
            ) : (
              <Route index element={<AllOrder />} />
            )}
            <Route path="orderHistory" element={<UserOrderHistory />} />
            <Route path="settings" element={<Settings />} />
            {role === "admin" && (
              <>
                <Route path="add-book" element={<AddBook />} />
                <Route path="update-book/:id" element={<UpdateBook />} />
                <Route path="your-posted-books" element={<YourBooks />} /> 
              </>
            )}
          </Route>
        </Routes>
      </main>
        <Footer/>
    </div>
  );
}

export default App;

*/
