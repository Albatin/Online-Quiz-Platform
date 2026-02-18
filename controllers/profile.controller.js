const profileService = require("../services/profile.service");

const createProfile = async (req, res) => {
  try {
    const profile = await profileService.createProfile(req.user.id, req.body);
    res.status(201).json({
      message: "Profile created successfully!",
      profile,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getMyProfile = async (req, res) => {
  try {
    const profile = await profileService.getMyProfile(req.user.id);
    res.status(200).json(profile);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const profile = await profileService.updateProfile(req.user.id, req.body);
    res.status(200).json({
      message: "Profile updated successfully!",
      profile,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createProfile,
  getMyProfile,
  updateProfile,
};
