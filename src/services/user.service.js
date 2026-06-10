import User from "../models/User.model.js";

// Change this to a named export by adding "export" right in front of the const
export const getMe = async (userId) => {
  const user = await User.findById(userId).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};