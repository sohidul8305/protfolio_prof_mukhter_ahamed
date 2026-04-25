import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const PAGE_SIZE = 9;

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([^&?\s]{11})/);
  return match ? match[1] : null;
};

const emptyForm = {
  title: "",
  youtubeUrl: "",
  description: "",
  categoryId: "",
};

export default function AdminVideos() {
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("videos");

  // Add form
  const [form, setForm] = useState(emptyForm);

  // Edit modal
  const [editingVideo, setEditingVideo] = useState(null); // null = closed
  const [editForm, setEditForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  // Category form
  const [catForm, setCatForm] = useState({ name: "", order: 0 });

  // Pagination & filter
  const [filterCat, setFilterCat] = useState("");
  const [page, setPage] = useState(1);

  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchVideos();
    fetchCategories();
  }, []);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setPage(1);
  }, [filterCat]);

  const fetchVideos = async () => {
    try {
      const res = await fetch(`${API}/videos`);
      const data = await res.json();
      setVideos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
      setVideos([]);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API}/categories`);
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      setCategories([]);
    }
  };

  // ── ADD ──
  const handleAddVideo = async (e) => {
    e.preventDefault();
    await fetch(`${API}/videos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(emptyForm);
    fetchVideos();
  };

  // ── EDIT ──
  const openEdit = (video) => {
    setEditingVideo(video);
    setEditForm({
      title: video.title,
      youtubeUrl: video.youtubeUrl,
      description: video.description || "",
      categoryId: video.categoryId || "",
    });
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch(`${API}/videos/${editingVideo._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      setEditingVideo(null);
      fetchVideos();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // ── DELETE ──
  const handleDeleteVideo = async (id) => {
    if (!confirm("Delete this video?")) return;
    await fetch(`${API}/videos/${id}`, { method: "DELETE" });
    fetchVideos();
  };

  // ── CATEGORY CRUD ──
  const handleAddCategory = async (e) => {
    e.preventDefault();
    await fetch(`${API}/categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(catForm),
    });
    setCatForm({ name: "", order: 0 });
    fetchCategories();
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm("Delete this category? Videos will become uncategorized."))
      return;
    await fetch(`${API}/categories/${id}`, { method: "DELETE" });
    fetchCategories();
  };

  // ── PAGINATION ──
  const filteredVideos = filterCat
    ? videos.filter((v) => v.categoryId === filterCat)
    : videos;

  const totalPages = Math.ceil(filteredVideos.length / PAGE_SIZE);
  const pagedVideos = filteredVideos.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const getCatName = (id) => {
    const cat = categories.find((c) => c._id === id);
    return cat ? cat.name : "—";
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-400 mb-6">
          Manage Videos & Categories
        </h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {["videos", "categories"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-xl font-semibold capitalize transition ${
                activeTab === tab
                  ? "bg-blue-700 text-white"
                  : "bg-gray-900 border border-blue-900 text-gray-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ════ VIDEOS TAB ════ */}
        {activeTab === "videos" && (
          <>
            {/* Add Video Form */}
            <form
              onSubmit={handleAddVideo}
              className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-8 space-y-4"
            >
              <h3 className="text-blue-300 font-semibold">Add New Video</h3>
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
                onChange={(e) =>
                  setForm({ ...form, youtubeUrl: e.target.value })
                }
                required
              />
              <select
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
              >
                <option value="">— No Category —</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <textarea
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
                placeholder="Description (optional)"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded-xl font-semibold transition"
              >
                Add Video
              </button>
            </form>

            {/* Filter + Count */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-gray-400 text-sm">Filter:</span>
              <select
                className="bg-gray-900 border border-blue-900 rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none"
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
              >
                <option value="">All</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <span className="text-gray-600 text-sm">
                {filteredVideos.length} video
                {filteredVideos.length !== 1 ? "s" : ""}
                {totalPages > 1 && ` · page ${page}/${totalPages}`}
              </span>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pagedVideos.map((v) => {
                const ytId = getYouTubeId(v.youtubeUrl);
                return (
                  <div
                    key={v._id}
                    className="bg-gray-900 border border-blue-900 rounded-2xl overflow-hidden flex flex-col"
                  >
                    {ytId ? (
                      <img
                        src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                        alt={v.title}
                        className="w-full h-40 object-cover"
                      />
                    ) : (
                      <div className="w-full h-40 bg-gray-800 flex items-center justify-center">
                        <span className="text-gray-600 text-xs">
                          No thumbnail
                        </span>
                      </div>
                    )}
                    <div className="p-4 flex flex-col flex-1">
                      <p className="font-semibold text-blue-300 text-sm line-clamp-2 flex-1">
                        {v.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {getCatName(v.categoryId)}
                      </p>
                      <p className="text-gray-500 text-xs mt-1 truncate">
                        {v.youtubeUrl}
                      </p>
                      <div className="flex gap-4 mt-3">
                        <button
                          onClick={() => openEdit(v)}
                          className="text-blue-400 hover:text-blue-300 text-sm transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(v._id)}
                          className="text-red-400 hover:text-red-300 text-sm transition"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl bg-gray-900 border border-blue-900 text-sm text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-xl text-sm font-semibold transition ${
                        p === page
                          ? "bg-blue-700 text-white"
                          : "bg-gray-900 border border-blue-900 text-gray-400 hover:text-white"
                      }`}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl bg-gray-900 border border-blue-900 text-sm text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}

        {/* ════ CATEGORIES TAB ════ */}
        {activeTab === "categories" && (
          <>
            <form
              onSubmit={handleAddCategory}
              className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-8 space-y-4"
            >
              <h3 className="text-blue-300 font-semibold">Add New Category</h3>
              <div className="flex gap-4">
                <input
                  className="flex-1 bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  placeholder="Category Name (e.g. তাফসিরুল কুরআন মাহফিল)"
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm({ ...catForm, name: e.target.value })
                  }
                  required
                />
                <input
                  type="number"
                  className="w-24 bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  placeholder="Order"
                  value={catForm.order}
                  onChange={(e) =>
                    setCatForm({ ...catForm, order: Number(e.target.value) })
                  }
                />
              </div>
              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded-xl font-semibold transition"
              >
                Add Category
              </button>
            </form>

            <div className="space-y-3">
              {categories.length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  No categories yet.
                </p>
              )}
              {categories.map((cat) => {
                const count = videos.filter(
                  (v) => v.categoryId === cat._id,
                ).length;
                return (
                  <div
                    key={cat._id}
                    className="flex items-center justify-between bg-gray-900 border border-blue-900 rounded-xl px-5 py-4"
                  >
                    <div>
                      <p className="font-semibold text-blue-300">{cat.name}</p>
                      <p className="text-gray-600 text-sm mt-0.5">
                        {count} video{count !== 1 ? "s" : ""} · Order:{" "}
                        {cat.order}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(cat._id)}
                      className="text-red-400 hover:text-red-300 text-sm transition"
                    >
                      Delete
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* ════ EDIT MODAL ════ */}
      {editingVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingVideo(null);
          }}
        >
          <div className="bg-gray-900 border border-blue-800 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-blue-300 font-bold text-lg">Edit Video</h3>
              <button
                onClick={() => setEditingVideo(null)}
                className="text-gray-500 hover:text-white text-xl leading-none transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEditSave} className="space-y-4">
              <input
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                placeholder="Video Title"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm({ ...editForm, title: e.target.value })
                }
                required
              />
              <input
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                placeholder="YouTube URL"
                value={editForm.youtubeUrl}
                onChange={(e) =>
                  setEditForm({ ...editForm, youtubeUrl: e.target.value })
                }
                required
              />
              <select
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                value={editForm.categoryId}
                onChange={(e) =>
                  setEditForm({ ...editForm, categoryId: e.target.value })
                }
              >
                <option value="">— No Category —</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <textarea
                className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
                placeholder="Description (optional)"
                rows={3}
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({ ...editForm, description: e.target.value })
                }
              />

              {/* Thumbnail preview */}
              {getYouTubeId(editForm.youtubeUrl) && (
                <img
                  src={`https://img.youtube.com/vi/${getYouTubeId(editForm.youtubeUrl)}/mqdefault.jpg`}
                  alt="preview"
                  className="w-full h-36 object-cover rounded-xl"
                />
              )}

              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-blue-700 hover:bg-blue-600 disabled:opacity-50 py-2.5 rounded-xl font-semibold transition"
                >
                  {saving ? "Saving…" : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 py-2.5 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}
