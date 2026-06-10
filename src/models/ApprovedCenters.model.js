import mongoose from "mongoose";

const approvedCenterSchema = new mongoose.Schema(
  {
    "Training Partner (Your Organisation name)": { type: String, required: true },
    "Brand Name (if any)": { type: String, default: "N/A" },
    "MSU/SIDH ID": { type: String },
    "Training Centre Name": { type: String, required: true },
    "Training Centre ID": { type: String },
    "Franchisee (Yes | No)": { type: String, enum: ["Yes", "No"], default: "No" },
    State: { type: String, required: true },
    District: { type: String, required: true },
    "Training Centre Address": { type: String, required: true },
    "Centre SPOC (Single Point of Contact)": { type: String },
    "Centre SPOC Email ID": { type: String },
    "Centre SPOC Contact Number": { type: String },
    Sector: { type: String, required: true },
    "Course Name": { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: "training-centers-test",
  },
);

export default mongoose.models.ApprovedCenters || mongoose.model("ApprovedCenters", approvedCenterSchema);