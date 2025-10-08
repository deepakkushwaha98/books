 import express from "express";
 import User from "../models/user.js";
 import AuthenticationToken from "./userAuth.js";
 import Order from "../models/order.js"
 import Book from "../models/book.js"
 

 const router = express.Router();

router.post("/place-order", AuthenticationToken, async (req, res) => {
  try {
    const id = req.id;  // fix user id from token
    const { order } = req.body;

    if (!order || !Array.isArray(order) || order.length === 0) {
      return res.status(400).json({ message: "Order must be a non-empty array" });
    }

    for (const orderData of order) {
      const newOrder = new Order({ user: id, book: orderData._id });
      const orderDataFromDb = await newOrder.save();

      await User.findByIdAndUpdate(id, {
        $push: { orders: orderDataFromDb._id },
      });

      await User.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }

    return res.json({
      status: "Success",
      message: "Order placed successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});









 // get order history 

router.get("/get-order-history", AuthenticationToken, async (req, res) => {
  try {
    const userId = req.id; // Use ID from token, not from headers

    // Find user with orders populated (book details inside orders)
    const userData = await User.findById(userId)
      .populate({
        path: "orders",
        populate: { path: "book" }
      });

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    // Reverse orders for latest first
    const orderData = userData.orders.reverse();

    return res.json({
      status: "Success",
      data: orderData,
    });
  } catch (error) {
    console.error("Error in /get-order-history:", error);
    return res.status(500).json({ message: "An error occurred" });
  }
});













// get all order

router.get("/get-all-order", AuthenticationToken , async (req , res) => {
    try { 
         const id = req.id; // logged-in admin ID

    // ✅ Find books that belong to this admin



    const books = await Book.find({ adminId: id }).select("_id");
       console.log("AdminID (from token):", id);

        console.log("Books found for this admin:", books.map(x => x._id));

    const bookIds = books.map((book) => book._id);
        
        const userData = await Order.find({ book: { $in: bookIds } })
  .populate({
    path: "book",
  })
  .populate({
    path: "user",
  })
  .sort({ createdAt: -1 });

        return res.json({
            status: "Success",
            data : userData,
        })

    }catch(error) { 
         console.log(error);
        return res.status(500).json({message: "An error occurred"})

     }
} )



router.put("/update-status/:id", AuthenticationToken , async (req , res) =>{
    try {
        const {id} = req.params;
        await Order.findByIdAndUpdate(id , {status: req.body.status});
        return res.json({
            status: "Success",
            message: "Status update Successfully"
        })

    }catch(error){
         console.log(error);
        return res.status(500).json({message: "An error occurred"})

    }
})




 export default router