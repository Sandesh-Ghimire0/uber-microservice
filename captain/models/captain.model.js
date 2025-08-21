import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    isAvailable: {
        type: Boolean,
        default: false,
    },
});

const Captain = mongoose.model("Captain", userSchema);

export default Captain;
