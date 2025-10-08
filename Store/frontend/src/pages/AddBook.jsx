














import React, { useState } from 'react';
import axios from 'axios';

const AddBook = () => {
  const [Data, setData] = useState({
    url: '',
    title: '',
    author: '',
    price: '',
    desc: '',
    language: '',
  });

  const headers = {
    id: localStorage.getItem('id'),
    authorization: `Bearer ${localStorage.getItem('token')}`,
  };

  const change = (e) => {
    const { name, value } = e.target;
    setData({ ...Data, [name]: value });
  };

  const submit = async () => {
    try {
      if (
        Data.url === '' ||
        Data.title === '' ||
        Data.author === '' ||
        Data.price === '' ||
        Data.desc === '' ||
        Data.language === ''
      ) {
        alert('All fields are required');
      } else if (isNaN(Data.price)) {
        alert('Price must be a number');
      } else {
        const response = await axios.post(
          'http://localhost:8000/api/v1/add-book',
          Data,
          { headers }
        );
        setData({
          url: '',
          title: '',
          author: '',
          price: '',
          desc: '',
          language: '',
        });
        alert(response.data.message);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-4 pb-24 bg-zinc-900">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
        Add Book
      </h1>

      <div className="flex-grow p-4 bg-zinc-800 rounded">
        
        <div>
          <label className="text-zinc-400">Image</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="URL of image"
            name="url"
            value={Data.url}
            onChange={change}
          />
        </div>

       
        <div className="mt-4">
          <label className="text-zinc-400">Title of book</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Title of book"
            name="title"
            value={Data.title}
            onChange={change}
          />
        </div>

       
        <div className="mt-4">
          <label className="text-zinc-400">Author of book</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Author of book"
            name="author"
            value={Data.author}
            onChange={change}
          />
        </div>

      
        <div className="mt-4 flex gap-4">
          <div className="w-3/6">
            <label className="text-zinc-400">Language</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Language of book"
              name="language"
              value={Data.language}
              onChange={change}
            />
          </div>

          <div className="w-3/6">
            <label className="text-zinc-400">Price</label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Price of book"
              name="price"
              value={Data.price}
              onChange={change}
            />
          </div>
        </div>

       
        <div className="mt-4">
          <label className="text-zinc-400">Description of book</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Description of book"
            name="desc"
            value={Data.desc}
            onChange={change}
          />
        </div>

        
        <button
          className="mt-4 px-3 bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600"
          onClick={submit}
        >
          Add Book
        </button>
      </div>
    </div>
  );
};

export default AddBook;
