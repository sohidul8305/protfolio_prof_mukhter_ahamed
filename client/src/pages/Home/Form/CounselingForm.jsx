import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router";
import { COUNSELING_PACKAGES } from "../Counseling/counseling";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TOPICS = [
  "পারিবারিক সমস্যা",
  "বৈবাহিক পরামর্শ",
  "সন্তান লালন-পালন",
  "আত্মিক ও মানসিক সমস্যা",
  "ক্যারিয়ার ও শিক্ষা পরিকল্পনা",
  "ব্যবসায়িক পরামর্শ",
  "ধর্মীয় প্রশ্ন ও সমাধান",
  "অন্যান্য",
];

const SESSION_MODES = ["অনলাইন (Zoom/Google Meet)", "সরাসরি (অফিসে)"];

const inputStyle = {
  width: "100%",
  background: "rgba(0,212,255,0.04)",
  border: "1px solid rgba(0,212,255,0.15)",
  borderRadius: 12,
  padding: "14px 18px",
  color: "#e0f8ff",
  fontFamily: "'Anek Bangla', sans-serif",
  fontSize: 15,
  outline: "none",
};

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        style={{
          fontFamily: "'Anek Bangla', sans-serif",
          fontSize: 14,
          color: "rgba(0,212,255,0.8)",
          fontWeight: 600,
        }}
      >
        {label} {required && <span style={{ color: "#ff5555" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function CounselingForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const rawPkg = location.state?.package || COUNSELING_PACKAGES[1];
  const { icon, ...preselected } = rawPkg;

  const [selectedPkg, setSelectedPkg] = useState(preselected);
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    sessionMode: SESSION_MODES[0],
    topics: [],
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const toggleTopic = (t) =>
    set(
      "topics",
      form.topics.includes(t)
        ? form.topics.filter((x) => x !== t)
        : [...form.topics, t],
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.mobile || !form.email || !form.preferredDate) {
      setError("অনুগ্রহ করে সকল আবশ্যিক তথ্য পূরণ করুন।");
      return;
    }
    if (form.topics.length === 0) {
      setError("অনুগ্রহ করে পরামর্শের বিষয় নির্বাচন করুন।");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/counseling`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          package: {
            id: selectedPkg.id,
            name: selectedPkg.name,
            duration: selectedPkg.duration,
            price: selectedPkg.price,
            priceNum: selectedPkg.priceNum,
          },
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("সাবমিট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-hidden py-12 md:pt-20 px-4"
      style={{ background: "#04080b" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap');
        .cf-input:focus { border-color: rgba(0,212,255,0.5) !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.08) !important; }
        .cf-input::placeholder { color: rgba(180,240,255,0.25); }
        .cf-input option { background: #04080b; color: #e0f8ff; }
      `}</style>

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="cf-pat"
              width="70"
              height="70"
              patternUnits="userSpaceOnUse"
            >
              <polygon
                points="35,5 41,22 59,22 45,33 50,51 35,40 20,51 25,33 11,22 29,22"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cf-pat)" />
        </svg>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff44] to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00d4ff]" />
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 12,
                color: "#00d4ff",
                letterSpacing: "0.2em",
              }}
            >
              কাউন্সেলিং বুকিং
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00d4ff]" />
          </div>
          <h1
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(20px,4vw,32px)",
              fontWeight: 700,
              color: "#e0f8ff",
              marginBottom: 8,
            }}
          >
            পরামর্শ সেশন বুক করুন
          </h1>
          <div
            className="mt-4 h-0.5 w-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg,transparent,#00d4ff,transparent)",
            }}
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 rounded-3xl"
              style={{
                background: "rgba(0,212,255,0.04)",
                border: "1px solid rgba(0,212,255,0.15)",
              }}
            >
              <div
                className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "2px solid rgba(0,212,255,0.3)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  className="w-9 h-9"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#00d4ff",
                  marginBottom: 8,
                }}
              >
                বুকিং সফলভাবে সম্পন্ন হয়েছে!
              </h2>
              <p
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 15,
                  color: "rgba(180,240,255,0.5)",
                }}
              >
                আপনার বুকিং নিশ্চিত করে শীঘ্রই যোগাযোগ করা হবে ইন-শা-আল্লাহ।
              </p>
              <button
                onClick={() => navigate("/")}
                className="mt-8 px-8 py-3 rounded-xl"
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00d4ff",
                  cursor: "pointer",
                  fontSize: 15,
                }}
              >
                হোমে ফিরুন
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="rounded-3xl p-8 lg:p-10 space-y-8"
              style={{
                background:
                  "linear-gradient(135deg,rgba(8,18,26,0.98),rgba(4,10,15,1))",
                border: "1px solid rgba(0,212,255,0.12)",
                boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
              }}
            >
              {/* Package selector */}
              <div>
                <p
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 14,
                    color: "rgba(0,212,255,0.8)",
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  প্যাকেজ নির্বাচন করুন{" "}
                  <span style={{ color: "#ff5555" }}>*</span>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {COUNSELING_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg)}
                      className="p-4 rounded-2xl text-left transition-all duration-200"
                      style={{
                        background:
                          selectedPkg.id === pkg.id
                            ? `${pkg.color}18`
                            : "rgba(0,212,255,0.03)",
                        border: `1px solid ${selectedPkg.id === pkg.id ? pkg.color + "55" : "rgba(0,212,255,0.1)"}`,
                        cursor: "pointer",
                        boxShadow:
                          selectedPkg.id === pkg.id
                            ? `0 0 20px ${pkg.color}15`
                            : "none",
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span
                          style={{
                            fontFamily: "'Anek Bangla', sans-serif",
                            fontSize: 14,
                            fontWeight: 700,
                            color:
                              selectedPkg.id === pkg.id
                                ? "#e0f8ff"
                                : "rgba(180,240,255,0.5)",
                          }}
                        >
                          {pkg.name}
                        </span>
                        {selectedPkg.id === pkg.id && (
                          <svg
                            viewBox="0 0 16 16"
                            className="w-4 h-4 flex-shrink-0"
                          >
                            <circle
                              cx="8"
                              cy="8"
                              r="7"
                              fill={`${pkg.color}30`}
                              stroke={pkg.color}
                              strokeWidth="1"
                            />
                            <polyline
                              points="5 8 7 10 11 6"
                              stroke={pkg.color}
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              fill="none"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: 20,
                            fontWeight: 700,
                            color: pkg.color,
                          }}
                        >
                          {pkg.price}
                        </span>
                        <span
                          style={{
                            fontFamily: "'Anek Bangla', sans-serif",
                            fontSize: 12,
                            color: "rgba(180,240,255,0.4)",
                          }}
                        >
                          • {pkg.duration}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected package summary */}
              <div
                className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  background: `${selectedPkg.color}0d`,
                  border: `1px solid ${selectedPkg.color}33`,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={selectedPkg.color}
                  strokeWidth="1.8"
                  className="w-5 h-5 flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 14,
                    color: "rgba(180,240,255,0.7)",
                  }}
                >
                  নির্বাচিত:{" "}
                  <strong style={{ color: selectedPkg.color }}>
                    {selectedPkg.name}
                  </strong>{" "}
                  —{" "}
                  <strong style={{ color: "#e0f8ff" }}>
                    {selectedPkg.price}
                  </strong>{" "}
                  / {selectedPkg.duration}
                </span>
              </div>

              {/* Name + Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="পূর্ণ নাম" required>
                  <input
                    className="cf-input"
                    style={inputStyle}
                    placeholder="আপনার নাম"
                    value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    required
                  />
                </Field>
                <Field label="মোবাইল নাম্বার" required>
                  <input
                    className="cf-input"
                    style={inputStyle}
                    placeholder="01XXXXXXXXX"
                    value={form.mobile}
                    onChange={(e) => set("mobile", e.target.value)}
                    required
                  />
                </Field>
              </div>

              {/* Email + Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="ইমেইল" required>
                  <input
                    className="cf-input"
                    style={inputStyle}
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    required
                  />
                </Field>
                <Field label="ঠিকানা">
                  <input
                    className="cf-input"
                    style={inputStyle}
                    placeholder="আপনার ঠিকানা"
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                  />
                </Field>
              </div>

              {/* Preferred Date + Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="পছন্দের তারিখ" required>
                  <input
                    className="cf-input"
                    style={inputStyle}
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => set("preferredDate", e.target.value)}
                    required
                    min={new Date().toISOString().split("T")[0]}
                  />
                </Field>
                <Field label="পছন্দের সময়">
                  <input
                    className="cf-input"
                    style={inputStyle}
                    type="time"
                    value={form.preferredTime}
                    onChange={(e) => set("preferredTime", e.target.value)}
                  />
                </Field>
              </div>

              {/* Session mode */}
              <Field label="সেশনের ধরন">
                <select
                  className="cf-input"
                  style={{ ...inputStyle, cursor: "pointer" }}
                  value={form.sessionMode}
                  onChange={(e) => set("sessionMode", e.target.value)}
                >
                  {SESSION_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </Field>

              {/* Topics */}
              <Field label="পরামর্শের বিষয়" required>
                <div
                  className="rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
                  style={{
                    background: "rgba(0,212,255,0.03)",
                    border: "1px solid rgba(0,212,255,0.12)",
                  }}
                >
                  {TOPICS.map((t) => (
                    <label
                      key={t}
                      className="flex items-center gap-3 cursor-pointer"
                      onClick={() => toggleTopic(t)}
                    >
                      <div
                        className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-all duration-200"
                        style={{
                          background: form.topics.includes(t)
                            ? "rgba(0,212,255,0.2)"
                            : "transparent",
                          border: form.topics.includes(t)
                            ? "2px solid #00d4ff"
                            : "2px solid rgba(0,212,255,0.25)",
                          cursor: "pointer",
                        }}
                      >
                        {form.topics.includes(t) && (
                          <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            className="w-3 h-3"
                          >
                            <polyline
                              points="2 6 5 9 10 3"
                              stroke="#00d4ff"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>
                      <span
                        style={{
                          fontFamily: "'Anek Bangla', sans-serif",
                          fontSize: 14,
                          color: form.topics.includes(t)
                            ? "#e0f8ff"
                            : "rgba(180,240,255,0.5)",
                          cursor: "pointer",
                        }}
                      >
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </Field>

              {/* Message */}
              <Field label="অতিরিক্ত বার্তা">
                <textarea
                  className="cf-input"
                  style={{ ...inputStyle, minHeight: 110, resize: "vertical" }}
                  placeholder="আপনার সমস্যা বা প্রশ্ন সংক্ষেপে লিখুন..."
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  rows={4}
                />
              </Field>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    color: "#ff6b6b",
                    fontSize: 14,
                    textAlign: "center",
                  }}
                >
                  {error}
                </motion.p>
              )}

              <div className="flex justify-center pt-2">
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-12 py-4 rounded-2xl font-bold"
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 16,
                    background: submitting
                      ? "rgba(0,212,255,0.3)"
                      : "linear-gradient(135deg,#00b4d8,#00d4ff)",
                    color: "#04080b",
                    border: "none",
                    cursor: submitting ? "not-allowed" : "pointer",
                    boxShadow: "0 8px 30px rgba(0,212,255,0.25)",
                  }}
                >
                  {submitting ? "বুক হচ্ছে..." : "বুকিং নিশ্চিত করুন"}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
