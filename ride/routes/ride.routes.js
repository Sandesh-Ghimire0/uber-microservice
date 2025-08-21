import express from "express";
import { authCaptain, authUser } from "../middlewares/auth.middleware.js";
import { acceptRide, createRide } from "../controllers/ride.controller.js";

const router = express.Router();

router.post("/create-ride", authUser, createRide);
router.put("/accept-ride", authCaptain, acceptRide);

export default router;
