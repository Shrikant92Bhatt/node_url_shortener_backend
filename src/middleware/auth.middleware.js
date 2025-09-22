import { verifyToken } from "../util/token.js";

/**
 * @description Middleware to verify the token
 * @param {import("express").Request} req - The request object
 * @param {import("express").Response} res - The response object
 * @param {import("express").NextFunction} next - The next function
 */
export const authMiddleware = async (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
       return next();
    }
    if(token && !token?.startsWith("Bearer ")) {
        return res.status(401).json({ message: `auth token must start with Bearer` });
    }
    try {
        const decoded = await verifyToken(token.split(" ")[1]);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized, invalid auth token" });
    }

};

/**
 * @description Middleware to ensure the user is authenticated
 * @param {import("express").Request} req - The request object
 * @param {import("express").Response} res - The response object
 * @param {import("express").NextFunction} next - The next function
 */
export const ensureAuthenticated = (req, res, next) => {
    const userId = req.user?.id;
        
        if (!userId) {
            return res.status(401).json({ 
                success: false,
                message: "Unauthorized",
                error: "Authentication required to shorten URLs"
            });
        }
        next();
}