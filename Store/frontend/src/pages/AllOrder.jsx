import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "../component/Loader/Loader";
import { Link } from "react-router-dom";
import { IoOptionsOutline } from "react-icons/io5";
import Seedata from "./seedata";

const AllOrder = () => {
  const [allOrder, setAllOrder] = useState(null);
  const [statusMap, setStatusMap] = useState({});
  const [userDiv, setUserDiv] = useState(false); // ✅ Changed to boolean
  const [userDivData, setUserDivData] = useState(null);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/v1/get-all-order",
        { headers }
      );
      setAllOrder(response.data.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    setStatusMap((prev) => ({
      ...prev,
      [orderId]: newStatus
    }));
  };

  const updateStatus = async (orderId) => {
    const selectedStatus = statusMap[orderId];
    if (!selectedStatus) {
      alert("Please select a status before updating!");
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/update-status/${orderId}`,
        { status: selectedStatus },
        { headers }
      );

      if (res.data?.message) {
        alert(res.data.message);
      } else {
        alert("Status updated successfully!");
      }

      setAllOrder((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: selectedStatus } : order
        )
      );

      setStatusMap((prev) => ({ ...prev, [orderId]: "" }));
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status!");
    }
  };

  if (!allOrder) {
    return (
      <div className="h-[100%] flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="h-[100%] p-0 md:p-4 text-zinc-500 mb-8">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
        All Orders
      </h1>

      {/* Header */}
      <div className="mt-4 bg-zinc-800 w-full rounded py-2 flex gap-2">
        <div className="w-[3%] text-center">Sr.</div>
        <div className="w-[22%]">Books</div>
        <div className="w-[45%] hidden md:block">Description</div>
        <div className="w-[9%]">Price</div>
        <div className="w-[16%]">Status</div>
        <div className="w-[10%]">Action</div>
      </div>

      {allOrder.map((order, index) => (
        <div
          key={order._id}
          className="mt-2 flex gap-2 bg-zinc-700 rounded p-2 items-center"
        >
          <div className="w-[3%] text-center">{index + 1}</div>

          <div className="w-[40%] md:w-[22%]">
            <Link to={`/view-book-details/${order.book?._id}`}>
              {order.book?.title || "Book deleted"}
            </Link>
          </div>

          <div className="w-0 md:w-[45%] hidden md:block">
            {order.book?.desc?.slice(0, 50) || "No description"}...
          </div>

          <div className="w-[17%] md:w-[9%]">{order.book?.price || "N/A"}</div>

          {/* ✅ Status Section */}
          <div className="w-[16%] flex flex-col gap-1">
            <span className="text-sm text-green-400">
              Current: {order.status}
            </span>
            <select
              className="bg-gray-800 text-white rounded px-2 py-1"
              value={statusMap[order._id] || ""}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="Order Placed">Order Placed</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Canceled">Canceled</option>
            </select>
          </div>

          {/* ✅ Update Button */}
          <div className="w-[10%]">
            <button
              className="bg-blue-500 px-3 py-1 rounded text-white hover:bg-blue-600"
              onClick={() => updateStatus(order._id)}
            >
              Update
            </button>
          </div>

          {/* ✅ User Info Button */}
          <div className="w-[10%] md:w-[5%]">
            <button
              className="text-xl hover:text-orange-500"
              onClick={() => {
                setUserDiv(true); // ✅ open modal
                setUserDivData(order.user);
              }}
            >
              <IoOptionsOutline />
            </button>
          </div>
        </div>
      ))}

      {/* ✅ Modal */}
      {userDiv && userDivData && (
        <Seedata userDivData={userDivData} setUserDiv={setUserDiv} />
      )}
    </div>
  );
};

export default AllOrder;

























