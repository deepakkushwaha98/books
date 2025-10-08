import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from "../Loader/Loader";

const Setting = () => {
  const [value, setValue] = useState({ address: "" });
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  // ✅ Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/v1/get-user-information", { headers });
        setProfileData(response.data);
        setValue({ address: response.data.address });
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // ✅ Handle address change
  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  // ✅ Update address
  const handleUpdate = async () => {
    try {
      await axios.put("http://localhost:8000/api/v1/update-address", value, { headers });
      alert("Address updated successfully!");
    } catch (error) {
      console.error("Error updating address:", error);
      alert("Failed to update address");
    }
  };

  if (loading) {
    return (
      <div className='w-full h-[100%] flex items-center justify-center'>
        <Loader />
      </div>
    );
  }

  return (
    <>
      {profileData && (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl md:text-5xl font-semibold text-zinc-500 mb-8'>Setting</h1>

          <div className='flex gap-12'>
            <div>
              <label>Username</label>
              <p className='p-2 rounded bg-zinc-800 mt-2 font-semibold'>{profileData.username}</p>
            </div>
            <div>
              <label>Email</label>
              <p className='p-2 rounded bg-zinc-800 mt-2 font-semibold'>{profileData.email}</p>
            </div>
          </div>

          <div className='mt-4 flex flex-col'>
            <label>Address</label>
            <textarea
              name="address"
              className='p-2 rounded bg-zinc-800 mt-2 font-semibold'
              rows="5"
              placeholder='Address'
              value={value.address}
              onChange={handleChange}
            />
          </div>

          <div className='mt-4 flex justify-end'>
            <button
              className='bg-yellow-500 text-zinc-900 font-semibold px-3 py-2 rounded hover:bg-yellow-400'
              onClick={handleUpdate}
            >
              Update
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Setting;
