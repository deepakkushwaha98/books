import express from "express";
import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import AuthenticationToken  from "./userAuth.js" 
import nodemailer from 'nodemailer';

const router = express.Router();

router.post("/sign-up", async (req, res) => {
  try {
    const { username, email, password, address , role} = req.body;

    if (username.length <= 3) {
      return res.status(400).json({ message: "Username length should be greater than 3" });
    }

    const existingUsername = await User.findOne({ username: username });
    if (existingUsername) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (password.length <= 5) {
      return res.status(400).json({ message: "Password length should be greater than 5" });
    }


   const hashedPassword = await bcrypt.hash(password, 10);
   
    const newUser = new User({
      username: username,
      email: email,
      password: hashedPassword,
      address: address,
      role: role ? role : "user",
     
    });

    await newUser.save();

    return res.status(200).json({ message: "Sign-up successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});









router.post("/sign-in", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (!existingUser) {
      return res.status(400).json({ message: "Invalid username" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: existingUser._id.toString(),
        username: existingUser.username,
        role: existingUser.role
      },
      "bookStore123",
      { expiresIn: "30d" }
    );

    res.status(200).json({
      role: existingUser.role,
      token: token,
      user: {
        _id: existingUser._id,
        username: existingUser.username,
        email: existingUser.email,
        avatar: existingUser.avatar,
        address: existingUser.address
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});















// get user info

router.get("/get-user-information", AuthenticationToken, async (req, res) => {
  try {
    console.log("Decoded userId:", req.id);
    const user = await User.findById(req.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
  _id: user._id,
  username: user.username,
  email: user.email,
  role: user.role,
  address: user.address,
  avatar: user.avatar
});

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});








// Update user address
router.put("/update-address", AuthenticationToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const { address } = req.body;

    if (!id || !address) {
      return res.status(400).json({ message: "Missing ID or address" });
    }

    const user = await User.findByIdAndUpdate(id, { address: address });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "Address updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});
















// Store OTPs here (replace with Redis or DB in real project)
 // ensure imported

router.post('/verify-otp', async (req, res) => {
  const { email, otp, role, address, password } = req.body;
  const record = otpMemoryStore[email];
  if (!record || record.code !== otp || record.expire < Date.now())
    return res.status(400).json({ message: 'Invalid or expired OTP' });

  delete otpMemoryStore[email];

  let user = await User.findOne({ email });
  if (!user) {
    // Hash password if provided, else empty string
    const hashedPassword = password ? await bcrypt.hash(password, 10) : '';
    user = new User({ 
      email,
      username: email.split('@')[0],
      password: hashedPassword,
      address: address || '',   // set address if provided
      role: role ? role : 'user',
    });
    await user.save();
  }

  const token = jwt.sign({ id: user._id, role: user.role }, "bookStore123", { expiresIn: "30d" });
  res.json({ token, user: { _id: user._id, email: user.email, username: user.username, role: user.role } });
});













// In-memory OTP store (replace with Redis or DB for production)
const otpMemoryStore = {};

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-gmail@gmail.com',              // Use your email here
    pass: 'your-gmail-app-password'            // Use App Password or real password
  }
});

// Route to send OTP to email
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email required' });

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Save OTP in memory with expiry (5 minutes)
  otpMemoryStore[email] = { code: otp, expire: Date.now() + 5 * 60 * 1000 };

  try {
    // Send OTP email
    await transporter.sendMail({
      to: email,
      from: 'Book Store <your-gmail@gmail.com>',
      subject: 'Your OTP Code',
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`
    });

    res.json({ message: 'OTP sent' });
  } catch (error) {
    console.error('Error sending OTP email:', error);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
});

















export default router;
