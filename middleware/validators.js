const { body, validationResult } = require("express-validator");

const validateRegistration = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const validateRegister = [
  body("username")
    .notEmpty()
    .isString()
    .withMessage("Username is required and must be a string!"),
  body("email")
    .notEmpty()
    .isEmail()
    .withMessage("Email is required and must be a valid email!"),
  body("password")
    .notEmpty()
    .isLength({ min: 6 })
    .withMessage("Password is required and must have at least 6 characters!"),
  body("role")
    .optional()
    .isIn(["student", "teacher"])
    .withMessage("Role must be student or teacher!"),
  validateRegistration,
];

const validateLogin = [
  body("email")
    .notEmpty()
    .isEmail()
    .withMessage("Email is required and must be a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
  validateRegistration,
];

module.exports = { validateRegister, validateLogin };
