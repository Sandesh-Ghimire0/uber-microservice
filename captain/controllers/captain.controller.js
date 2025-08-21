import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Captain from "../models/captain.model.js";
import BlackListTokenModel from "../models/blackListToken.model.js";
import { subscribeToQueue } from "../service/rabbit.js";

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check if user already exists
        const existingUser = await Captain.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = await Captain.create({
            username,
            email,
            password: hashedPassword,
        });
        await newUser.save();

        // Generate JWT token
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });
        delete newUser._doc.password;

        res.cookie("token");
        res.status(201).json({ user: newUser, token });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Captain.findOne({ email }).select("+password");

        if (!user) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h",
        });

        delete user._doc.password;

        res.cookie("token", token);

        res.send({ token, user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const logout = async (req, res) => {
    const token = req.cookies.token;
    await BlackListTokenModel.create({ token });
    res.clearCookie("token");
    res.status(200).json({ message: "User logged out successfully" });
};

const profile = async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching user profile:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const toggleAvailability = async (req, res) => {
    try {
        const captain = await Captain.findById(req.user._id);
        if (!captain) {
            return res.status(404).json({ message: "Captain not found" });
        }

        captain.isAvailable = !captain.isAvailable;
        await captain.save();

        res.status(200).json({
            message: "Availability toggled",
            isAvailable: captain.isAvailable,
        });
    } catch (error) {
        console.error("Error toggling availability:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const pendingRequests = [];// stores reponse for multiple drivers

const waitForNewRide = async (req, res) => {
    // Set timeout for long polling (e.g., 30 seconds)
    req.setTimeout(30000, () => {
        res.status(204).end(); // No Content
    });
    
    // Add the response object to the pendingRequests array
    pendingRequests.push(res); 
};

subscribeToQueue("new-ride", (data) => {
    const rideData = JSON.parse(data);
    
    // Send the new ride data to all pending requests
    pendingRequests.forEach((res) => {
        res.json(rideData);
    });

    // Clear the pending requests
    pendingRequests.length = 0;
});

export { register, login, logout, profile, toggleAvailability, waitForNewRide };
