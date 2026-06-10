import mongoose from "mongoose";

const digitalCenterSchema = new mongoose.Schema(
  {
    "Training Partner (Your Organisation name)": { type: String, required: true },
    "MSU/SIDH ID": { type: String, required: true },
    "Contact Person Name": { type: String },
    "Contact Email": { type: String },
    "Contact Number": { type: String },
    "Mode of Training": { type: String, default: "Digital" },
    "Application / Platform Name": { type: String },
    "Application / Platform Link": { type: String },
    Sector: { type: String, required: true },
    "Course Name": { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: "digital-training-centers-test",
  },
);

export default mongoose.models.DigitalCenters || mongoose.model("DigitalCenters", digitalCenterSchema);