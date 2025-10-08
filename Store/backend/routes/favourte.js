import express from "express";
import User from "../models/user.js";
import AuthenticationToken from "./userAuth.js";

const router = express.Router();

// ✅ Add book to favourites
router.put("/add-book-to-favourite", AuthenticationToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;

    if (!bookid || !id) {
      return res.status(400).json({ message: "Missing book ID or user ID" });
    }

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    if (userData.favourites.includes(bookid)) {
      return res.status(200).json({ message: "Book is already in favourites" });
    }

    await User.findByIdAndUpdate(id, { $push: { favourites: bookid } });
    return res.status(200).json({ message: "Book is added in favourites" });

  } catch (error) {
    console.error("❌ Error in add-book-to-favourite:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ Remove book from favourites
router.put("/remove-book-to-favourite", AuthenticationToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;

    if (!bookid || !id) {
      return res.status(400).json({ message: "Missing book ID or user ID" });
    }

    const userData = await User.findById(id);
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!userData.favourites.includes(bookid)) {
      return res.status(200).json({ message: "Book is not in favourites" });
    }

    await User.findByIdAndUpdate(id, { $pull: { favourites: bookid } });
    return res.status(200).json({ message: "Book is deleted from favourites" });

  } catch (error) {
    console.error("❌ Error in remove-book-from-favourite:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ Get favourite books
router.get("/get-favourite-books", AuthenticationToken, async (req, res) => {
  try {
    let id = req.headers.id || (req.user && req.user.id);

    if (!id) {
      return res.status(400).json({ message: "User ID not found" });
    }

    const userData = await User.findById(id).populate("favourites");
    if (!userData) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      status: "Success",
      data: userData.favourites
    });

  } catch (err) {
    console.error("❌ Error in get-favourite-books:", err);
    return res.status(500).json({ message: "An error occurred" });
  }
});

export default router;
