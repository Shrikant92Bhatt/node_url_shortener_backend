import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userTokenSchema } from "../validations/token.validation.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

// Validate JWT_SECRET on startup
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required");
}

export const generateToken = (payload) => {
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }
    
    const validation = userTokenSchema.safeParse(payload);
    if (!validation.success) {
        throw new Error("Invalid payload: " + validation.error.message);
    }
    
    const validatedPayload = validation.data;
    return jwt.sign(validatedPayload, JWT_SECRET, { expiresIn: "1h" });
};

export const verifyToken = (token) => {
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }
    
    if (!token) {
        throw new Error("Token is required");
    }
    
    return jwt.verify(token, JWT_SECRET);
};
