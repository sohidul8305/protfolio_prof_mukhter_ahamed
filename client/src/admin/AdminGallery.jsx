import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    category: "",
    imageUrl: "",
    publicId: "",
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  // ✅ Fix: redirect should be inside useEffect
  useEffect(() => {
    if (!isAdmin()) {
      navigate("/admin");
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await fetch(`${API}/gallery`);
    const data = await res.json();
    setItems(data);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    const fd = new FormData();
    fd.append("image", file);

    const res = await fetch(`${API}/upload`, {
      method: "POST",
      body: fd,
    });

    const data = await res.json();

    setForm({
      ...form,
      imageUrl: data.imageUrl,
      publicId: data.publicId,
    });

    setUploading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.imageUrl) {
      return alert("Please upload image first");
    }

    await fetch(`${API}/gallery`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      title: "",
      category: "",
      imageUrl: "",
      publicId: "",
    });

    setFile(null);
    fetchItems();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/gallery/${id}`, {
      method: "DELETE",
    });
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-blue-400 mb-6 md:mb-8">
          Manage Gallery
        </h2>

        {/* FORM */}
        <form
          onSubmit={handleAdd}
          className="bg-gray-900 border border-blue-900 rounded-2xl p-4 md:p-6 mb-8 md:mb-10 space-y-4"
        >
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Category (e.g. Events, Lectures)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
          />

          {/* Upload */}
          <div className="flex flex-col md:flex-row gap-3">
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
              {uploading ? "Uploading..." : "Upload"}
            </button>
          </div>

          {/* Preview */}
          {form.imageUrl && (
            <img
              src={form.imageUrl}
              alt="preview"
              className="w-full max-w-xs h-40 object-cover rounded-xl"
            />
          )}

          <button
            type="submit"
            className="w-full md:w-auto bg-blue-700 hover:bg-blue-600 px-6 py-2 rounded-xl font-semibold transition"
          >
            Add to Gallery
          </button>
        </form>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="relative group rounded-xl overflow-hidden"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-32 md:h-40 object-cover"
              />

              {/* ✅ Responsive overlay */}
              <div
                className="
                  absolute inset-0
                  bg-black/60
                  opacity-100 md:opacity-0
                  md:group-hover:opacity-100
                  transition
                  flex flex-col justify-end p-2 md:p-3
                "
              >
                <p className="text-white text-xs md:text-sm font-semibold">
                  {item.title}
                </p>

                <p className="text-blue-400 text-[10px] md:text-xs">
                  {item.category}
                </p>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="
                    text-red-400 text-xs mt-1
                    bg-black/70 px-2 py-1 rounded
                    w-fit
                  "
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
