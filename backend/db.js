import mongoose from "mongoose";
const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect("mongodb+srv://surajnimbalkardev_db_user:tt4iTxcEiK6BiXvV@cluster0.gjygkwn.mongodb.net/")
        console.log(`\n MongoDB connected !! `);
    } catch (error) {
        console.log("MONGODB connection FAILED ", error);
        process.exit(1)
    }
}

export default connectDB