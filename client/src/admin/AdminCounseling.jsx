import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const STATUS_META = {
  pending: {
    bg: "rgba(255,200,0,0.12)",
    border: "rgba(255,200,0,0.3)",
    text: "#ffc800",
    label: "বিচারাধীন",
  },
  confirmed: {
    bg: "rgba(0,212,255,0.12)",
    border: "rgba(0,212,255,0.3)",
    text: "#00d4ff",
    label: "নিশ্চিত",
  },
  completed: {
    bg: "rgba(0,212,100,0.12)",
    border: "rgba(0,212,100,0.3)",
    text: "#00d464",
    label: "সম্পন্ন",
  },
  cancelled: {
    bg: "rgba(255,80,80,0.12)",
    border: "rgba(255,80,80,0.3)",
    text: "#ff5050",
    label: "বাতিল",
  },
};

const PKG_COLORS = {
  basic: "#00b4d8",
  standard: "#00d4ff",
  premium: "#7eeeff",
};

export default function AdminCounseling() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const res = await fetch(`${API}/counseling`);
    const data = await res.json();
    setBookings(data);
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await fetch(`${API}/counseling/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchAll();
    if (selected?._id === id) setSelected((s) => ({ ...s, status }));
  };

  const deleteBooking = async (id) => {
    if (!confirm("এই বুকিংটি মুছে ফেলবেন?")) return;
    await fetch(`${API}/counseling/${id}`, { method: "DELETE" });
    setSelected(null);
    fetchAll();
  };

  const filtered =
    filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  // Revenue calc
  const revenue = bookings
    .filter((b) => b.status === "completed")
    .reduce((sum, b) => sum + (b.package?.priceNum || 0), 0);

  return (
    <div className="min-h-screen bg-[#04080b] text-white p-6 pt-20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap');
        * { font-family: 'Anek Bangla', sans-serif; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: rgba(0,212,255,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.2); border-radius: 3px; }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: "#00d4ff",
              marginBottom: 4,
            }}
          >
            কাউন্সেলিং বুকিং পরিচালনা
          </h1>
          <p style={{ color: "rgba(180,240,255,0.4)", fontSize: 14 }}>
            সকল পরামর্শ সেশন বুকিং এক জায়গায়
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { key: "all", label: "মোট", color: "#00d4ff" },
            { key: "pending", label: "বিচারাধীন", color: "#ffc800" },
            { key: "confirmed", label: "নিশ্চিত", color: "#00d4ff" },
            { key: "completed", label: "সম্পন্ন", color: "#00d464" },
            { key: "cancelled", label: "বাতিল", color: "#ff5050" },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setFilter(s.key)}
              className="rounded-2xl p-4 text-left transition-all duration-200"
              style={{
                background:
                  filter === s.key ? `${s.color}15` : "rgba(0,212,255,0.03)",
                border: `1px solid ${filter === s.key ? s.color + "44" : "rgba(0,212,255,0.08)"}`,
              }}
            >
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: s.color,
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                {counts[s.key]}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "rgba(180,240,255,0.45)",
                  marginTop: 2,
                }}
              >
                {s.label}
              </div>
            </button>
          ))}

          {/* Revenue card */}
          <div
            className="rounded-2xl p-4"
            style={{
              background: "rgba(0,212,100,0.08)",
              border: "1px solid rgba(0,212,100,0.2)",
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#00d464",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              ৳{revenue.toLocaleString()}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "rgba(180,240,255,0.45)",
                marginTop: 2,
              }}
            >
              মোট আয়
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Booking list */}
          <div
            className="flex-1 space-y-3 overflow-y-auto"
            style={{ maxHeight: "calc(100vh - 300px)" }}
          >
            {loading ? (
              [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl animate-pulse"
                  style={{
                    background: "rgba(0,212,255,0.04)",
                    border: "1px solid rgba(0,212,255,0.06)",
                  }}
                />
              ))
            ) : filtered.length === 0 ? (
              <div
                className="text-center py-16"
                style={{ color: "rgba(180,240,255,0.3)", fontSize: 15 }}
              >
                কোনো বুকিং নেই।
              </div>
            ) : (
              filtered.map((b) => {
                const sm = STATUS_META[b.status] || STATUS_META.pending;
                const pkgColor = PKG_COLORS[b.package?.id] || "#00d4ff";
                const isActive = selected?._id === b._id;
                return (
                  <motion.div
                    key={b._id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setSelected(isActive ? null : b)}
                    className="rounded-2xl p-5 cursor-pointer transition-all duration-200"
                    style={{
                      background: isActive
                        ? "rgba(0,212,255,0.07)"
                        : "rgba(0,212,255,0.03)",
                      border: `1px solid ${isActive ? "rgba(0,212,255,0.25)" : "rgba(0,212,255,0.08)"}`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <h3
                            style={{
                              fontSize: 16,
                              fontWeight: 600,
                              color: "#e0f8ff",
                            }}
                          >
                            {b.fullName}
                          </h3>
                          <span
                            className="px-2 py-0.5 rounded-full text-xs"
                            style={{
                              background: sm.bg,
                              border: `1px solid ${sm.border}`,
                              color: sm.text,
                            }}
                          >
                            {sm.label}
                          </span>
                          {b.package?.name && (
                            <span
                              className="px-2 py-0.5 rounded-full text-xs"
                              style={{
                                background: `${pkgColor}15`,
                                border: `1px solid ${pkgColor}33`,
                                color: pkgColor,
                              }}
                            >
                              {b.package.name}
                            </span>
                          )}
                        </div>
                        <p
                          style={{
                            fontSize: 13,
                            color: "rgba(180,240,255,0.45)",
                          }}
                        >
                          {b.mobile} • {b.email}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span
                            style={{
                              fontSize: 12,
                              color: "rgba(180,240,255,0.35)",
                            }}
                          >
                            📅{" "}
                            {b.preferredDate
                              ? new Date(b.preferredDate).toLocaleDateString(
                                  "bn-BD",
                                )
                              : "—"}
                            {b.preferredTime && ` • ⏰ ${b.preferredTime}`}
                          </span>
                          <span style={{ fontSize: 12, color: pkgColor }}>
                            ৳{b.package?.priceNum?.toLocaleString() || "—"} •{" "}
                            {b.package?.duration || "—"}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "rgba(180,240,255,0.3)",
                          flexShrink: 0,
                        }}
                      >
                        {new Date(b.createdAt).toLocaleDateString("bn-BD")}
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Detail panel */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
                className="w-96 flex-shrink-0 rounded-2xl p-6 overflow-y-auto"
                style={{
                  background:
                    "linear-gradient(135deg,rgba(8,18,26,0.98),rgba(4,10,15,1))",
                  border: "1px solid rgba(0,212,255,0.15)",
                  maxHeight: "calc(100vh - 300px)",
                }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3
                    style={{ fontSize: 17, fontWeight: 700, color: "#00d4ff" }}
                  >
                    বিস্তারিত
                  </h3>
                  <button
                    onClick={() => setSelected(null)}
                    style={{
                      color: "rgba(0,212,255,0.5)",
                      fontSize: 20,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                </div>

                {/* Package highlight */}
                {selected.package?.name &&
                  (() => {
                    const pc = PKG_COLORS[selected.package.id] || "#00d4ff";
                    return (
                      <div
                        className="mb-5 p-4 rounded-2xl"
                        style={{
                          background: `${pc}12`,
                          border: `1px solid ${pc}33`,
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <span
                            style={{ fontSize: 15, fontWeight: 700, color: pc }}
                          >
                            {selected.package.name}
                          </span>
                          <span
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: 20,
                              fontWeight: 700,
                              color: "#e0f8ff",
                            }}
                          >
                            ৳{selected.package.priceNum?.toLocaleString()}
                          </span>
                        </div>
                        <span
                          style={{
                            fontSize: 13,
                            color: "rgba(180,240,255,0.45)",
                          }}
                        >
                          সেশনের মেয়াদ: {selected.package.duration}
                        </span>
                      </div>
                    );
                  })()}

                {/* Info rows */}
                {[
                  ["পূর্ণ নাম", selected.fullName],
                  ["মোবাইল", selected.mobile],
                  ["ইমেইল", selected.email],
                  ["ঠিকানা", selected.address || "—"],
                  [
                    "পছন্দের তারিখ",
                    selected.preferredDate
                      ? new Date(selected.preferredDate).toLocaleDateString(
                          "bn-BD",
                        )
                      : "—",
                  ],
                  ["পছন্দের সময়", selected.preferredTime || "—"],
                  ["সেশনের ধরন", selected.sessionMode],
                  [
                    "আবেদনের তারিখ",
                    new Date(selected.createdAt).toLocaleString("bn-BD"),
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="mb-4">
                    <p
                      style={{
                        fontSize: 12,
                        color: "rgba(0,212,255,0.6)",
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </p>
                    <p style={{ fontSize: 14, color: "#e0f8ff" }}>{value}</p>
                  </div>
                ))}

                {/* Topics */}
                {selected.topics?.length > 0 && (
                  <div className="mb-4">
                    <p
                      style={{
                        fontSize: 12,
                        color: "rgba(0,212,255,0.6)",
                        marginBottom: 6,
                      }}
                    >
                      পরামর্শের বিষয়
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selected.topics.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full text-xs"
                          style={{
                            background: "rgba(0,212,255,0.08)",
                            border: "1px solid rgba(0,212,255,0.2)",
                            color: "#00d4ff",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message */}
                {selected.message && (
                  <div className="mb-5">
                    <p
                      style={{
                        fontSize: 12,
                        color: "rgba(0,212,255,0.6)",
                        marginBottom: 4,
                      }}
                    >
                      বার্তা
                    </p>
                    <p
                      style={{
                        fontSize: 13,
                        color: "rgba(180,240,255,0.6)",
                        lineHeight: 1.7,
                        background: "rgba(0,212,255,0.04)",
                        border: "1px solid rgba(0,212,255,0.08)",
                        borderRadius: 10,
                        padding: "10px 14px",
                      }}
                    >
                      {selected.message}
                    </p>
                  </div>
                )}

                {/* Status actions */}
                <div className="mb-4">
                  <p
                    style={{
                      fontSize: 12,
                      color: "rgba(0,212,255,0.6)",
                      marginBottom: 8,
                    }}
                  >
                    স্ট্যাটাস পরিবর্তন
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(STATUS_META).map(([s, meta]) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(selected._id, s)}
                        className="py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                        style={{
                          background:
                            selected.status === s ? meta.bg : "transparent",
                          border: `1px solid ${selected.status === s ? meta.border : "rgba(0,212,255,0.1)"}`,
                          color:
                            selected.status === s
                              ? meta.text
                              : "rgba(180,240,255,0.4)",
                          cursor: "pointer",
                        }}
                      >
                        {meta.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => deleteBooking(selected._id)}
                  className="w-full py-3 rounded-xl text-sm transition-all duration-200"
                  style={{
                    background: "rgba(255,80,80,0.06)",
                    border: "1px solid rgba(255,80,80,0.2)",
                    color: "#ff5050",
                    cursor: "pointer",
                  }}
                >
                  বুকিং মুছে ফেলুন
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
