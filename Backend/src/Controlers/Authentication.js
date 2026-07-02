const express = require("express")
const AuthRouter = express.Router();


const GoogleLogin = async (req,res) => {


    try {


        // The Token coming from the Google 
        const { token } = req.body;
        if (!token) {
            res.send({
                success: false,
                message: "Token is required"
            })

        }


        // Verify Google Token
        const ticker = await googleLogin.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        })

        // Google send payload
        const payload = ticker.getPayload();
        const { email, name, picture } = payload;

        // Validating
        if (!email || !name || !picture) {
            res.send({ success: false, message: "Unable to fetch the data" });
        }
        console.log("The full Body", payload)
        console.log("The response from the google", email, name, MAX);


        // Check User
        const [users] = await connection.execute(
            `SELECT * FROM Users WHERE email=?`,
            [email]
        );

        let user;


        // to check
        if (users.length === 0) {

            // Saving in DB
            try {
                const [result] = await connection.execute(
                    `INSERT INTO users
          (userId,name,email,providerAvatar)
          VALUES (?,?,?,?)`,
                    [MAX, name, email, picture]
                );
            } catch (error) {
                console.error("Database Error:", error.message);
            }
        }




        // creating a JWT token
        const jwtToken = jwt.sign({
            user: user._id
        },
            process.env.JWT_SECRET
            , { expiresIn: "7d" }
        )




        res.send({
            success: true,
            Message: "google token verified",
            jwtResponse: jwtToken
        })
    } catch (error) {
        res.send({
            success: false,
            Message: "Email is not validate",
            error: error

        })

    }
}


// Simple login
const SimpleLogin = async (req,res) => {
    try {
        const { email, name, password, provider, providerAvatar, role } = req.body;

        // 1. Validating (Added missing return)
        if (!email || !name || !password || !provider || !providerAvatar || !role) {
            return res.status(400).send({ success: false, message: "Unable to fetch the data" });
        }

        // 2. Check User
        const [users] = await connection.execute(
            `SELECT * FROM users WHERE email = ?`,
            [email]
        );

        let finalUserId;

        // 3. Handle User Registration / Selection
        if (users.length === 0) {
            // User doesn't exist, Save in DB
            const [result] = await connection.execute(
                `INSERT INTO users (userId, name, email, password, providerAvatar, provider, role) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [MAX, name, email, password, providerAvatar, provider, role]
            );

            // MySQL standard uses 'insertId', or use your custom 'MAX' variable
            finalUserId = MAX;
        } else {
            // User already exists, grab their existing ID from the database row
            finalUserId = users[0].userId; // or users[0].id depending on your table primary key
        }

        // 4. Creating a JWT token (Using the corrected SQL ID variable)
        const jwtToken = jwt.sign(
            { userId: finalUserId },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // 5. Send the JWT in a cookie (Optional, but since you added a comment for it)
        res.cookie("token", jwtToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // true in production
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // 6. Success Response
        return res.status(200).send({
            success: true, // Fixed this to true
            message: "Your details registered successfully !!!",
            token: jwtToken
        });

    } catch (error) {
        console.error(error); // Log the actual stack trace for debugging
        return res.status(500).send({
            success: false,
            message: "An internal server error occurred",
            error: error.message // safer than sending the raw error object
        });
    }
};






// Login with facebook
const FacebookLogin = async (req,res) => {

    try {
        res.send({
            success: true,
            Message: "Facebook login Success",
            reply: "dxfxgcvhbjnk"
        })
    } catch (error) {
        res.send({
            success: false,
            Message: "Facebook login Faileds"
        })
    }

}



module.exports = {GoogleLogin,SimpleLogin,FacebookLogin};
