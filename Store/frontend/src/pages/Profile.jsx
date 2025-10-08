import React, { useEffect, useState } from 'react';
import Sidebar from "../component/profile/Sidebar.jsx";
import { Outlet } from 'react-router-dom';
import axios from 'axios';
import Loader from '../component/Loader/Loader.jsx';

const Profile = () => {
  const [Profile, setProfile] = useState();

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/v1/get-user-information", {
          headers: {
            id: localStorage.getItem("id"),
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetch();
  }, []);

  return (
    <div className="bg-zinc-900 w-full mb-10 min-h-screen flex flex-col md:flex-row gap-4 text-white">
      {!Profile && (
        <div className="h-full w-full flex justify-center items-center">
          <Loader />
        </div>
      )}

      {Profile && (
        <>
          <div className="w-full md:w-1/6 min-h-screen bg-zinc-900">
            <Sidebar data={Profile} />
          </div>
          <div className="w-full md:w-5/6 min-h-screen bg-zinc-900">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
