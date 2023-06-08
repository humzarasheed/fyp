import mongoose from "mongoose";
// import colors from 'colors';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Connected to Mongo DB on host \"${conn.connection.host}\"`.cyan.underline);
    } catch(error) {
        console.error(`Failed to Connect to Mongo DB: ${error.message}`.red.underline.bold);
        process.exit(1);
    }
    
}

export default connectDB;