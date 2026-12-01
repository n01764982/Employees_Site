import jwt from "jsonwebtoken"

// Middleware to protect routes by requiring a valid JWT in the Authorization header.
export const authenticate = (req, res, next) => {
  try {
    // Read the Authorization header from the incoming request.
    const header = req.headers.authorization

    // If no authorization header is provided, deny access.
    if (!header){
        return res.status(401).json({
            status: false,
            message: "Authentication Required"
        })
    }

    // Expect a bearer token format: "Bearer <token>" and remove the prefix.
    const bearerToken = header.replace("Bearer ", "")

    // Verify the token signature and expiration using the app's JWT secret.
    const decodedToken = jwt.verify(bearerToken, process.env.JWT_SECRET)

    // Attach the decoded user payload to the request so downstream handlers can use it.
    req.user = decodedToken

    // Continue to the next middleware/route handler.
    next();
  } catch (err) {
    // If the token is missing, malformed, expired, or invalid, reject the request.
    return res.status(401).json({ message: "Invalid or expired token"});
  }
};
