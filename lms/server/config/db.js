import mongoose from 'mongoose'

const connectDb = async()=>{
    try{
        mongoose.connection.on('connected', ()=>{
            console.log('Databse connected successfully')
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/lms`)
        
    }catch(err){
        console.log("❌Error connecting Database: ", err.message)
    }
}

export default connectDb;