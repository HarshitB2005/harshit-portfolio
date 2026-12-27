import mongoose, { Schema, models } from "mongoose";

const ExperienceSchema = new Schema(
  {
    period: { type: String, required: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    summary: { type: String, required: true },
    highlights: [{ type: String }],
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export const Experience =
  models.Experience || mongoose.model("Experience", ExperienceSchema);