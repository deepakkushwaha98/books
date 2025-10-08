import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Types.ObjectId,
    ref: "user", 
    required: true,
  },
  book: {
    type: mongoose.Types.ObjectId,
    ref: "books", 
    required: true,
  },
  status: {
    type: String,
    default: "Order Placed",
    enum: ["Order Placed", "Out for Delivery", "Delivered", "Cancelled"], // ✅ fixed spelling
  },
}, { timestamps: true });

const Order = mongoose.model("order", OrderSchema);
export default Order;
