import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAdmin } from "../hooks/useAdmin";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const sections = [
  {
    label: "Videos & Categories",
    path: "/admin/videos",
    icon: "▶",
    color: "bg-blue-900/40 text-blue-300",
    badge: "bg-blue-900 text-blue-300",
    desc: "Add, edit, or remove YouTube videos. Organize them into categories with custom ordering.",
    countKey: "videos",
    countLabel: (n) => `${n} video${n !== 1 ? "s" : ""}`,
  },
  {
    label: "Gallery",
    path: "/admin/gallery",
    icon: "🖼",
    color: "bg-green-900/40 text-green-300",
    badge: "bg-green-900 text-green-300",
    desc: "Upload and manage gallery images. Assign categories like Events or Lectures.",
    countKey: "gallery",
    countLabel: (n) => `${n} item${n !== 1 ? "s" : ""}`,
  },
  {
    label: "Blogs",
    path: "/admin/blogs",
    icon: "📝",
    color: "bg-yellow-900/40 text-yellow-300",
    badge: "bg-yellow-900 text-yellow-300",
    desc: "Publish new blog posts with cover images. View and delete existing posts.",
    countKey: "blogs",
    countLabel: (n) => `${n} post${n !== 1 ? "s" : ""}`,
  },
  {
    label: "Events",
    path: "/admin/events",
    icon: "📅",
    color: "bg-pink-900/40 text-pink-300",
    badge: "bg-pink-900 text-pink-300",
    desc: "Create upcoming events with date, location, and image. Past events are marked automatically.",
    countKey: "events",
    countLabel: (n, data) => {
      const upcoming = (data || []).filter(
        (e) => new Date(e.eventDate) > new Date(),
      ).length;
      return `${upcoming} upcoming`;
    },
  },
];

export default function AdminDashboard() {
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();
  const [counts, setCounts] = useState({});
  const [rawData, setRawData] = useState({});

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    const endpoints = ["videos", "gallery", "blogs", "events"];
    endpoints.forEach(async (key) => {
      try {
        const res = await fetch(`${API}/${key}`);
        const data = await res.json();
        const arr = Array.isArray(data) ? data : [];
        setCounts((prev) => ({ ...prev, [key]: arr.length }));
        setRawData((prev) => ({ ...prev, [key]: arr }));
      } catch {
        setCounts((prev) => ({ ...prev, [key]: 0 }));
      }
    });
  }, []);

  const statCards = [
    {
      label: "Total videos",
      value: counts.videos ?? "—",
      meta: "YouTube videos",
    },
    {
      label: "Gallery items",
      value: counts.gallery ?? "—",
      meta: "uploaded images",
    },
    {
      label: "Blog posts",
      value: counts.blogs ?? "—",
      meta: "published posts",
    },
    { label: "Events", value: counts.events ?? "—", meta: "total events" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-blue-400">Dashboard</h2>
        <p className="text-gray-500 text-sm mt-1">
          Overview of all content sections
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="bg-gray-900 border border-blue-900 rounded-2xl p-5"
          >
            <p className="text-gray-500 text-xs mb-1">{s.label}</p>
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="text-gray-600 text-xs mt-1">{s.meta}</p>
          </div>
        ))}
      </div>

      {/* Section cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <div
            key={s.label}
            onClick={() => navigate(s.path)}
            className="bg-gray-900 border border-blue-900 rounded-2xl p-6 cursor-pointer hover:border-blue-600 transition group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${s.color}`}
              >
                {s.icon}
              </div>
              <span className="font-semibold text-white group-hover:text-blue-300 transition">
                {s.label}
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              {s.desc}
            </p>
            <div className="flex items-center justify-between">
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${s.badge}`}
              >
                {counts[s.countKey] !== undefined
                  ? s.countLabel(counts[s.countKey], rawData[s.countKey])
                  : "Loading..."}
              </span>
              <span className="text-blue-500 text-sm group-hover:text-blue-300 transition">
                Manage →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
