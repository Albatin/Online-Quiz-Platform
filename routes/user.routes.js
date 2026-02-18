const express = require("express");
const userController = require("../controllers/user.controller");
const { validateRegister, validateLogin } = require("../middleware/validators");

const userRoute = express.Router();

userRoute.post("/register", validateRegister, userController.register);
userRoute.post("/login", validateLogin, userController.login);

module.exports = userRoute;
