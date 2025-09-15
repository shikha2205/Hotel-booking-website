import mongoose from "mongoose";

const connectDb=async()=>{
    try{
        mongoose.connection.on('connected',()=>console.log("database connected"));
        await mongoose.connect(`${process.env.MONGODB_URI}/hotel-booking-app`)
    }catch(error){
        console.log(error.message);
        
    }
}
export default connectDb;