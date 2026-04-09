import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "Admin",
    imageUrl: "",
    publicId: "",
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await fetch(`${API}/blogs`);
    const data = await res.json();
    setBlogs(data);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
    const data = await res.json();
    setForm({ ...form, imageUrl: data.imageUrl, publicId: data.publicId });
    setUploading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.imageUrl) return alert("Please upload image first");
    await fetch(`${API}/blogs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({
      title: "",
      content: "",
      author: "Admin",
      imageUrl: "",
      publicId: "",
    });
    setFile(null);
    fetchBlogs();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/blogs/${id}`, { method: "DELETE" });
    fetchBlogs();
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-400 mb-8">Manage Blogs</h2>

        <form
          onSubmit={handleAdd}
          className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-10 space-y-4"
        >
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Blog Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <textarea
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Blog content..."
            rows={6}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
          <div className="flex gap-3">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="flex-1 bg-black border border-blue-900 rounded-xl px-4 py-3 text-gray-400"
            />
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-xl text-sm transition"
            >
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="preview"
              className="w-32 h-24 object-cover rounded-xl"
            />
          )}
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded-xl font-semibold transition"
          >
            Publish Blog
          </button>
        </form>

        <div className="space-y-4">
          {blogs.map((b) => (
            <div
              key={b._id}
              className="flex gap-4 bg-gray-900 border border-blue-900 rounded-2xl p-4"
            >
              <img
                src={b.imageUrl}
                alt={b.title}
                className="w-24 h-20 object-cover rounded-xl flex-shrink-0"
              />
              <div className="flex-1">
                <p className="font-semibold text-blue-300">{b.title}</p>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                  {b.content}
                </p>
                <p className="text-gray-600 text-xs mt-1">
                  {new Date(b.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => handleDelete(b._id)}
                className="text-red-400 hover:text-red-300 text-sm self-start transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
