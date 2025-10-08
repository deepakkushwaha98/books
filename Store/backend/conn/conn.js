import mongoose from "mongoose"

const Conn = async () =>{
    try {
        await mongoose.connect(`${process.env.URI}`)
        console.log("Connected to database")

    }catch(error){
        console.log(error);

    }
    
}

export default Conn