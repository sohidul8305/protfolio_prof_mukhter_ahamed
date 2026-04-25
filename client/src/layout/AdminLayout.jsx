// src/admin/AdminLayout.jsx
import { Link, useLocation, useNavigate, Outlet } from "react-router"; // 👈 add Outlet
import { useAdmin } from "../hooks/useAdmin";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const sections = [
  { label: "Dashboard", path: "/admin/dashboard", icon: "◉" },
  { label: "Videos", path: "/admin/videos", icon: "▶" },
  { label: "Gallery", path: "/admin/gallery", icon: "🖼" },
  { label: "Blogs", path: "/admin/blogs", icon: "📝" },
  { label: "Events", path: "/admin/events", icon: "📅" },
  { label: "Meet", path: "/admin/meet", icon: "🤝" },
  { label: "counseling", path: "/admin/counseling", icon: "🫂" },
  { label: "NewsLetter", path: "/admin/newsletter", icon: "📧" },
  { label: "contact", path: "/admin/contact", icon: "📧" },
];

export default function AdminLayout() {
  // 👈 no children prop needed
  const { logout } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static z-50 bg-gray-900 w-64 min-h-screen flex flex-col p-6 transition-transform duration-200
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-xl font-bold text-blue-400">Admin Panel</h1>
          <button
            className="md:hidden text-gray-400"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-1 flex-1">
          {sections.map((s) => {
            const active = location.pathname === s.path;
            return (
              <Link
                key={s.label}
                to={s.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition text-sm
                  ${
                    active
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
              >
                <span className="text-base">{s.icon}</span>
                <span>{s.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-8 text-left text-sm text-red-400 hover:text-red-300 px-4 py-3 rounded-xl hover:bg-gray-800 transition"
        >
          ↩ Logout
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-gray-800">
          <button onClick={() => setOpen(true)}>
            <Menu className="text-gray-400" />
          </button>
          <h2 className="text-blue-400 font-semibold text-sm">Admin</h2>
        </div>

        <main className="flex-1 p-6 md:p-10">
          <Outlet /> {/* 👈 replaces {children} */}
        </main>
      </div>
    </div>
  );
}
