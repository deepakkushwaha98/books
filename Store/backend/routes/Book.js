import express from "express";
import User from "../models/user.js";
import cors from "cors";
import jwt from "jsonwebtoken"
import AuthenticationToken  from "./userAuth.js" 
import Book from "../models/book.js"
import mongoose from "mongoose";

const router = express.Router();



router.post("/add-book" , AuthenticationToken , async (req , res) =>{
    try{  
        const id = req.id;        //headers['id'];
     console.log("User ID:", id);

       const user = await User.findById(id);
      if (!user) {
           return res.status(401).json({ message: "User not found" });
}

        if(user.role !== "admin"){
           return res.status(400).json({message: " you are not have access to perforn this "})
        }

        const book = new Book( {
            url:req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language,
            adminId: id 
        })
        await book.save();
        res.status(200).json({message: "book added successfuly"})

    } catch (error) {
        res.status(400).json({message: "internal server error"})
    }
})







// update book
router.put("/update-book", AuthenticationToken, async (req, res) => {
  try {
    const { bookid } = req.headers;

    await Book.findByIdAndUpdate(bookid, {
      url: req.body.url,
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      desc: req.body.desc,
      language: req.body.language
    });
    

    res.status(200).json({ message: "book updated successfully" });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


// delete book

// delete book
router.delete("/delete-book", AuthenticationToken, async (req, res) => {
  try {
    const { bookid } = req.headers;
    if (!bookid) {
      return res.status(400).json({ message: "Missing bookid in headers" });
    }


    const book = await Book.findById(bookid);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }


    if (book.adminId.toString() !== req.id) {
      return res.status(403).json({ message: "You are not authorized to delete this book" });
    }

    await Book.findByIdAndDelete(bookid);

    res.status(200).json({ message: "book delete successfully" });
  } catch (error) {
    console.error("delete Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});















/*
router.delete("/delete-book", AuthenticationToken, async (req, res) => {
  try {
    const { bookid } = req.headers;

    await Book.findByIdAndDelete(bookid);
    

    res.status(200).json({ message: "book delete successfully" });
  } catch (error) {
    console.error("delete Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

*/
// get all book


router.get("/get-all-book",  async (req, res) => {
  console.log("✅ GET /get-all-book hit");
  try {
    const books = await Book.find().sort({createdAt: -1})
    return res.json({
        status: "Success",
        data: books ,
    })
     } catch (error) {
    console.error(" Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});






// get recent book


router.get("/get-recent-book", async (req, res) => {
  try {
    const books = await Book.find().sort({createdAt: -1}).limit(4)
    return res.json({
        status: "Success",
        data: books ,
    })
     } catch (error) {
    console.error(" Error:", error);
    console.error("Get Recent Book Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});





// get  book by id

/*
router.get("/get-book-by-id/:id",  async (req, res) => {
  try {
    const {id} = req.params;
    const books = await Book.findById(id)
    return res.json({
        status: "Success",
        data: books ,
    })
     } catch (error) {
    console.error("delete Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

*/

router.get("/get-book-by-id/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check if id valid hai
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.json({ status: "Success", data: book });
  } catch (error) {
    console.error("Get Book Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});



















// admin book

router.get("/get-admin-books", AuthenticationToken, async (req, res) => {
  try {
    const adminId = req.id; // from token
    console.log("Admin ID:", adminId);

    const books = await Book.find({ adminId }).sort({ createdAt: -1 });
    console.log("Books posted by admin:", books);

    return res.json({
      status: "Success",
      data: books,
    });
  } catch (error) {
    console.error("Error in /get-admin-books:", error);
    return res.status(500).json({ message: "An error occurred" });
  }
});








export default router