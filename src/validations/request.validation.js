import { z } from "zod";

export const signupPostRequestValidation = z.object({
    firstName: z.string({
        required_error: "First name is required",
        invalid_type_error: "First name must be a string"
    }).min(1, "First name cannot be empty").max(255, "First name is too long"),
    
    lastName: z.string({
        invalid_type_error: "Last name must be a string"
    }).max(255, "Last name is too long").optional(),
    
    email: z.string({
        required_error: "Email address is required",
        invalid_type_error: "Email must be a string"
    }).email("Please enter a valid email address").max(255, "Email address is too long"),
    
    password: z.string({
        required_error: "Password is required",
        invalid_type_error: "Password must be a string"
    }).min(3, "Password must be at least 3 characters long").max(20, "Password must be no more than 20 characters long"),
});

export const loginPostRequestValidation = z.object({
    email: z.string({
        required_error: "Email address is required",
        invalid_type_error: "Email must be a string"
    }).email("Please enter a valid email address"),
    
    password: z.string({
        required_error: "Password is required", 
        invalid_type_error: "Password must be a string"
    }).min(3, "Password cannot be empty").max(20, "Password must be no more than 20 characters long"),
});


export const shortenUrlPostRequestValidation = z.object({
    url: z.string({
        required_error: "Target URL is required",
        invalid_type_error: "Target URL must be a string"
    }).url("Please enter a valid URL"),
});

export const updateUrlPatchRequestValidation = z.object({
    url: z.string({
        required_error: "Target URL is required",
        invalid_type_error: "Target URL must be a string"
    }).url("Please enter a valid URL"),
});
