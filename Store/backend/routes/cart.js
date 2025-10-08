import express from "express";
import User from "../models/user.js";
import AuthenticationToken from "./userAuth.js";

const router = express.Router();

router.put("/add-to-cart", AuthenticationToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;

    if (!bookid || !id) {
      return res.status(400).json({ message: "Missing bookid or id in headers" });
    }

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookInCart = userData.cart.includes(bookid);
    if (isBookInCart) {
      return res.json({
        status: "Success",
        message: "Book is already in cart",
      });
    }

    await User.findByIdAndUpdate(id, {
      $push: { cart: bookid },
    });

    return res.json({
      status: "Success",
      message: "Book added to cart",
    });
  } catch (err) {
    console.log("Error in /add-to-cart:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});






router.put("/remove-to-cart/:bookid", AuthenticationToken, async (req, res) => {
  try {
    const { bookid} = req.params;   // also canbe headers
   const {id} = req.headers;
    if (!bookid || !id) {
      return res.status(400).json({ message: "Missing bookid or id in headers" });
    }

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookInCart = userData.cart.includes(bookid);
   

    await User.findByIdAndUpdate(id, {
      $pull: { cart: bookid },
    });

    return res.json({
      status: "Success",
      message: "Book remove to cart",
    });
  } catch (err) {
    console.log("Error in /remove-to-cart:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});




router.get("/get-user-cart", AuthenticationToken, async (req, res) => {
  try {
    const { id } = req.headers;

    if (!id) {
      return res.status(400).json({ message: "User ID missing in headers" });
    }

    const userData = await User.findById(id).populate("cart");

    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    const cart = [...userData.cart].reverse();  // clone + reverse

    return res.json({
      status: "Success",
      data: cart,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "An error occurred while getting cart data" });
  }
});




export default router;
