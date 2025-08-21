import express from "express";
import { register, login, logout, profile, toggleAvailability, waitForNewRide } from "../controllers/captain.controller.js";
import { authCaptain } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").post(logout);
router.route("/profile").get(authCaptain, profile);
router.route("/toggle-availability").put(authCaptain, toggleAvailability);
router.route("/new-ride").get(authCaptain, waitForNewRide);

export default router;
