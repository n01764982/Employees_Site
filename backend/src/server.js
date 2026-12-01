import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import mongoose from "mongoose";
import employeeRouter from "./routes/EmployeeRoutes.js";
import authRouter from "./routes/AuthRoutes.js"
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";
import helmet from "helmet";
import https from 'https'
import fs from "fs"
import path from "path";

// npm i bcryptjs jsonwebtoken

dotenv.config();

const app = express();
const PORT = process.env.PORT || 9090;
const MONGO_URI = process.env.MONGO_URI || "";

const sslOptions = {
  key: fs.readFileSync( path.join(process.cwd(), "certs", "server.key")),
  cert: fs.readFileSync( path.join(process.cwd(), "certs", "server.cert")),
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// morgan is a middleware that logs HTTP requests and responses. 
// It is useful for debugging and monitoring the application. 
// In this code, it is used to log all incoming requests to the server in the "dev" format,
// which provides concise output colored by response status for development use.
app.use(morgan("dev"));

app.use(helmet())

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Employee API is running"
  });
});

app.use(employeeRouter);
app.use(authRouter)

app.use(notFound);

app.use(errorHandler);

// TODO - connect to MongoDB using Mongoose and start the server
const startServer = async () => {
  try{
    if (!MONGO_URI) {
      console.error("MONGO_URI is not defined in the environment variables.");
      process.exit(1); 
    }

    await mongoose.connect(MONGO_URI);

    console.log("Connected to MongoDB successfully");

    // app.listen(PORT, () => {
    //   console.log(`Server is running on http://localhost:${PORT}`);
    //   console.log("Press Ctrl+C to stop");
    // });

    https
    .createServer(sslOptions, app)
    .listen(PORT, () => {
      console.log(`Server is running on https://localhost:${PORT}`);
      console.log("Press Ctrl+C to stop");
    });

  }catch(error){
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); 
  }
}

// TODO - call the startServer function to initiate the server and connect to the database
startServer();

// TODO - terminate the server gracefully when the process is interrupted (e.g., when the user presses Ctrl+C).
process.on("SIGINT", async() => {

  console.log("\nShutting down the server...");

  await mongoose.connection.close(false, () => {
    console.log("MongoDB connection closed.");
    process.exit(0);
  })
});