import mongoose from "mongoose";

const user = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },

  address: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default: "/assets/defaultAvatar.jpg", 
  },
  role: {
    type: String,
    defaut: "user",
    enum: ["user" , "admin"],

  },
  favourites: [{type: mongoose.Types.ObjectId,
    ref: "books",
  },
],
 cart:[ 
  {
    type: mongoose.Types.ObjectId,
    ref: "books",
  }
 ],
 orders: [
  {
    type: mongoose.Types.ObjectId,
    ref: "order",
  },
 ],
},
{timestamps: true}

);


const User = mongoose.model("user", user);
export default User;
