const connectionPromise = require("../config/SQLConnection");

const PhoneMiddleWare = async (req, res, next) => {
    try {
        console.log("Middleware");
        const connection = await connectionPromise;

        const [rows] = await connection.execute(
            `SELECT * FROM users WHERE email = ?`,
            [req.body.email]
        );

        const user = rows[0];
        console.log("The data from the middleware ", user)

        // ✅ Attach phone to req if it exists

        if (!user.phone) {
            res.send("Please enter the Phone Number or Register Again")
        }

        if (user && user.phone) {
            req.userPhone = user.phone;
            middleWareUser = user;
        } else {
            req.userPhone = null;
        }

        next();

    } catch (error) {
        res.send({
            success: false,
            message: "The middleWare Problem",
            error: error
        });
    }
};

module.exports = PhoneMiddleWare;