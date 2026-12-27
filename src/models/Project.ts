import mongoose, { Schema, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tags: [{ type: String }],
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    order: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export const Project = models.Project || mongoose.model("Project", ProjectSchema);