const userService = require("./user.service");
const Profile = require("../models/Profile");

const findProfile = async (userId) => {
  const profile = await Profile.findOne({ user: userId });
  return profile;
};

const createProfile = async (userId, profileData) => {
  const user = await userService.findUserById(userId);
  if (!user) {
    throw new Error("User not found!");
  }

  const existingProfile = await findProfile(userId);
  if (existingProfile) {
    throw new Error("Profile already exists!");
  }

  const profile = new Profile({
    user: userId,
    ...profileData,
  });

  await profile.save();
  return profile;
};

const getMyProfile = async (userId) => {
  const profile = await Profile.findOne({ user: userId }).populate(
    "user",
    "username email role",
  );
  if (!profile) {
    throw new Error("Profile not found!");
  }
  return profile;
};

const updateProfile = async (userId, profileData) => {
  const updatableFields = ["fullName", "bio", "education"];

  const update = {};
  updatableFields.forEach((field) => {
    if (profileData[field] !== undefined) {
      update[field] = profileData[field];
    }
  });

  const updatedProfile = await Profile.findOneAndUpdate(
    { user: userId },
    update,
    { new: true },
  );

  if (!updatedProfile) {
    throw new Error("Profile not found!");
  }

  return updatedProfile;
};

module.exports = {
  createProfile,
  getMyProfile,
  updateProfile,
};
