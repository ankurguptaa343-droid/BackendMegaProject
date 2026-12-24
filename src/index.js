// require('dotenv').config({path:'./env'});

import mongoose from "mongoose"
import {DB_NAME} from "./constants.js";
import connectDB from "./db/index.js"
import dotenv from "dotenv";
dotenv.config({path:'./env'})




connectDB()
.then(()=>{
     app.on("error", (error) => {
        console.log("Express app error: ", error);
        throw error;
    });

    app.listen(process.env.PORT||8000,()=>{
        console.log(`Server is running at PORT ${process.env.PORT}`)
    })
})
.catch((err)=>{
console.log("MONGO DB connection failed!!! ",err);
});







// import express from "express"
// const app=express();
// ;(async()=>{
//    try{
//   await  mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
//   app.on("error",(error)=>{
//     console.log("ERR:",error);
//     throw error;
//   })
//   app.listen(process.env.PORT,()=>{
//     console.log(`App is running on port ${process.env.PORT}`)
//   })
//    }catch(error){
//     console.log(error)
//     throw error
//    }
// })()