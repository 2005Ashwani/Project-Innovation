const express = require("express");
require("dotenv").config();
const jwt = require("jsonwebtoken")

// Exporting the file 
const PhoneMiddleWare = require("./MiddleWare/PhoneMiddleWare")

const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectionPromise = require("./config/SQLConnection");
const AuthRouter = require("./routes/UserAuth")
const RedisDB = require("./config/RedisDB");

// imporing the o auth client 
const { OAuth2Client } = require("google-auth-library") // importing it 
const googleLogin = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

// Routers
const Category=require("./routes/Category")


const app = express();
let connection; // Global connection variable

const { MAX } = require('uuid');
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


app.use("/auth", AuthRouter)
app.use("/category", Category)


const initialConnection = async () => {
  try {
    // Connection of SQL DB
    connection = await connectionPromise;

    //Connect with Redis
    // await RedisDB.connect();


    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

initialConnection();
