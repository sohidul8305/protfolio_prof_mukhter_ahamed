import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const EMPTY_FORM = {
  title: "",
  description: "",
  location: "",
  startTime: "",
  endTime: "",
  imageUrl: "",
  publicId: "",
};

// Convert ISO/Date string → datetime-local value (YYYY-MM-DDTHH:mm)
function toLocalInput(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function StatusBadge({ startTime, endTime }) {
  const now = new Date();
  const start = new Date(startTime);
  const end = new Date(endTime);
  const isLive = now >= start && now <= end;
  const isUpcoming = start > now;
  return (
    <span
      className={`absolute top-2 right-2 text-xs px-3 py-1 rounded-full font-semibold ${
        isLive
          ? "bg-green-600 text-white"
          : isUpcoming
            ? "bg-blue-700 text-white"
            : "bg-gray-700 text-gray-300"
      }`}
    >
      {isLive ? "● Live" : isUpcoming ? "Upcoming" : "Ended"}
    </span>
  );
}

function TimeRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-gray-500 w-10 shrink-0">{label}</span>
      <span className="text-gray-300">{new Date(value).toLocaleString()}</span>
    </div>
  );
}

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [timeError, setTimeError] = useState("");

  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [editFile, setEditFile] = useState(null);
  const [editUploading, setEditUploading] = useState(false);
  const [editTimeError, setEditTimeError] = useState("");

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

  /* ── Add flow ── */
  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
    const data = await res.json();
    setForm((f) => ({
      ...f,
      imageUrl: data.imageUrl,
      publicId: data.publicId,
    }));
    setUploading(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.imageUrl) return alert("Please upload an image first");
    if (new Date(form.endTime) <= new Date(form.startTime)) {
      setTimeError("End time must be after start time.");
      return;
    }
    setTimeError("");
    await fetch(`${API}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(EMPTY_FORM);
    setFile(null);
    fetchEvents();
  };

  /* ── Edit flow ── */
  const openEdit = (ev) => {
    setEditingId(ev._id);
    setEditForm({
      title: ev.title || "",
      description: ev.description || "",
      location: ev.location || "",
      startTime: toLocalInput(ev.startTime),
      endTime: toLocalInput(ev.endTime),
      imageUrl: ev.imageUrl || "",
      publicId: ev.publicId || "",
    });
    setEditFile(null);
    setEditTimeError("");
  };

  const closeEdit = () => {
    setEditingId(null);
    setEditForm(EMPTY_FORM);
    setEditFile(null);
    setEditTimeError("");
  };

  const handleEditUpload = async () => {
    if (!editFile) return;
    setEditUploading(true);
    const fd = new FormData();
    fd.append("image", editFile);
    const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
    const data = await res.json();
    setEditForm((f) => ({
      ...f,
      imageUrl: data.imageUrl,
      publicId: data.publicId,
    }));
    setEditUploading(false);
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    if (new Date(editForm.endTime) <= new Date(editForm.startTime)) {
      setEditTimeError("End time must be after start time.");
      return;
    }
    setEditTimeError("");
    await fetch(`${API}/events/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    });
    closeEdit();
    fetchEvents();
  };

  /* ── Delete ── */
  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    await fetch(`${API}/events/${id}`, { method: "DELETE" });
    fetchEvents();
  };

  const inputCls =
    "w-full bg-black border border-blue-900 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 placeholder-gray-600";

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-400 mb-8">Manage Events</h2>

        {/* ── ADD FORM ── */}
        <form
          onSubmit={handleAdd}
          className="bg-gray-900 border border-blue-900 rounded-2xl p-6 mb-10 space-y-4"
        >
          <p className="text-sm text-gray-400 font-medium">New Event</p>

          <input
            className={inputCls}
            placeholder="Event Title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            required
          />
          <input
            className={inputCls}
            placeholder="Location"
            value={form.location}
            onChange={(e) =>
              setForm((f) => ({ ...f, location: e.target.value }))
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-400 pl-1">Start Time</label>
              <input
                type="datetime-local"
                className={inputCls}
                value={form.startTime}
                onChange={(e) => {
                  setForm((f) => ({ ...f, startTime: e.target.value }));
                  setTimeError("");
                }}
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-400 pl-1">End Time</label>
              <input
                type="datetime-local"
                className={inputCls}
                value={form.endTime}
                min={form.startTime}
                onChange={(e) => {
                  setForm((f) => ({ ...f, endTime: e.target.value }));
                  setTimeError("");
                }}
                required
              />
            </div>
          </div>
          {timeError && <p className="text-red-400 text-sm">{timeError}</p>}

          <textarea
            className={`${inputCls} resize-none`}
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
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
              className="bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-xl text-sm transition disabled:opacity-50"
            >
              {uploading ? "Uploading…" : "Upload Image"}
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

        {/* ── EVENT CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev) => (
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
                <StatusBadge startTime={ev.startTime} endTime={ev.endTime} />
              </div>

              <div className="p-4 space-y-2">
                <p className="font-semibold text-blue-300 text-base">
                  {ev.title}
                </p>

                {ev.location && (
                  <p className="text-gray-400 text-xs flex items-center gap-1">
                    <span>📍</span> {ev.location}
                  </p>
                )}

                <div className="bg-black/40 rounded-lg px-3 py-2 space-y-1 border border-blue-950">
                  <TimeRow label="Start" value={ev.startTime} />
                  <TimeRow label="End" value={ev.endTime} />
                </div>

                <div className="flex gap-4 pt-1">
                  <button
                    onClick={() => openEdit(ev)}
                    className="text-blue-400 hover:text-blue-300 text-sm transition"
                  >
                    ✏ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ev._id)}
                    className="text-red-400 hover:text-red-300 text-sm transition"
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── EDIT MODAL ── */}
      {editingId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && closeEdit()}
        >
          <div className="bg-gray-900 border border-blue-800 rounded-2xl p-6 w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-lg font-bold text-blue-400">Edit Event</h3>
              <button
                onClick={closeEdit}
                className="text-gray-500 hover:text-white text-xl leading-none transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleEditSave} className="space-y-4">
              <input
                className={inputCls}
                placeholder="Event Title"
                value={editForm.title}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, title: e.target.value }))
                }
                required
              />
              <input
                className={inputCls}
                placeholder="Location"
                value={editForm.location}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, location: e.target.value }))
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 pl-1">
                    Start Time
                  </label>
                  <input
                    type="datetime-local"
                    className={inputCls}
                    value={editForm.startTime}
                    onChange={(e) => {
                      setEditForm((f) => ({ ...f, startTime: e.target.value }));
                      setEditTimeError("");
                    }}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 pl-1">End Time</label>
                  <input
                    type="datetime-local"
                    className={inputCls}
                    value={editForm.endTime}
                    min={editForm.startTime}
                    onChange={(e) => {
                      setEditForm((f) => ({ ...f, endTime: e.target.value }));
                      setEditTimeError("");
                    }}
                    required
                  />
                </div>
              </div>
              {editTimeError && (
                <p className="text-red-400 text-sm">{editTimeError}</p>
              )}

              <textarea
                className={`${inputCls} resize-none`}
                placeholder="Description"
                rows={3}
                value={editForm.description}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, description: e.target.value }))
                }
              />

              <div>
                <p className="text-xs text-gray-400 mb-2 pl-1">
                  Replace Image (optional)
                </p>
                <div className="flex gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setEditFile(e.target.files[0])}
                    className="flex-1 bg-black border border-blue-900 rounded-xl px-4 py-3 text-gray-400 text-sm"
                  />
                  <button
                    type="button"
                    onClick={handleEditUpload}
                    disabled={editUploading || !editFile}
                    className="bg-blue-900 hover:bg-blue-800 px-4 py-2 rounded-xl text-sm transition disabled:opacity-40"
                  >
                    {editUploading ? "Uploading…" : "Upload"}
                  </button>
                </div>
                {editForm.imageUrl && (
                  <img
                    src={editForm.imageUrl}
                    alt="preview"
                    className="w-32 h-24 object-cover rounded-xl mt-3"
                  />
                )}
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 bg-blue-700 hover:bg-blue-600 py-2 rounded-xl font-semibold transition"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={closeEdit}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 py-2 rounded-xl font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
