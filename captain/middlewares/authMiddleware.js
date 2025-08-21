import jwt from "jsonwebtoken";
import Captain from "../models/captain.model.js";
import BlackListTokenModel from "../models/blackListToken.model.js";

export const authCaptain = async (req, res, next) => {
    try {
        const token =
            req.cookies.token || req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const isBlackListed = await BlackListTokenModel.find({ token });
        if (isBlackListed.length > 0) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await Captain.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in authMiddleware:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export default authCaptain;
