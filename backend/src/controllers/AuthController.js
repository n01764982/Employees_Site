import bcrypt from 'bcryptjs'
import User from "../models/User.js";
import { generateToken } from '../utils/jwt.js';

/*
POST
http://localhost:9000/auth/register
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "Test123",
  "role": "admin",
  "active" : true
}

*/
export const register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if ( !email || !password) {
      return res.status(400).json({
        status: false,
        message: "email and password are required",
      });
    }

    // Enforce the minimum password length before hashing or saving it.
    if (password.length < 6) {
      return res.status(400).json({
        status: false,
        message: "Password must be at least 8 characters",
      });
    }

    // check if the user already exists in the database
    const existing = await User.findOne({ email: email.toLowerCase(), });

    if (existing) {
      return res.status(409).json({
        status: false,
        message: "Email already exists",
      });
    }

    // Store only a salted password hash, never the plain-text password.
    const passwordHash = await bcrypt.hash(password, 12)
    console.log(`passwordHash : `, passwordHash)

    // Create the account; the User model applies its schema validations.
    const user = await User.create(
        { email, passwordHash,  role }
    )
    
    if (!user){
        return res.status(500).json({
            status: false,
            message: "Registration Failed",
        });
    }

    return res.status(201).json({
      status: true,
      message: `Registration successful for user ${user.email}`,
    });

  } catch (err) {
    
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);

      console.log(`registration failed : `, errors)

      return res.status(400).json({
        status: false,
        message: "Validation failed",
        errors,
      });
    }

    console.log(`registration failed : `, err.message)
    
    return res.status(500).json({
      status: false,
      message: "Server error",
      error: err.message,
    });
  }
};

/*
POST 
http://localhost:9000/auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "Test123"
}

*/

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required",
      });
    }

    // find the user from db that has matching email
    const user = await User.findOne({ email: email.toLowerCase(), });

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Invalid credentials",
      });
    }

    // Disabled accounts cannot sign in, even with valid credentials.
    if (!user.active){
        console.log(`user is not active right now. Cannot Login`)

        return res.status(403).json({
            status: false,
            message: "Account Disabled"
        })
    }

    // Compare the submitted password with the stored hash.
    const validPassword = await bcrypt.compare(password, user.passwordHash)

    // if credentials are not valid, return 401 error
    if (!validPassword){
        console.log(`Password incorrect. Cannot Login.`)

        return res.status(403).json({
            status: false,
            message: "Invalid Credentials"
        })
    }

    // Create a signed token after the credentials have been verified.
    const token = generateToken(user)

    console.log(`logged in user token : `, token)
    
    // Return the token and public account details, not the password hash.
    return res.status(200).json({
        status: true,

        token: token,

        user:{
            id: user._id,
            email: user.email,
            role: user.role,
            active: user.active
        }
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Server error",
      error: err.message,
    });
  }
};

/*
POST http://localhost:9000/auth/logout
*/

export const logout = async (req, res) => {
  // Token invalidation is handled client-side; acknowledge the logout request.
  return res.status(200).json({
    status: true,
    message: "Logout successful",
  });
};

/*
GET  http://localhost:9000/auth/me

Authorization: Bearer eyJhbGciOiJIUzI1NiIs...


No Authorization header.
{
  "message": "Authentication required"
}

Authorization: Bearer abc123
{
  "message": "Invalid or expired token"
}


*/

export const me = async (req, res) => {
  // Load the authenticated account and omit its password hash from the result.
  
  try{

    const userId = req.user?.userId

    if (!userId){
        return res.status(401).json({
            status: false,
            message: "Authentication Required",
        });
    }

    const user = await User.findById( userId ).select("-passwordHash")

    if (!user){
        return res.status(404).json({
            status: false,
            message: "User Not Found",
        });
    }
  
    return res.status(200).json({
        status: true,
        message: "User info received", 
        data: user
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: "Server error",
    });
  }
};
