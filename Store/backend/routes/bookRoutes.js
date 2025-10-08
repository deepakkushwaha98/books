import express from "express";
import multer from "multer";
import path from "path";
import Book from "../models/book.js";
import User from "../models/user.js";
import AuthenticationToken from "./userAuth.js";

const router = express.Router();

// 📂 Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });


// 🟢 Add Book
router.post("/add-book", AuthenticationToken, upload.single("image"), async (req, res) => {
  try {
    const id = req.id;
    const user = await User.findById(id);
    if (!user) return res.status(401).json({ message: "User not found" });
    if (user.role !== "admin") return res.status(403).json({ message: "No access" });

    const { title, author, price, desc, language } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !author || !price || !desc || !language || !imagePath)
      return res.status(400).json({ message: "All fields are required" });

    const book = new Book({
      title,
      author,
      price,
      desc,
      language,
      url: imagePath,
      adminId: id,
    });

    await book.save();
    return res.status(200).json({ message: "Book added successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});


// 🟡 Get book by ID (for UpdateBook.jsx)
router.get("/get-book/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ status: "Fail", message: "Book not found" });
    }
    res.status(200).json({ status: "Success", data: book });
  } catch (error) {
    console.error("Get Book Error:", error);
    res.status(500).json({ status: "Fail", message: "Internal Server Error" });
  }
});


// 🟠 Update book by ID
router.put("/update-book/:id", AuthenticationToken, upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, price, desc, language } = req.body;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ status: "Fail", message: "Book not found" });
    }

    // ✅ Only admin who added it can update
    if (book.adminId.toString() !== req.id) {
      return res.status(403).json({ message: "You are not authorized to update this book" });
    }

    // If a new image is uploaded, update it
    if (req.file) {
      book.url = `/uploads/${req.file.filename}`;
    }

    book.title = title || book.title;
    book.author = author || book.author;
    book.price = price || book.price;
    book.desc = desc || book.desc;
    book.language = language || book.language;

    await book.save();

    res.status(200).json({
      status: "Success",
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ status: "Fail", message: "Internal Server Error" });
  }
});

export default router;
















/*
import express from "express";
import multer from "multer";
import path from "path";
import Book from "../models/book.js";
import User from "../models/user.js";
import AuthenticationToken from "./userAuth.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Add Book with image
router.post("/add-book", AuthenticationToken, upload.single("image"), async (req, res) => {
  try {
    const id = req.id;
    const user = await User.findById(id);
    if (!user) return res.status(401).json({ message: "User not found" });
    if (user.role !== "admin") return res.status(403).json({ message: "No access" });

    const { title, author, price, desc, language } = req.body;
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !author || !price || !desc || !language || !imagePath)
      return res.status(400).json({ message: "All fields are required" });

    const book = new Book({ title, author, price, desc, language, image: imagePath, adminId: id });
    await book.save();

    return res.status(200).json({ message: "Book added successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
*/