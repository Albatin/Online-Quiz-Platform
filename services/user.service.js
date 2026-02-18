const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const generateToken = (userId, role) => {
  const token = jwt.sign({ id: userId, role }, "secret", { expiresIn: "1d" });
  return token;
};

const findUser = async (email) => {
  const user = await User.findOne({ email: email });
  return user;
};

const findUserById = async (userId) => {
  const user = await User.findById(userId);
  return user;
};

const register = async (username, email, password, role) => {
  const userExists = await findUser(email);
  if (userExists) {
    throw new Error("This user already exists!");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new User({
    username: username,
    email: email,
    password: hashedPassword,
    role: role,
  });

  await newUser.save();
  return newUser;
};

const login = async (email, password) => {
  const user = await findUser(email);
  if (!user) {
    throw new Error("Invalid email or password!");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password!");
  }
  const token = generateToken(user._id, user.role);
  return {
    user,
    accessToken: token,
  };
};

module.exports = { generateToken, register, login, findUser, findUserById };
