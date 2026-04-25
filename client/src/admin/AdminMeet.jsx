import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const STATUS_COLORS = {
  pending: {
    bg: "rgba(255,200,0,0.12)",
    border: "rgba(255,200,0,0.3)",
    text: "#ffc800",
    label: "বিচারাধীন",
  },
  approved: {
    bg: "rgba(0,212,100,0.12)",
    border: "rgba(0,212,100,0.3)",
    text: "#00d464",
    label: "অনুমোদিত",
  },
  rejected: {
    bg: "rgba(255,80,80,0.12)",
    border: "rgba(255,80,80,0.3)",
    text: "#ff5050",
    label: "প্রত্যাখ্যাত",
  },
};

export default function AdminMeet() {
  const [applications, setApplications] = useState([]);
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
    const res = await fetch(`${API}/meet`);
    const data = await res.json();
    setApplications(data);
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await fetch(`${API}/meet/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchAll();
    if (selected?._id === id) setSelected((s) => ({ ...s, status }));
  };

  const deleteApp = async (id) => {
    if (!confirm("এই আবেদনটি মুছে ফেলবেন?")) return;
    await fetch(`${API}/meet/${id}`, { method: "DELETE" });
    setSelected(null);
    fetchAll();
  };

  const filtered =
    filter === "all"
      ? applications
      : applications.filter((a) => a.status === filter);

  const counts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === "pending").length,
    approved: applications.filter((a) => a.status === "approved").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  return (
    <div className="min-h-screen bg-[#04080b] text-white p-6 pt-20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@400;500;600;700&display=swap');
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
            সাক্ষাৎ আবেদন পরিচালনা
          </h1>
          <p style={{ color: "rgba(180,240,255,0.4)", fontSize: 14 }}>
            প্রফেসর মোখতার আহমাদ এর সাথে সাক্ষাতের সকল আবেদন
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { key: "all", label: "মোট আবেদন", color: "#00d4ff" },
            { key: "pending", label: "বিচারাধীন", color: "#ffc800" },
            { key: "approved", label: "অনুমোদিত", color: "#00d464" },
            { key: "rejected", label: "প্রত্যাখ্যাত", color: "#ff5050" },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setFilter(s.key)}
              className="rounded-2xl p-5 text-left transition-all duration-200"
              style={{
                background:
                  filter === s.key ? `${s.color}15` : "rgba(0,212,255,0.03)",
                border: `1px solid ${filter === s.key ? s.color + "44" : "rgba(0,212,255,0.08)"}`,
                boxShadow: filter === s.key ? `0 0 20px ${s.color}15` : "none",
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, color: s.color }}>
                {counts[s.key]}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(180,240,255,0.5)",
                  marginTop: 2,
                }}
              >
                {s.label}
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-6">
          {/* List */}
          <div
            className="flex-1 space-y-3 overflow-y-auto"
            style={{ maxHeight: "calc(100vh - 280px)" }}
          >
            {loading ? (
              [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-2xl animate-pulse"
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
                কোনো আবেদন নেই।
              </div>
            ) : (
              filtered.map((app) => {
                const sc = STATUS_COLORS[app.status] || STATUS_COLORS.pending;
                const isActive = selected?._id === app._id;
                return (
                  <motion.div
                    key={app._id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => setSelected(isActive ? null : app)}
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
                        <div className="flex items-center gap-3 mb-1">
                          <h3
                            style={{
                              fontSize: 16,
                              fontWeight: 600,
                              color: "#e0f8ff",
                            }}
                          >
                            {app.fullName}
                          </h3>
                          <span
                            className="px-2 py-0.5 rounded-full text-xs"
                            style={{
                              background: sc.bg,
                              border: `1px solid ${sc.border}`,
                              color: sc.text,
                            }}
                          >
                            {sc.label}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: 13,
                            color: "rgba(180,240,255,0.45)",
                          }}
                        >
                          {app.mobile} • {app.email}
                        </p>
                        <p
                          style={{
                            fontSize: 12,
                            color: "rgba(180,240,255,0.3)",
                            marginTop: 4,
                          }}
                        >
                          {app.reasons?.join(", ") || "—"}
                        </p>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "rgba(180,240,255,0.3)",
                          flexShrink: 0,
                        }}
                      >
                        {new Date(app.createdAt).toLocaleDateString("bn-BD")}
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
                    "linear-gradient(135deg, rgba(8,18,26,0.98), rgba(4,10,15,1))",
                  border: "1px solid rgba(0,212,255,0.15)",
                  maxHeight: "calc(100vh - 280px)",
                }}
              >
                {/* Close */}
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

                {/* Info */}
                {[
                  ["পূর্ণ নাম", selected.fullName],
                  ["মোবাইল", selected.mobile],
                  ["ইমেইল", selected.email],
                  ["ঠিকানা", selected.address],
                  ["সাক্ষাতের ধরন", selected.meetType],
                  [
                    "তারিখ",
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

                {/* Reasons */}
                <div className="mb-4">
                  <p
                    style={{
                      fontSize: 12,
                      color: "rgba(0,212,255,0.6)",
                      marginBottom: 6,
                    }}
                  >
                    আবেদনের কারণ
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.reasons?.map((r) => (
                      <span
                        key={r}
                        className="px-3 py-1 rounded-full text-xs"
                        style={{
                          background: "rgba(0,212,255,0.08)",
                          border: "1px solid rgba(0,212,255,0.2)",
                          color: "#00d4ff",
                        }}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Message */}
                {selected.message && (
                  <div className="mb-6">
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
                <div className="space-y-2 mb-4">
                  <p
                    style={{
                      fontSize: 12,
                      color: "rgba(0,212,255,0.6)",
                      marginBottom: 6,
                    }}
                  >
                    স্ট্যাটাস পরিবর্তন
                  </p>
                  <div className="flex gap-2">
                    {["pending", "approved", "rejected"].map((s) => {
                      const sc = STATUS_COLORS[s];
                      return (
                        <button
                          key={s}
                          onClick={() => updateStatus(selected._id, s)}
                          className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                          style={{
                            background:
                              selected.status === s ? sc.bg : "transparent",
                            border: `1px solid ${selected.status === s ? sc.border : "rgba(0,212,255,0.1)"}`,
                            color:
                              selected.status === s
                                ? sc.text
                                : "rgba(180,240,255,0.4)",
                            cursor: "pointer",
                          }}
                        >
                          {sc.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => deleteApp(selected._id)}
                  className="w-full py-3 rounded-xl text-sm transition-all duration-200"
                  style={{
                    background: "rgba(255,80,80,0.06)",
                    border: "1px solid rgba(255,80,80,0.2)",
                    color: "#ff5050",
                    cursor: "pointer",
                  }}
                >
                  আবেদন মুছে ফেলুন
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
