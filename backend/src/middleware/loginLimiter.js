import rateLimit from "express-rate-limit"

export const loginLimiter = rateLimit(
    {
        windowMs: 15 * 60 * 1000, //duration : 15 - mins
        max: 3, //max 3 failed attempts allowed
        standardHeaders: true, // Send the current standard rate-limit headers
        legacyHeaders: false,  // Do not send the older, deprecated X-RateLimit-* headers.
        message: {
            error: "Too many failed attempts to login. Please try after 15 mins."
        }
    }
)