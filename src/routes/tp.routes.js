import express from "express";
import { getTrainingPartners, upsertTrainingPartner } from "../controllers/tp.controller.js";
import auth from "../middlewares/auth.js";
import { uploadToS3 } from "../utils/s3.js";
import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";

const router = express.Router();

router.get("/partners", auth, getTrainingPartners);
router.post("/partners/upsert", auth, upsertTrainingPartner);
router.post("/partners/upload-logo", auth, (req, res) => {
  uploadToS3.single("logo")(req, res, (err) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded." });
    res.status(200).json({ success: true, url: req.file.location });
  });
});

export default router;