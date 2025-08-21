import express from "express";
import {
    register,
    login,
    logout,
    profile,
    acceptedRide,
} from "../controllers/user.controller.js";
import { authUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").post(logout);
router.route("/profile").get(authUser, profile);
router.route("/accepted-ride").get(authUser, acceptedRide);

export default router;
