import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    eventDate: "",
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
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await fetch(`${API}/events`);
    const data = await res.json();
    setEvents(data);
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
    await fetch(`${API}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({
      title: "",
      description: "",
      location: "",
      eventDate: "",
      imageUrl: "",
      publicId: "",
    });
    setFile(null);
    fetchEvents();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/events/${id}`, { method: "DELETE" });
    fetchEvents();
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-400 mb-8">Manage Events</h2>

        <form
          onSubmit={handleAdd}
          className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-10 space-y-4"
        >
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Event Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <input
            type="datetime-local"
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            required
          />
          <textarea
            className="w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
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
            Add Event
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev) => {
            const isUpcoming = new Date(ev.eventDate) > new Date();
            return (
              <div
                key={ev._id}
                className="bg-gray-900 border border-blue-900 rounded-2xl overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={ev.imageUrl}
                    alt={ev.title}
                    className="w-full h-40 object-cover"
                  />
                  <span
                    className={`absolute top-2 right-2 text-xs px-3 py-1 rounded-full font-semibold ${isUpcoming ? "bg-blue-700 text-white" : "bg-gray-700 text-gray-300"}`}
                  >
                    {isUpcoming ? "Upcoming" : "Ended"}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-blue-300">{ev.title}</p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(ev.eventDate).toLocaleString()}
                  </p>
                  <button
                    onClick={() => handleDelete(ev._id)}
                    className="text-red-400 hover:text-red-300 text-sm mt-2 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
