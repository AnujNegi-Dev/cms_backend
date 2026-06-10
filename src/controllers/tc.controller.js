import ApprovedCenters from "../models/ApprovedCenters.model.js";

export const getCenters = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 50 } = req.query;
    // let query = { active: true }; // Only fetch active records
    let query = {}; // Fetch all records regardless of active status

    if (search && search.trim() !== "") {
      const searchRegex = { $regex: search.trim(), $options: "i" };
      query.$or = [
        { "Training Partner (Your Organisation name)": searchRegex },
        { "Training Centre Name": searchRegex },
        { "Training Centre ID": searchRegex },
        { State: searchRegex },
        { District: searchRegex },
        { Sector: searchRegex },
        { "Course Name": searchRegex }
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, parseInt(limit, 10));

    const data = await ApprovedCenters.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const totalRecords = await ApprovedCenters.countDocuments(query);
    res.status(200).json({ success: true, data, hasMore: totalRecords > pageNum * limitNum, totalRecords });
  } catch (err) { next(err); }
};

export const upsertCenters = async (req, res, next) => {
  try {
    const { _id, createdAt, updatedAt, __v, ...pureData } = req.body;

    let updated;

    if (_id) {
      // Edit existing record by MongoDB _id
      updated = await ApprovedCenters.findByIdAndUpdate(
        _id,
        { $set: pureData },
        { returnDocument: 'after', runValidators: true }
      );
      if (!updated) return res.status(404).json({ success: false, message: "Record not found." });
    } else {
      // Create new record — Training Centre ID required as uniqueness guard
      const uniqueId = pureData["Training Centre ID"]?.trim();
      if (!uniqueId) return res.status(400).json({ success: false, message: "Missing Unique Training Centre ID key." });

      updated = await ApprovedCenters.findOneAndUpdate(
        { "Training Centre ID": uniqueId },
        { $set: pureData },
        { returnDocument: 'after', upsert: true, runValidators: true }
      );
    }

    res.status(200).json({ success: true, message: "Approved Center saved successfully.", data: updated });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: "Unique field conflict detected." });
    next(err);
  }
};