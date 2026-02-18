const userService = require("../services/user.service");

const register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const user = await userService.register(username, email, password, role);

    res.status(201).json({
      message: "User registered!",
      user,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken } = await userService.login(email, password);

    res.status(200).json({
      message: "Login successful!",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
};
