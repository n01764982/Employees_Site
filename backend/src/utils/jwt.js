import jwt from "jsonwebtoken"

export const generateToken = (user) => {
    return jwt.sign(
        {
            userId: user._id, //MongoDB document id
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET, //secret key to user during tokenization
        {
            expiresIn: process.env.JWT_EXPIRE //refresh token at the set expiry
        }
    )
}