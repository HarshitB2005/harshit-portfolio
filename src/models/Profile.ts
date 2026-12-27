import mongoose, { Schema, models } from "mongoose";

const ProfileSchema = new Schema(
  {
    name: { type: String, default: "Harshit Bhatia" },
    displayWord: { type: String, default: "HARSHIT" },
    headline: { type: String, default: "Shipping Ideas Into Reality." },
    subtext: {
      type: String,
      default:
        "Full-Stack Developer & Creative Technologist crafting fast, motion-driven digital products.",
    },
    philosophy: {
      type: String,
      default:
        "I believe great software is born at the intersection of engineering precision and design intuition.",
    },
    email: { type: String, default: "your-email@gmail.com" },
    location: { type: String, default: "Dehradun, Uttarakhand, India" },
    availability: { type: String, default: "Open to Full-Time Roles & Internships" },
    resumeUrl: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Profile = models.Profile || mongoose.model("Profile", ProfileSchema);