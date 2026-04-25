import { useState, useEffect } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [copied, setCopied] = useState(false);
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/newsletter`);
      const data = await res.json();
      setSubscribers(data.data || []);
    } catch {
      setSubscribers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribe = async (email) => {
    if (!confirm(`Unsubscribe ${email}?`)) return;
    setDeletingId(email);
    try {
      await fetch(`${API}/newsletter/${encodeURIComponent(email)}`, {
        method: "DELETE",
      });
      setSubscribers((prev) => prev.filter((s) => s.email !== email));
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyAll = () => {
    const emails = filtered.map((s) => s.email).join(", ");
    navigator.clipboard.writeText(emails);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filtered = subscribers.filter((s) =>
    s.email.toLowerCase().includes(search.toLowerCase()),
  );

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              Newsletter Subscribers
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {subscribers.length} active subscriber
              {subscribers.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={handleCopyAll}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 rounded-xl text-sm transition"
          >
            {copied ? (
              <>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4 text-green-400"
                >
                  <polyline points="3 8 6 11 13 4" />
                </svg>
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="w-4 h-4"
                >
                  <rect x="5" y="5" width="9" height="9" rx="1.5" />
                  <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
                </svg>
                Copy All Emails
              </>
            )}
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="w-full bg-gray-900 border border-blue-900 rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition"
            placeholder="Search by email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
            >
              ✕
            </button>
          )}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            {
              label: "Total",
              value: subscribers.length,
              color: "text-blue-400",
            },
            {
              label: "Showing",
              value: filtered.length,
              color: "text-cyan-400",
            },
            {
              label: "This Month",
              value: subscribers.filter((s) => {
                if (!s.subscribedAt) return false;
                const d = new Date(s.subscribedAt);
                const now = new Date();
                return (
                  d.getMonth() === now.getMonth() &&
                  d.getFullYear() === now.getFullYear()
                );
              }).length,
              color: "text-green-400",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-900 border border-blue-900 rounded-xl px-4 py-3 text-center"
            >
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-gray-900 border border-blue-900 rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 px-5 py-3 border-b border-blue-900/50 bg-blue-950/30">
            <span className="col-span-1 text-gray-500 text-xs font-semibold uppercase tracking-wider">
              #
            </span>
            <span className="col-span-7 text-gray-500 text-xs font-semibold uppercase tracking-wider">
              Email
            </span>
            <span className="col-span-3 text-gray-500 text-xs font-semibold uppercase tracking-wider">
              Subscribed
            </span>
            <span className="col-span-1" />
          </div>

          {/* Rows */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="w-10 h-10 text-gray-700"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <p className="text-gray-600 text-sm">
                {search
                  ? "No subscribers match your search."
                  : "No subscribers yet."}
              </p>
            </div>
          ) : (
            filtered.map((sub, i) => (
              <div
                key={sub.email}
                className="grid grid-cols-12 items-center px-5 py-3.5 border-b border-blue-900/30 last:border-0 hover:bg-blue-950/20 transition group"
              >
                <span className="col-span-1 text-gray-600 text-sm">
                  {i + 1}
                </span>
                <span className="col-span-7 text-sm text-white font-mono truncate pr-2">
                  {sub.email}
                </span>
                <span className="col-span-3 text-gray-500 text-xs">
                  {formatDate(sub.subscribedAt)}
                </span>
                <div className="col-span-1 flex justify-end">
                  <button
                    onClick={() => handleUnsubscribe(sub.email)}
                    disabled={deletingId === sub.email}
                    className="text-gray-700 hover:text-red-400 transition opacity-0 group-hover:opacity-100 disabled:opacity-50"
                    title="Unsubscribe"
                  >
                    {deletingId === sub.email ? (
                      <div className="w-4 h-4 border border-red-400 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-4 h-4"
                      >
                        <line x1="3" y1="3" x2="13" y2="13" />
                        <line x1="13" y1="3" x2="3" y2="13" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Refresh */}
        <div className="flex justify-end mt-4">
          <button
            onClick={fetchSubscribers}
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
      </div>
    </div>
  );
}
