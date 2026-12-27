"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { uploadToCloudinary } from "@/lib/upload";
import {
  LogOut,
  Plus,
  Trash2,
  Save,
  Upload,
  ExternalLink,
  User as UserIcon,
  FolderKanban,
  Briefcase,
} from "lucide-react";

type Tab = "profile" | "projects" | "experience";

interface ProfileData {
  name: string;
  displayWord: string;
  headline: string;
  subtext: string;
  philosophy: string;
  email: string;
  location: string;
  availability: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
}

interface ProjectData {
  _id?: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  imageUrl: string;
  order: number;
}

interface ExperienceData {
  _id?: string;
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  order: number;
}

const EMPTY_PROJECT: ProjectData = {
  title: "",
  description: "",
  tags: [],
  liveUrl: "",
  repoUrl: "",
  imageUrl: "",
  order: 1,
};

const EMPTY_EXPERIENCE: ExperienceData = {
  period: "",
  company: "",
  role: "",
  summary: "",
  highlights: [],
  order: 1,
};

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [statusMsg, setStatusMsg] = useState("");
  const [uploading, setUploading] = useState(false);

  const [profile, setProfile] = useState<ProfileData>({
    name: "Harshit Bhatia",
    displayWord: "HARSHIT",
    headline: "Shipping Ideas Into Reality.",
    subtext: "",
    philosophy: "",
    email: "",
    location: "",
    availability: "",
    resumeUrl: "",
    githubUrl: "",
    linkedinUrl: "",
    instagramUrl: "",
  });

  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [editingProject, setEditingProject] = useState<ProjectData>(EMPTY_PROJECT);
  const [tagsInput, setTagsInput] = useState("");

  const [experiences, setExperiences] = useState<ExperienceData[]>([]);
  const [editingExp, setEditingExp] = useState<ExperienceData>(EMPTY_EXPERIENCE);
  const [highlightsInput, setHighlightsInput] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (user) {
      fetchAll();
    }
  }, [user]);

  function notify(msg: string) {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 3000);
  }

  async function fetchAll() {
    const [pRes, projRes, expRes] = await Promise.all([
      fetch("/api/profile"),
      fetch("/api/projects"),
      fetch("/api/experience"),
    ]);
    if (pRes.ok) setProfile(await pRes.json());
    if (projRes.ok) setProjects(await projRes.json());
    if (expRes.ok) setExperiences(await expRes.json());
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    if (res.ok) notify("Profile saved & live!");
    else notify("Failed to save profile.");
  }

  async function handleUploadResume(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setProfile((prev) => ({ ...prev, resumeUrl: url }));
      notify("Resume uploaded! Click Save Profile.");
    } catch {
      notify("Resume upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleUploadProjectImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setEditingProject((prev) => ({ ...prev, imageUrl: url }));
      notify("Image uploaded! Click Save Project.");
    } catch {
      notify("Image upload failed. Check Cloudinary preset.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...editingProject,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    const isUpdate = Boolean(editingProject._id);
    const res = await fetch("/api/projects", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingProject(EMPTY_PROJECT);
      setTagsInput("");
      await fetchAll();
      notify(isUpdate ? "Project updated!" : "Project added!");
    } else {
      notify("Error saving project.");
    }
  }

  async function handleDeleteProject(id?: string) {
    if (!id) return;
    const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchAll();
      notify("Project deleted.");
    }
  }

  async function handleSaveExperience(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...editingExp,
      highlights: highlightsInput
        .split("\n")
        .map((h) => h.trim())
        .filter(Boolean),
    };
    const isUpdate = Boolean(editingExp._id);
    const res = await fetch("/api/experience", {
      method: isUpdate ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setEditingExp(EMPTY_EXPERIENCE);
      setHighlightsInput("");
      await fetchAll();
      notify(isUpdate ? "Experience updated!" : "Experience added!");
    } else {
      notify("Error saving experience.");
    }
  }

  async function handleDeleteExperience(id?: string) {
    if (!id) return;
    const res = await fetch(`/api/experience?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchAll();
      notify("Experience deleted.");
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0c0c0d] p-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#e0521f] mb-3">
            Portfolio CMS
          </p>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-2">
            Admin Login
          </h1>
          <p className="text-sm text-zinc-400 mb-8">
            Sign in with Google to edit your projects, images, and bio live.
          </p>
          <button
            onClick={() => signInWithPopup(auth, googleProvider)}
            className="w-full rounded-xl bg-[#e0521f] py-3.5 text-sm font-semibold text-white hover:bg-[#f0622f] transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white px-6 md:px-12 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#e0521f]">
              Live Portfolio CMS
            </p>
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-zinc-300 hover:text-white hover:border-white/40"
            >
              View Live Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => signOut(auth)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-zinc-300 hover:border-red-500/60 hover:text-red-400"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </header>

        {/* Status Toast */}
        {statusMsg && (
          <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            {statusMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: "projects", label: "Projects", icon: FolderKanban },
            { id: "experience", label: "Experience", icon: Briefcase },
            { id: "profile", label: "Profile & Copy", icon: UserIcon },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as Tab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-widest transition-colors ${
                activeTab === id
                  ? "bg-[#e0521f] text-white"
                  : "border border-white/10 bg-[#0c0c0d] text-zinc-400 hover:text-white"
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {/* TAB 1: PROJECTS */}
        {activeTab === "projects" && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveProject}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0c0c0d] p-6 space-y-4 h-fit"
            >
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                {editingProject._id ? "Edit Project" : "Add New Project"}
              </h2>

              <input
                type="text"
                required
                placeholder="Project Title (e.g., SkillSync AI)"
                value={editingProject.title}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, title: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />

              <textarea
                required
                rows={3}
                placeholder="Short description..."
                value={editingProject.description}
                onChange={(e) =>
                  setEditingProject({ ...editingProject, description: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm resize-none"
              />

              <input
                type="text"
                placeholder="Tags (comma separated: Next.js, Node.js, Firebase)"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="url"
                  placeholder="Live Site URL"
                  value={editingProject.liveUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, liveUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
                />
                <input
                  type="url"
                  placeholder="GitHub Repo URL"
                  value={editingProject.repoUrl}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, repoUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
                />
              </div>

              {/* Direct Image Upload to Cloudinary */}
              <div className="space-y-2">
                <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-black/40 py-4 text-xs text-zinc-300 cursor-pointer hover:border-[#e0521f]">
                  <Upload className="w-4 h-4 text-[#e0521f]" />
                  {uploading ? "Uploading..." : "Upload Project Screenshot"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadProjectImage}
                    className="hidden"
                  />
                </label>
                {editingProject.imageUrl && (
                  <img
                    src={editingProject.imageUrl}
                    alt="Preview"
                    className="w-full h-36 object-cover rounded-xl border border-white/10"
                  />
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#e0521f] py-3 text-sm font-semibold hover:bg-[#f0622f]"
                >
                  <Save className="w-4 h-4" />
                  {editingProject._id ? "Update Project" : "Add Project"}
                </button>
                {editingProject._id && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(EMPTY_PROJECT);
                      setTagsInput("");
                    }}
                    className="rounded-xl border border-white/15 px-4 text-xs text-zinc-400"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Saved Projects List */}
            <div className="lg:col-span-7 space-y-4">
              {projects.length === 0 && (
                <p className="text-sm text-zinc-500">
                  No projects in MongoDB yet. Add your first one on the left!
                </p>
              )}
              {projects.map((p) => (
                <div
                  key={p._id}
                  className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-4 flex items-center gap-4"
                >
                  {p.imageUrl ? (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-24 h-16 rounded-lg object-cover border border-white/10"
                    />
                  ) : (
                    <div className="w-24 h-16 rounded-lg bg-zinc-900 flex items-center justify-center text-[10px] text-zinc-500">
                      No Img
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{p.title}</h3>
                    <p className="text-xs text-zinc-400 truncate">{p.description}</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingProject(p);
                      setTagsInput((p.tags || []).join(", "));
                    }}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs hover:border-[#e0521f]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProject(p._id)}
                    className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-red-400 hover:border-red-500/40"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: EXPERIENCE */}
        {activeTab === "experience" && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveExperience}
              className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0c0c0d] p-6 space-y-4 h-fit"
            >
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                {editingExp._id ? "Edit Experience" : "Add Experience"}
              </h2>
              <input
                type="text"
                required
                placeholder="Period (e.g., Jun 2026 — Aug 2026)"
                value={editingExp.period}
                onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Company / Club"
                value={editingExp.company}
                onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Role"
                value={editingExp.role}
                onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Summary..."
                value={editingExp.summary}
                onChange={(e) => setEditingExp({ ...editingExp, summary: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm resize-none"
              />
              <textarea
                rows={3}
                placeholder="Highlights (one bullet per line)"
                value={highlightsInput}
                onChange={(e) => setHighlightsInput(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#e0521f] py-3 text-sm font-semibold hover:bg-[#f0622f]"
              >
                <Plus className="w-4 h-4" />
                {editingExp._id ? "Update Experience" : "Add Experience"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp._id}
                  className="rounded-2xl border border-white/10 bg-[#0c0c0d] p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono text-zinc-400">{exp.period}</p>
                    <h3 className="font-bold text-lg mt-0.5">{exp.role}</h3>
                    <p className="text-xs uppercase tracking-widest text-[#e0521f]">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingExp(exp);
                        setHighlightsInput((exp.highlights || []).join("\n"));
                      }}
                      className="rounded-lg border border-white/15 px-3 py-1.5 text-xs hover:border-[#e0521f]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteExperience(exp._id)}
                      className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PROFILE & COPY */}
        {activeTab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-8 rounded-3xl border border-white/10 bg-[#0c0c0d] p-6 md:p-8 space-y-5 max-w-3xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                placeholder="Big Hero Word (e.g., HARSHIT)"
                value={profile.displayWord}
                onChange={(e) =>
                  setProfile({ ...profile, displayWord: e.target.value.toUpperCase() })
                }
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
            </div>

            <input
              type="text"
              placeholder="Hero Eyebrow Headline"
              value={profile.headline}
              onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
            />

            <textarea
              rows={2}
              placeholder="Hero Subtext"
              value={profile.subtext}
              onChange={(e) => setProfile({ ...profile, subtext: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm resize-none"
            />

            <textarea
              rows={3}
              placeholder="Philosophy Quote"
              value={profile.philosophy}
              onChange={(e) => setProfile({ ...profile, philosophy: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm resize-none"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="email"
                placeholder="Email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                placeholder="Location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="text"
                placeholder="Availability"
                value={profile.availability}
                onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="url"
                placeholder="GitHub URL"
                value={profile.githubUrl}
                onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="url"
                placeholder="LinkedIn URL"
                value={profile.linkedinUrl}
                onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
              <input
                type="url"
                placeholder="Instagram URL"
                value={profile.instagramUrl}
                onChange={(e) => setProfile({ ...profile, instagramUrl: e.target.value })}
                className="rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm"
              />
            </div>

            {/* Resume PDF Upload */}
            <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-black/40 py-3.5 text-xs text-zinc-300 cursor-pointer hover:border-[#e0521f]">
              <Upload className="w-4 h-4 text-[#e0521f]" />
              {uploading ? "Uploading..." : profile.resumeUrl ? "Replace Resume PDF" : "Upload Resume PDF"}
              <input
                type="file"
                accept=".pdf"
                onChange={handleUploadResume}
                className="hidden"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#e0521f] px-8 py-3.5 text-sm font-semibold hover:bg-[#f0622f]"
            >
              <Save className="w-4 h-4" /> Save Profile &amp; Copy
            </button>
          </form>
        )}
      </div>
    </div>
  );
}