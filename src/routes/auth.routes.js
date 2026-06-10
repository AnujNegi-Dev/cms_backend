import express from "express";
import { register, login, inviteTeamMember } from "../controllers/auth.controller.js";
import { getAllUsers, deleteUser } from "../controllers/user.controller.js"; // New controllers
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = express.Router();

router.post("/ab-register", register);
router.post("/ab-login", login);

// Superadmin Only Routes
router.post("/invite", auth, authorize("superadmin"), inviteTeamMember);
router.get("/users", auth, authorize("superadmin"), getAllUsers);
router.delete("/users/:id", auth, authorize("superadmin"), deleteUser);

export default router;