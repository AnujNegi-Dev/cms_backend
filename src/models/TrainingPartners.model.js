import mongoose from "mongoose";

const qualificationSchema = new mongoose.Schema({
  sector: { type: String },
  courses: [{ type: String }]
}, { _id: false });

const trainingPartnerSchema = new mongoose.Schema(
  {
    partnerName: { type: String, required: true },
    logo: { type: String },
    website: { type: String },
    registeredAddress: { type: String },
    qualifications: [qualificationSchema],
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: "training-partners-test",
  }
);

export default mongoose.models.TrainingPartners || mongoose.model("TrainingPartners", trainingPartnerSchema);