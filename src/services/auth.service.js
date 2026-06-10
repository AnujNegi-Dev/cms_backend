import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js"; // fixed: correct filename

// 1. Invite/Pre-create Team Member (Superadmin Triggered)
export const inviteUser = async ({ email, role }) => {
  if (!email || !role) throw new Error("Email and role parameters are mandatory");
  if (!["editor", "viewer"].includes(role)) throw new Error("Unauthorized role assignment");

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error(
      existingUser.isActivated 
        ? "This email is already registered and active" 
        : "An invitation is already pending activation for this email"
    );
  }

  // Create an unactivated stub account
  const newUserStub = await User.create({
    email,
    role,
    isActivated: false
  });

  return { id: newUserStub._id, email: newUserStub.email, role: newUserStub.role, isActivated: newUserStub.isActivated };
};

// 2. Updated Registration: Activation-Claim Logic
export const register = async ({ name, email, password }) => {
  if (!name || !email || !password) throw new Error("All fields are required for configuration");

  // Lookup the stub created by the superadmin
  const userStub = await User.findOne({ email });
  
  if (!userStub) {
    throw new Error("Access denied. Your email has not been authorized by a Superadmin.");
  }
  
  if (userStub.isActivated) {
    throw new Error("This profile has already been activated. Please sign in instead.");
  }

  // Transform stub profile into an active team user
  const hashed = await bcrypt.hash(password, 10);
  
  userStub.name = name;
  userStub.password = hashed;
  userStub.isActivated = true;
  await userStub.save();

  return { id: userStub._id, name: userStub.name, email: userStub.email, role: userStub.role };
};

// 3. Updated Login: Blocking unactivated stubs
export const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid email or password");

  // Block unauthorized access attempts on account stubs
  if (!user.isActivated) {
    throw new Error("Account configuration incomplete. Please complete registration setup.");
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid email or password");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};