import { getMe as getMeService } from "../services/user.service.js";
import User from "../models/User.model.js";

// Fetch data for the currently logged-in user
export const getMe = async (req, res, next) => {
  try {
    // req.user.id comes straight from your decoding auth middleware
    const data = await getMeService(req.user.id);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// Fetch all team members for the superadmin dashboard table
export const getAllUsers = async (req, res, next) => {
  try {
    // Exclude the currently logged-in superadmin from the list so they don't delete themselves
    const users = await User.find({ _id: { $ne: req.user.id } }).select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
};

// Delete a team member or pending invite
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    
    res.status(200).json({ success: true, message: "User removed successfully" });
  } catch (err) {
    next(err);
  }
};