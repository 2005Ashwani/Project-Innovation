const express = require("express");
const UserAuth = express.Router();
const { GoogleLogin, SimpleLogin, FacebookLogin } = require("../Controlers/Authentication")


UserAuth.post("/googlelogin", GoogleLogin)
UserAuth.post("/simpleLogin", SimpleLogin)
UserAuth.post("/facebooklogin", FacebookLogin)

module.exports = UserAuth;