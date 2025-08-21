import Ride from "../models/ride.model.js";
import { publishToQueue } from "../service/rabbit.js";

export const createRide = async (req, res) => {
    try {
        const { user, pickup, destination } = req.body;

        const newRide = new Ride({
            user: req.user._id,
            pickup,
            destination,
        });

        await newRide.save();

        publishToQueue("new-ride", JSON.stringify(newRide));

        return res.status(201).json({ ride: newRide });
    } catch (error) {
        console.error("Error creating ride:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const acceptRide = async (req, res) => {
    try {
        const { rideId } = req.query;

        const ride = await Ride.findById(rideId);
        if (!ride) {
            return res.status(404).json({ message: "Ride not found" });
        }

        ride.status = "accepted";
        ride.captain = req.user._id;
        await ride.save();

        publishToQueue("ride-accepted", JSON.stringify(ride));

        return res.status(200).json({ ride });
    } catch (error) {
        console.error("Error accepting ride:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
