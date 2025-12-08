import mongoose from "mongoose";

export async function connect(){
    try {
        mongoose.connect(process.env.MONGO_URI!); //Removed await for invoking buffering feature of mongoose
        const connection =mongoose.connection;
        connection.on('connected',()=>{
            console.log('mongodb connected successfully!!');
        })
        connection.on('error',(err)=>{
            console.log('mongodb connection error '+err);
            process.exit();
        })
    } catch (error) {
        console.log('something goes wrong!',error);
    }
}