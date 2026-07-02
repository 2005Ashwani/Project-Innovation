
const express = require("express");
const UserAuth = express.Router();
const { PosterHome, storecategory, category ,categoryByParentId,Category_id} = require("../Controlers/Poster")


UserAuth.get("/PosterHome", PosterHome);
UserAuth.post("/storeCategory", storecategory);
UserAuth.get("/CategoryHome", category);
UserAuth.get("/parent/:_id", categoryByParentId);
UserAuth.get("/category/:_id", Category_id);





module.exports = UserAuth;