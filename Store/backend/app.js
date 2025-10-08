import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // <-- Add this
import conn from "./conn/conn.js";
import user from "./routes/user.js"; 
import book from "./routes/Book.js";
import favourte from "./routes/favourte.js";
import Cart from "./routes/cart.js";
import Order from "./routes/order.js";
import bookRoutes from "./routes/bookRoutes.js"


dotenv.config();

const app = express();

// Enable CORS
app.use(cors({
    origin: "http://localhost:5173", // frontend ka address
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());


app.use("/uploads", express.static("uploads"));


// ✅ Import routes

//app.use("/api/v1", bookRoutes);



app.use("/api/v1", user); 
app.use("/api/v1", book);
app.use("/api/v1", favourte);
app.use("/api/v1", Cart);
app.use("/api/v1", Order);


app.get("/", (req, res) => {
  res.send("API is running...");
});

conn();

app.listen(process.env.PORT || 8000, () => {
  console.log(`Server started at ${process.env.PORT || 8000}`);
});

export default app;
