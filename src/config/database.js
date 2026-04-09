import mongoose from "mongoose";
const connetDatabase =async()=>{
    try { 
       const  conn = await mongoose.connect(process.env.MONGO_URL)
       
       console.log(`MongoDB Connected:${conn.connection.host}`)
} catch (error) {
       console.log(`MongoDB not Connected:${error.message}`)  
       process.exit(1)
    }
}

export default connetDatabase