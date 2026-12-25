import 'dotenv/config'
import mongoose from 'mongoose'
import { DB_NAME } from '../../constants.js'


const connectDb = async ()=>{
    try{
        const connectionInstancces = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB connected !! DB HOST ${connectionInstancces.connection.host}`);
    }
    catch(err){
        console.log("MongoDb connection error",err);
    }
}

export default connectDb; 