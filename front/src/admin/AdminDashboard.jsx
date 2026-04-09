import { useNavigate, Link } from "react-router";
import { useAdmin } from "../hooks/useAdmin";
import { motion } from "framer-motion";

const sections = [
  { label: "Videos", path: "/admin/videos", icon: "▶" },
  { label: "Gallery", path: "/admin/gallery", icon: "🖼" },
  { label: "Blogs", path: "/admin/blogs", icon: "📝" },
  { label: "Events", path: "/admin/events", icon: "📅" },
];

export default function AdminDashboard() {
  const { logout, isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-blue-400">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="text-gray-400 hover:text-red-400 transition text-sm"
          >
            Logout
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {sections.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={s.path}
                className="block bg-gray-900 border border-blue-900 hover:border-blue-500 rounded-2xl p-8 text-center transition"
              >
                <div className="text-4xl mb-3">{s.icon}</div>
                <p className="text-blue-300 font-semibold">{s.label}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
