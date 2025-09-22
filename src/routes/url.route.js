import express from "express";
import { shortenUrlPostRequestValidation } from "../validations/request.validation.js";
import { formatValidationErrors } from "../util/errorFormatter.js";
import { generateUniqueShortCode } from "../util/shortCode.js";
import { createUrl, checkShortCodeExists, getUrlByShortCode, getUrlsByUserId ,deleteUrlById, updateUrlById  } from "../services/url.service.js";
import { ensureAuthenticated } from "../middleware/auth.middleware.js";

const urlRouter = express.Router();

urlRouter.post("/shorten",ensureAuthenticated, async (req, res) => {
    try {
        const userId = req.user?.id;
        // Validate request body
        const validation = await shortenUrlPostRequestValidation.safeParseAsync(req.body);
        
        if (!validation.success) {
            const formattedErrors = formatValidationErrors(validation.error.issues);
            return res.status(400).json(formattedErrors);
        }

        const { url: targetUrl } = validation.data;
        
        // Generate unique short code
        const shortCode = await generateUniqueShortCode(checkShortCodeExists);
        
        // Create URL record
        const urlRecord = await createUrl({ 
            targetUrl, 
            shortCode, 
            userId 
        });

        if (!urlRecord) {
            return res.status(500).json({ 
                success: false,
                message: "Failed to create short URL",
                error: "Please try again later"
            });
        }

        const shortUrl = `${process.env.BASE_URL || 'http://localhost:8000'}/${shortCode}`;

        res.status(201).json({ 
            success: true,
            message: "URL shortened successfully",
            data: {
                shortUrl,
                originalUrl: targetUrl,
                shortCode,
                createdAt: urlRecord.createdAt
            }
        });

    } catch (error) {
        console.error("URL shortening error:", error);
        res.status(500).json({ 
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
});
//get all urls
urlRouter.get("/urls", ensureAuthenticated, async (req, res) => {
    try {
        const userId = req.user?.id;
        const urls = await getUrlsByUserId(userId);
        console.log(urls);
        res.status(200).json({
            success: true,
            message: "URLs fetched successfully",
            data: urls
        });
    } catch (error) {
        console.error("URLs fetching error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
});

urlRouter.patch("/:id",ensureAuthenticated, async (req, res) => {
    try {
        const userId = req.user?.id;
        const { id } = req.params;
        const validation = await updateUrlPatchRequestValidation.safeParseAsync(req.body);
        if(!validation.success) {
            const formattedErrors = formatValidationErrors(validation.error.issues);
            return res.status(400).json(formattedErrors);
        }
        const { url: targetUrl } = validation.data;
        const url = await updateUrlById(id, userId, targetUrl);
        if(!url) {
            return res.status(404).json({
                success: false,
                message: "URL not found",
                error: "The requested URL does not exist or has been removed"
            });
        }
        res.status(200).json({
            success: true,
            message: "URL updated successfully",
            data: url
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
})

//delete url
urlRouter.delete("/:id",ensureAuthenticated, async (req, res) => {
    try {
        const userId = req.user?.id;
        const { id } = req.params;
        const url = await deleteUrlById(id, userId);
        if(!url) {
            return res.status(404).json({
                success: false,
                message: "URL not found",
                error: "The requested URL does not exist or has been removed"
            });
        }
        res.status(200).json({
            success: true,
            message: "URL deleted successfully",
            data: url
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
})
// Redirect endpoint
urlRouter.get("/:shortCode", async (req, res) => {
    try {
        const { shortCode } = req.params;
        
        const urlRecord = await getUrlByShortCode(shortCode);
        
        if (!urlRecord) {
            return res.status(404).json({ 
                success: false,
                message: "Short URL not found",
                error: "The requested short URL does not exist or has been removed"
            });
        }

        // Redirect to the original URL
        res.redirect(302, urlRecord.targetUrl);

    } catch (error) {
        console.error("URL redirect error:", error);
        res.status(500).json({ 
            success: false,
            message: "Internal server error",
            error: "Something went wrong. Please try again later."
        });
    }
});



export default urlRouter;