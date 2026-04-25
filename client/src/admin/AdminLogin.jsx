import { useState } from "react";
import { useNavigate } from "react-router";
import { useAdmin } from "../hooks/useAdmin";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { setAdmin } = useAdmin();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        setAdmin();
        navigate("/admin/dashboard");
      } else {
        setError("Wrong password");
      }
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 border border-blue-900 rounded-2xl p-10 w-full max-w-md shadow-2xl"
      >
        <h1 className="text-3xl font-bold text-blue-400 mb-2 text-center">
          Admin Panel
        </h1>
        <p className="text-gray-500 text-center mb-8 text-sm">
          Islamic Scholar Website
        </p>
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-blue-900 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Checking..." : "Login"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
