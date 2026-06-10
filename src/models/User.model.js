import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      // Removed required: true to support pre-creation stubs
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      // Removed required: true to support pre-creation stubs
    },
    role: {
      type: String,
      enum: ["superadmin", "editor", "viewer"],
      default: "viewer",
    },
    isActivated: {
      type: Boolean,
      default: false, // Superadmin stubs will start as false; your manual DB account should be set to true
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);