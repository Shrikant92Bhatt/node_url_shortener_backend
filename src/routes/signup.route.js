import express from "express";
import { hashPassword, salt, verifyPassword } from "../util/passwordHashing.js";
import { signupPostRequestValidation, loginPostRequestValidation } from "../validations/request.validation.js";
import { formatValidationErrors } from "../util/errorFormatter.js";
import { createUser, getUserByEmail, getUserCredentialsByEmail } from "../services/user.service.js";
import jwt from "jsonwebtoken";
import { generateToken } from "../util/token.js";   

const signupRouter = express.Router();

signupRouter.post("/signup", async (req, res) => {
    try {
        // Validate request body
        const validation = await signupPostRequestValidation.safeParseAsync(req.body);
        
        if (!validation.success) {
            const formattedErrors = formatValidationErrors(validation.error.issues);
            return res.status(400).json(formattedErrors);
        }

        const { firstName, lastName, email, password } = validation.data;

        // Check if user already exists
        const existingUser = await getUserByEmail(email);
        
        if (existingUser) { // Fixed: was !existingUser (wrong condition)
            return res.status(409).json({ 
                success: false,
                message: "User already exists",
                error: `A user with email ${email} already exists. Please use a different email or try logging in.`
            });
        }

        // Hash password and create user
        const hashedPassword = hashPassword(password);
        const newUser = await createUser({ 
            firstName, 
            lastName, 
            email, 
            password: hashedPassword, 
            salt: salt 
        });

        if (!newUser) {
            return res.status(500).json({ 
                success: false,
                message: "Failed to create user",
                error: "User creation failed. Please try again."
            });
        }

        res.status(201).json({ 
            success: true,
            message: "User created successfully",
            data: {
                user: newUser
            }
        });

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ 
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
});

signupRouter.post("/login", async (req, res) => {
    try {
              
        const validation = await loginPostRequestValidation.safeParseAsync(req.body);
        if (!validation.success) {
            const formattedErrors = formatValidationErrors(validation.error.issues);
            return res.status(400).json(formattedErrors);
        }
        const { email, password } = validation.data;
        const user = await getUserCredentialsByEmail(email);
        if (!user) {
            return res.status(401).json({ 
                success: false,
                message: "Invalid email or password"
            });
        }
        const isPasswordValid = verifyPassword(password, user.password, user.salt);
        if (!isPasswordValid) {
            return res.status(401).json({ 
                success: false,
                message: "Invalid email or password"
            });
        }   
        const token = await generateToken({ id: user.id });
        
        return res.status(200).json({ 
            success: true,
            message: "Login successful",
            data: {
                user: user.email,
                token: token
            }
        });
    } catch (error) {
        console.error("Signup verification error:", error);
    }
});





export default signupRouter;