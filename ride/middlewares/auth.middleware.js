import jwt from "jsonwebtoken";
import axios from "axios";

export const authUser = async (req, res, next) => {
    try {
        const token =
            req.cookies.token || req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const response = await axios.get(
            `${process.env.BASE_URL}/user/profile`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const user = response.data;

        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in authMiddleware:", error);
    }
};


export const authCaptain = async (req, res, next) => {
    try {
        const token =
            req.cookies.token || req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const response = await axios.get(
            `${process.env.BASE_URL}/captain/profile`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const user = response.data;

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in authCaptain:", error);
    }
};
