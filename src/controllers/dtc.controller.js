import DigitalCenters from "../models/DigitalCenters.model.js";
import mongoose from "mongoose";

export const getDigitalCenters = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;
    // let query = { active: true };
    let query = {};

    if (search && search.trim() !== "") {
      const searchRegex = { $regex: search.trim(), $options: "i" };
      query.$or = [
        { "Training Partner (Your Organisation name)": searchRegex },
        { "Application / Platform Name": searchRegex },
        { "MSU/SIDH ID": searchRegex },
        { Sector: searchRegex },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));

    const data = await DigitalCenters.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const totalRecords = await DigitalCenters.countDocuments(query);
    res.status(200).json({
      success: true,
      data,
      hasMore: totalRecords > pageNum * limitNum,
      totalRecords,
    });
  } catch (err) {
    next(err);
  }
};

export const upsertDigitalCenters = async (req, res, next) => {
  try {
    const { _id, createdAt, updatedAt, __v, ...pureData } = req.body;

    let updated;

    if (_id) {
      updated = await DigitalCenters.findByIdAndUpdate(
        _id,
        { $set: pureData },
        { returnDocument: 'after', runValidators: true }
      );
      if (!updated) return res.status(404).json({ success: false, message: "Record not found." });
    } else {
      const uniqueId = pureData["MSU/SIDH ID"]?.trim();
      if (!uniqueId) return res.status(400).json({ success: false, message: "Missing Unique MSU/SIDH ID key." });

      updated = await DigitalCenters.findOneAndUpdate(
        { "MSU/SIDH ID": uniqueId },
        { $set: pureData },
        { returnDocument: 'after', upsert: true, runValidators: true }
      );
    }

    res.status(200).json({ success: true, message: "Digital Center saved successfully.", data: updated });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: "Unique field conflict detected." });
    next(err);
  }
};
