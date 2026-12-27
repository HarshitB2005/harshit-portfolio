import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { connectDB } from "@/lib/mongodb";
import { Profile } from "@/models/Profile";
import { Project } from "@/models/Project";
import { Experience as ExperienceModel } from "@/models/Experience";
import Preloader from "@/components/Preloader";

const DEFAULT_PROFILE = {
  name: "Harshit Bhatia",
  displayWord: "HARSHIT",
  headline: "Shipping Ideas Into Reality.",
  subtext:
    "Full-Stack Developer & Creative Technologist engineering fast, immersive, and motion-driven digital products.",
  philosophy:
    "I believe great software is born at the intersection of engineering precision and design intuition. Every pixel, every interaction, every line of code is an opportunity to build something that moves people.",
  email: "bharshit975@gmail.com",
  location: "Dehradun, Uttarakhand, India",
  availability: "Open to Full-Time Roles & Internships",
  resumeUrl: "",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  instagramUrl: "https://instagram.com",
};

const DEFAULT_PROJECTS = [
  {
    title: "SkillSync AI",
    description:
      "An AI-powered resume analyzer and ATS evaluation platform that scores resumes, highlights skill gaps, and delivers actionable upskilling feedback using structured Gemini API outputs.",
    tags: ["Next.js", "TypeScript", "Firebase", "Gemini API"],
    liveUrl: "",
    repoUrl: "",
    imageUrl: "",
  },
  {
    title: "Sanskriti Club CMS & Backend",
    description:
      "A full-stack backend server and content management API built for IMS Unison University's cultural club to streamline event data, galleries, and media uploads.",
    tags: ["Node.js", "Express", "MongoDB Atlas", "Cloudinary"],
    liveUrl: "",
    repoUrl: "",
    imageUrl: "",
  },
];

const DEFAULT_EXPERIENCE = [
  {
    period: "Jun 2026 — Aug 2026",
    company: "Garhites Solutions LLP",
    role: "Web Development Intern",
    summary:
      "Assisted with full-stack web development projects, shipping responsive features and collaborating across production repositories.",
    highlights: [
      "Built and updated frontend interfaces and backend integrations",
      "Collaborated using Git/GitHub version control workflows",
    ],
  },
  {
    period: "IMS Unison University",
    company: "Sanskriti Club",
    role: "Former Vice President & BCA Student",
    summary:
      "Led flagship cultural events including Lamhe and Freshers', anchored university orientations, and engineered the club's backend/CMS.",
    highlights: [
      "Built Node.js, Express, MongoDB Atlas & Cloudinary CMS backend",
      "Hosted Deeksharambh & university-level public speaking events",
    ],
  },
];

async function getPortfolioData() {
  try {
    await connectDB();
    const [profileDoc, projectDocs, expDocs] = await Promise.all([
      Profile.findOne().lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
      ExperienceModel.find().sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    return {
      profile: profileDoc ? JSON.parse(JSON.stringify(profileDoc)) : DEFAULT_PROFILE,
      projects: projectDocs.length > 0 ? JSON.parse(JSON.stringify(projectDocs)) : DEFAULT_PROJECTS,
      experience: expDocs.length > 0 ? JSON.parse(JSON.stringify(expDocs)) : DEFAULT_EXPERIENCE,
    };
  } catch {
    return {
      profile: DEFAULT_PROFILE,
      projects: DEFAULT_PROJECTS,
      experience: DEFAULT_EXPERIENCE,
    };
  }
}

export default async function HomePage() {
  const { profile, projects, experience } = await getPortfolioData();

  return (
    <SmoothScroll>
      <Preloader name={profile.name} />
      <main className="min-h-screen bg-[#050505] text-[#f5f5f5]">
        <Hero
          name={profile.name}
          displayWord={profile.displayWord}
          headline={profile.headline}
          subtext={profile.subtext}
          resumeUrl={profile.resumeUrl}
        />
        <Philosophy text={profile.philosophy} />
        <Projects projects={projects} />
        <Experience items={experience} />
        <Contact
          name={profile.name}
          email={profile.email}
          location={profile.location}
          availability={profile.availability}
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          instagramUrl={profile.instagramUrl}
        />
      </main>
    </SmoothScroll>
  );
}