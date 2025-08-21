import mongoose from "mongoose";

export const connectDB = async () => {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("captain service connected to MongoDB");
    }).catch((error) => {
        console.error("captain service connection to MongoDB failed:", error);
        process.exit(1);
    });
}




