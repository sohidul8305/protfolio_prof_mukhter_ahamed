import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const STATUS_CONFIG = {
  unread: {
    label: "অপঠিত",
    color: "#00d4ff",
    bg: "rgba(0,212,255,0.12)",
    dot: "#00d4ff",
  },
  read: {
    label: "পঠিত",
    color: "#a0aec0",
    bg: "rgba(160,174,192,0.1)",
    dot: "#a0aec0",
  },
  replied: {
    label: "উত্তর দেওয়া",
    color: "#68d391",
    bg: "rgba(104,211,145,0.1)",
    dot: "#68d391",
  },
};

export default function AdminContact() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all"); // all | unread | read | replied
  const [deletingId, setDeletingId] = useState(null);
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/contact`);
      const data = await res.json();
      setMessages(data.data || []);
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    await fetch(`${API}/contact/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setMessages((prev) =>
      prev.map((m) => (m._id === id ? { ...m, status } : m)),
    );
    if (selected?._id === id) setSelected((s) => ({ ...s, status }));
  };

  const handleDelete = async (id) => {
    if (!confirm("এই বার্তাটি মুছে ফেলবেন?")) return;
    setDeletingId(id);
    try {
      await fetch(`${API}/contact/${id}`, { method: "DELETE" });
      setMessages((prev) => prev.filter((m) => m._id !== id));
      if (selected?._id === id) setSelected(null);
    } finally {
      setDeletingId(null);
    }
  };

  const handleOpen = (msg) => {
    setSelected(msg);
    if (msg.status === "unread") handleStatusChange(msg._id, "read");
  };

  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleString("bn-BD", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "—";

  const filtered =
    filter === "all" ? messages : messages.filter((m) => m.status === filter);

  const counts = {
    all: messages.length,
    unread: messages.filter((m) => m.status === "unread").length,
    read: messages.filter((m) => m.status === "read").length,
    replied: messages.filter((m) => m.status === "replied").length,
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              Contact Messages
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {counts.unread > 0 && (
                <span className="text-cyan-400 font-semibold">
                  {counts.unread} unread ·{" "}
                </span>
              )}
              {messages.length} total message{messages.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={fetchMessages}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-400 text-sm transition"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="w-4 h-4"
            >
              <polyline points="1.5 4 1.5 1.5 4 1.5" />
              <path d="M1.5 1.5A7 7 0 1 1 5 13.5" />
            </svg>
            Refresh
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "unread", "read", "replied"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className="px-4 py-1.5 rounded-xl text-sm transition font-medium"
              style={{
                background:
                  filter === tab
                    ? "rgba(0,212,255,0.15)"
                    : "rgba(255,255,255,0.04)",
                border: `1px solid ${filter === tab ? "rgba(0,212,255,0.4)" : "rgba(255,255,255,0.08)"}`,
                color: filter === tab ? "#00d4ff" : "#6b7280",
              }}
            >
              {tab === "all" ? "সব" : STATUS_CONFIG[tab].label}
              <span className="ml-1.5 opacity-60 text-xs">({counts[tab]})</span>
            </button>
          ))}
        </div>

        {/* Two-panel layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Message list — left */}
          <div className="lg:col-span-4 space-y-2">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-10 h-10 text-gray-700"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <p className="text-gray-600 text-sm">কোনো বার্তা নেই।</p>
              </div>
            ) : (
              filtered.map((msg) => {
                const sc = STATUS_CONFIG[msg.status];
                const isActive = selected?._id === msg._id;
                return (
                  <button
                    key={msg._id}
                    onClick={() => handleOpen(msg)}
                    className="w-full text-left rounded-xl px-4 py-3.5 transition"
                    style={{
                      background: isActive
                        ? "rgba(0,212,255,0.1)"
                        : "rgba(255,255,255,0.03)",
                      border: `1px solid ${isActive ? "rgba(0,212,255,0.35)" : "rgba(255,255,255,0.07)"}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className="font-semibold text-sm truncate"
                        style={{
                          color:
                            msg.status === "unread" ? "#e0f8ff" : "#9ca3af",
                        }}
                      >
                        {msg.name}
                      </span>
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 font-medium"
                        style={{ background: sc.bg, color: sc.color }}
                      >
                        {sc.label}
                      </span>
                    </div>
                    {msg.subject && (
                      <p className="text-xs text-gray-400 truncate mb-1">
                        {msg.subject}
                      </p>
                    )}
                    <p className="text-xs text-gray-600 truncate">
                      {msg.message}
                    </p>
                    <p className="text-[10px] text-gray-700 mt-1.5">
                      {formatDate(msg.createdAt)}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Message detail — right */}
          <div className="lg:col-span-8">
            {selected ? (
              <div
                className="rounded-2xl p-6 h-full"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(0,212,255,0.15)",
                }}
              >
                {/* Detail header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {selected.name}
                    </h3>
                    <a
                      href={`mailto:${selected.email}`}
                      className="text-blue-400 text-sm hover:underline"
                    >
                      {selected.email}
                    </a>
                    {selected.phone && (
                      <a
                        href={`tel:${selected.phone}`}
                        className="block text-gray-500 text-sm hover:text-gray-300 transition"
                      >
                        {selected.phone}
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Status selector */}
                    <select
                      value={selected.status}
                      onChange={(e) =>
                        handleStatusChange(selected._id, e.target.value)
                      }
                      className="text-xs rounded-xl px-3 py-1.5 focus:outline-none transition cursor-pointer"
                      style={{
                        background: "rgba(0,212,255,0.08)",
                        border: "1px solid rgba(0,212,255,0.25)",
                        color: STATUS_CONFIG[selected.status].color,
                      }}
                    >
                      <option value="unread">অপঠিত</option>
                      <option value="read">পঠিত</option>
                      <option value="replied">উত্তর দেওয়া</option>
                    </select>
                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(selected._id)}
                      disabled={deletingId === selected._id}
                      className="p-1.5 rounded-xl text-gray-600 hover:text-red-400 transition"
                      style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      {deletingId === selected._id ? (
                        <div className="w-4 h-4 border border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="w-4 h-4"
                        >
                          <polyline points="2 4 14 4" />
                          <path d="M5 4V2h6v2" />
                          <rect x="3" y="4" width="10" height="10" rx="1" />
                          <line x1="6" y1="7" x2="6" y2="11" />
                          <line x1="10" y1="7" x2="10" y2="11" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Subject */}
                {selected.subject && (
                  <div
                    className="mb-4 px-4 py-2.5 rounded-xl"
                    style={{
                      background: "rgba(0,212,255,0.05)",
                      border: "1px solid rgba(0,212,255,0.1)",
                    }}
                  >
                    <span className="text-xs text-gray-500 uppercase tracking-wider">
                      বিষয় ·{" "}
                    </span>
                    <span className="text-sm text-gray-300">
                      {selected.subject}
                    </span>
                  </div>
                )}

                {/* Message body */}
                <div
                  className="rounded-xl p-5 mb-6 min-h-[160px]"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>

                {/* Footer meta + reply */}
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-600">
                    {formatDate(selected.createdAt)}
                  </p>
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject || "আপনার বার্তা"}`}
                    onClick={() => handleStatusChange(selected._id, "replied")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition"
                    style={{
                      background: "linear-gradient(135deg, #00b4d8, #00d4ff)",
                      color: "#020609",
                    }}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-3.5 h-3.5"
                    >
                      <polyline points="15 1 8 8 1 1" />
                      <path d="M1 1h6v14H1z" />
                    </svg>
                    Reply
                  </a>
                </div>
              </div>
            ) : (
              <div
                className="rounded-2xl flex flex-col items-center justify-center py-24 gap-4"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px dashed rgba(0,212,255,0.1)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  className="w-14 h-14 text-gray-800"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <p className="text-gray-700 text-sm">
                  একটি বার্তা নির্বাচন করুন
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
