import mongoose, { Types } from "mongoose";

const book = new mongoose.Schema({
   url: {
    type:String,
    require: true

   },
   title:{
    type:String,
    required:true,

   },
   author: {
    type:String,
    required:true,

   },
   price: {
    type:Number,
    required:true,

   },
   desc: {
    type:String,
    required:true,

   },
   language: {
    type:String,
    required:true,

   },
   adminId: { type: mongoose.Types.ObjectId, ref: "user", required: true }


    
},
 {timestamps: true}

)



const Book = mongoose.model("books", book);
export default Book;

