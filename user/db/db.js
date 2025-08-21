import mongoose from "mongoose";

export const connectDB = async () => {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("User service connected to MongoDB");
    }).catch((error) => {
        console.error("User service connection to MongoDB failed:", error);
        process.exit(1);
    });
}




