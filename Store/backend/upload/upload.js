import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }, // ✅ path of uploaded image
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin",
    required: true
  }
}, { timestamps: true }); // ✅ Add timestamps for createdAt & updatedAt

const Book = mongoose.model("Book", bookSchema);

export default Book;
