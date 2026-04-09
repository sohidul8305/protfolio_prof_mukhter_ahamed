import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminVideos() {
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState({
    title: "",
    youtubeUrl: "",
    description: "",
  });
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    const res = await fetch(`${API}/videos`);
    const data = await res.json();
    setVideos(data);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch(`${API}/videos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ title: "", youtubeUrl: "", description: "" });
    fetchVideos();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/videos/${id}`, { method: "DELETE" });
    fetchVideos();
  };

  const getYouTubeId = (url) => {
    const match = url.match(/(?:v=|youtu\.be\/)([^&\s]+)/);
    return match ? match[1] : null;
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-400 mb-8">Manage Videos</h2>

        <form
          onSubmit={handleAdd}
          className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-10 space-y-4"
        >
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Video Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="YouTube URL (e.g. https://youtu.be/abc123)"
            value={form.youtubeUrl}
            onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
            required
          />
          <textarea
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Description (optional)"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded-xl font-semibold transition"
          >
            Add Video
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((v) => (
            <div
              key={v._id}
              className="bg-gray-900 border border-blue-900 rounded-2xl overflow-hidden"
            >
              {getYouTubeId(v.youtubeUrl) && (
                <img
                  src={`https://img.youtube.com/vi/${getYouTubeId(v.youtubeUrl)}/hqdefault.jpg`}
                  alt={v.title}
                  className="w-full h-44 object-cover"
                />
              )}
              <div className="p-4">
                <p className="font-semibold text-blue-300">{v.title}</p>
                <p className="text-gray-500 text-sm mt-1 truncate">
                  {v.youtubeUrl}
                </p>
                <button
                  onClick={() => handleDelete(v._id)}
                  className="mt-3 text-red-400 hover:text-red-300 text-sm transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
