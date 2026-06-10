import express from "express";
import { getCenters, upsertCenters } from "../controllers/tc.controller.js";
import { getDigitalCenters, upsertDigitalCenters } from "../controllers/dtc.controller.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

// Approved Centers Routes
router.get("/centers", auth, getCenters);
router.post("/centers/upsert", auth, upsertCenters);

// Digital Centers Routes
router.get("/digital-centers", auth, getDigitalCenters);
router.post("/digital-centers/upsert", auth, upsertDigitalCenters);

export default router;