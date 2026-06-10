import TrainingPartners from "../models/TrainingPartners.model.js";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const deleteFromS3 = async (url) => {
  if (!url) return;
  try {
    const key = url.split(".amazonaws.com/")[1];
    if (!key) return;
    await s3.send(new DeleteObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: key,
    }));
  } catch (err) {
    console.error("S3 delete error:", err);
  }
};

export const getTrainingPartners = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;
    let query = {};

    if (search && search.trim() !== "") {
      const searchRegex = { $regex: search.trim(), $options: "i" };
      query.$or = [
        { partnerName: searchRegex },
        { registeredAddress: searchRegex },
        { "qualifications.sector": searchRegex },
        { "qualifications.courses": searchRegex },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));

    const data = await TrainingPartners.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const totalRecords = await TrainingPartners.countDocuments(query);
    res.status(200).json({ success: true, data, hasMore: totalRecords > pageNum * limitNum, total: totalRecords });
  } catch (err) { next(err); }
};

export const upsertTrainingPartner = async (req, res, next) => {
  try {
    const { _id, createdAt, updatedAt, __v, ...pureData } = req.body;

    let updated;

    if (_id) {
      const existing = await TrainingPartners.findById(_id);
      if (existing && pureData.logo && existing.logo !== pureData.logo) {
        await deleteFromS3(existing.logo);
      }

      updated = await TrainingPartners.findByIdAndUpdate(
        _id,
        { $set: pureData },
        { returnDocument: "after", runValidators: true }
      );
      if (!updated) return res.status(404).json({ success: false, message: "Record not found." });
    } else {
      const uniqueName = pureData.partnerName?.trim();
      if (!uniqueName) return res.status(400).json({ success: false, message: "Missing Partner Name." });

      updated = await TrainingPartners.findOneAndUpdate(
        { partnerName: uniqueName },
        { $set: pureData },
        { returnDocument: "after", upsert: true, runValidators: true }
      );
    }

    res.status(200).json({ success: true, message: "Training Partner saved successfully.", data: updated });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: "Unique field conflict detected." });
    next(err);
  }
};