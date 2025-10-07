import mongoose from "mongoose"
const ConnectDB = async ()=>{
    try {
        const connect= await mongoose.connect(`${process.env.MONGO_URI}/NextJs`);
        console.log("✅ Connected to DB ",connect.connection.host);
        console.log(`🚀App running at Port : ${process.env.PORT}`); 
    } catch (err) {
        console.log("Unable to connect to DB ❌",err);
    }
}

// ConnectDB();
export default ConnectDB; 