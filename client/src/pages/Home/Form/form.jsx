import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const REASONS = [
  "ফাউন্ডেশনের মেম্বারশিপ গ্রহণ",
  "প্রজেক্ট বাস্তবায়নে অংশগ্রহণ",
  "ফাউন্ডেশনে আর্থিক অনুদান",
  "শিক্ষা ভাবনা, পরামর্শ ও অভিজ্ঞতা শেয়ারিং",
  "মতবিনিময় বা সৌজন্য সাক্ষাৎ",
];

const MEET_TYPES = ["ফাউন্ডেশন অফিসে সরাসরি", "অনলাইন মিটিং", "অন্যান্য"];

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
  transition: "border-color 0.2s, box-shadow 0.2s",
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

export default function Form() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    reasons: [],
    meetType: "ফাউন্ডেশন অফিসে সরাসরি",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const toggleReason = (r) => {
    set(
      "reasons",
      form.reasons.includes(r)
        ? form.reasons.filter((x) => x !== r)
        : [...form.reasons, r],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.mobile || !form.email || !form.address) {
      setError("অনুগ্রহ করে সকল আবশ্যিক তথ্য পূরণ করুন।");
      return;
    }
    if (form.reasons.length === 0) {
      setError("অনুগ্রহ করে আবেদনের কারণ নির্বাচন করুন।");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/meet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("সাবমিট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  const focusStyle = {
    borderColor: "rgba(0,212,255,0.5)",
    boxShadow: "0 0 0 3px rgba(0,212,255,0.08)",
  };

  return (
    <div
      className="min-h-screen w-full relative overflow-hidden py-12 pt-20 px-4"
      style={{ background: "#04080b" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap');
        .form-input:focus { border-color: rgba(0,212,255,0.5) !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.08) !important; }
        .form-input::placeholder { color: rgba(180,240,255,0.25); }
        .form-input option { background: #04080b; color: #e0f8ff; }
        .checkbox-custom:checked { accent-color: #00d4ff; }
      `}</style>

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="form-pat"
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
          <rect width="100%" height="100%" fill="url(#form-pat)" />
        </svg>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff44] to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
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
              আবেদন ফর্ম
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00d4ff]" />
          </div>
          <h1
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(20px, 4vw, 32px)",
              fontWeight: 700,
              color: "#e0f8ff",
              textShadow: "0 0 30px rgba(0,212,255,0.2)",
              marginBottom: 8,
            }}
          >
            প্রফেসর মোখতার আহমাদ এর সাথে সাক্ষাৎ
          </h1>
          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 14,
              color: "rgba(180,240,255,0.45)",
              lineHeight: 1.8,
              maxWidth: 580,
              margin: "0 auto",
            }}
          >
            ফাউন্ডেশনের মেম্বারশিপ নিতে চান বা কোনো প্রজেক্টে অংশগ্রহণ করতে চান
            বা আর্থিকভাবে অবদান রাখতে চান, তাদের জন্য এটি একটি সুবর্ণ সুযোগ।
            আগ্রহী সুহৃদদের নিচের ফর্মটি পূরণের আহবান জানানো হচ্ছে।
          </p>
          {/* Cyan divider */}
          <div
            className="mt-4 h-0.5 w-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, #00d4ff, transparent)",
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
                আবেদন সফলভাবে সাবমিট হয়েছে!
              </h2>
              <p
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 15,
                  color: "rgba(180,240,255,0.5)",
                }}
              >
                আপনার আবেদন পর্যালোচনা করে যোগাযোগ করা হবে ইন-শা-আল্লাহ।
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
              transition={{ duration: 0.7, delay: 0.1 }}
              onSubmit={handleSubmit}
              className="rounded-3xl p-8 lg:p-10 space-y-8"
              style={{
                background:
                  "linear-gradient(135deg, rgba(8,18,26,0.98) 0%, rgba(4,10,15,1) 100%)",
                border: "1px solid rgba(0,212,255,0.12)",
                boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
              }}
            >
              {/* Row 1 — Name + Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="পূর্ণ নাম" required>
                  <input
                    className="form-input"
                    style={inputStyle}
                    placeholder="আপনার নাম"
                    value={form.fullName}
                    onChange={(e) => set("fullName", e.target.value)}
                    required
                  />
                </Field>
                <Field label="মোবাইল নাম্বার" required>
                  <input
                    className="form-input"
                    style={inputStyle}
                    placeholder="01XXXXXXXXX"
                    value={form.mobile}
                    onChange={(e) => set("mobile", e.target.value)}
                    required
                  />
                </Field>
              </div>

              {/* Row 2 — Email + Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="ইমেইল" required>
                  <input
                    className="form-input"
                    style={inputStyle}
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    required
                  />
                </Field>
                <Field label="ঠিকানা" required>
                  <input
                    className="form-input"
                    style={inputStyle}
                    placeholder="স্থায়ী ও বর্তমান ঠিকানা বিস্তারিত লিখুন"
                    value={form.address}
                    onChange={(e) => set("address", e.target.value)}
                    required
                  />
                </Field>
              </div>

              {/* Row 3 — Reasons + Meet type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="আবেদনের কারণ" required>
                  <div
                    className="rounded-xl p-4 space-y-3"
                    style={{
                      background: "rgba(0,212,255,0.03)",
                      border: "1px solid rgba(0,212,255,0.12)",
                    }}
                  >
                    {REASONS.map((r) => (
                      <label
                        key={r}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <div
                          onClick={() => toggleReason(r)}
                          className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-all duration-200"
                          style={{
                            background: form.reasons.includes(r)
                              ? "rgba(0,212,255,0.2)"
                              : "transparent",
                            border: form.reasons.includes(r)
                              ? "2px solid #00d4ff"
                              : "2px solid rgba(0,212,255,0.25)",
                            cursor: "pointer",
                          }}
                        >
                          {form.reasons.includes(r) && (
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
                          onClick={() => toggleReason(r)}
                          style={{
                            fontFamily: "'Anek Bangla', sans-serif",
                            fontSize: 14,
                            color: form.reasons.includes(r)
                              ? "#e0f8ff"
                              : "rgba(180,240,255,0.5)",
                            cursor: "pointer",
                            transition: "color 0.2s",
                          }}
                        >
                          {r}
                        </span>
                      </label>
                    ))}
                  </div>
                </Field>

                <Field label="সাক্ষাতের ধরন">
                  <select
                    className="form-input"
                    style={{ ...inputStyle, cursor: "pointer" }}
                    value={form.meetType}
                    onChange={(e) => set("meetType", e.target.value)}
                  >
                    {MEET_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Message */}
              <Field label="সংক্ষেপে আপনার সাক্ষাৎ এবং উদ্দেশ্য">
                <textarea
                  className="form-input"
                  style={{ ...inputStyle, minHeight: 140, resize: "vertical" }}
                  placeholder="আপনার পরিচয়সহ কেন যুক্ত হতে চান, কিভাবে অবদান রাখতে চান তা লিখুন..."
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  rows={5}
                />
              </Field>

              {/* Error */}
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

              {/* Submit */}
              <div className="flex justify-center pt-2">
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative overflow-hidden px-12 py-4 rounded-2xl font-bold"
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 16,
                    background: submitting
                      ? "rgba(0,212,255,0.3)"
                      : "linear-gradient(135deg, #00b4d8, #00d4ff)",
                    color: "#04080b",
                    border: "none",
                    cursor: submitting ? "not-allowed" : "pointer",
                    letterSpacing: "0.03em",
                    boxShadow: "0 8px 30px rgba(0,212,255,0.25)",
                  }}
                >
                  {submitting ? "সাবমিট হচ্ছে..." : "আবেদন সাবমিট করুন"}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
