import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import connectDb from "./db/index.js";
import express from "express"

const app = express()
import 'dotenv/config'

connectDb()
.then(()=>{
    app.listen(process.env.PORT || 8080 , ()=>{
        console.log(`Server is running at PORT ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log("MongoDb failed ",err)
})