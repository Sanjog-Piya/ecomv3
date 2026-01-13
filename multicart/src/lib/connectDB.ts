import mongoose from "mongoose"
const mongoDBUrl = process.env.MONGO_DB

if(!mongoDBUrl) {
    throw new Error("Database error")
}

let cached = global.mongoose

if(!cached){
    cached = global.mongoose = {conn : null , promise: null}
}

const connectDb = async () => {
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
        cached.promise = mongoose.connect(mongoDBUrl).then((conn)=>conn.connection)
    }
    try{
        const conn = await cached.promise
        return conn 
    }
    catch(err){
        console.log(err)
    }
}

export default connectDb