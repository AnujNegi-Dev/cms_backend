import { 
  register as registerService, 
  login as loginService,
  inviteUser as inviteService 
} from "../services/auth.service.js";

export const register = async (req, res, next) => {
  try {
    const data = await registerService(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const data = await loginService(req.body);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// Handle Superadmin Team Invites
export const inviteTeamMember = async (req, res, next) => {
  try {
    const data = await inviteService(req.body);
    res.status(201).json({ success: true, message: "Team access generated successfully", data });
  } catch (err) {
    next(err);
  }
};