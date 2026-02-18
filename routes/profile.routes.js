const express = require("express");
const profileController = require("../controllers/profile.controller");
const { auth } = require("../middleware/auth");

const profileRoute = express.Router();

profileRoute.post("/create", auth, profileController.createProfile);
profileRoute.get("/me", auth, profileController.getMyProfile);
profileRoute.put("/update", auth, profileController.updateProfile);

module.exports = profileRoute;
