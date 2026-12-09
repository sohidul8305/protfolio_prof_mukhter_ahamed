import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const API = import.meta.env.VITE_API_URL || "http://localhost:3030/api";
import img from "../assets/muradshek.png";

/* ─────────────────────────────────────────────
   ডেটা — About Me ফাইল থেকে
   ───────────────────────────────────────────── */

const RESPONSIBILITIES = [
  {
    title: "Media Department Management",
    titleBn: "মিডিয়া বিভাগ পরিচালনা",
    desc: "মিডিয়া বিভাগের সামগ্রিক কার্যক্রম পরিচালনা, কাজের পরিকল্পনা, টিম সমন্বয় এবং বিভিন্ন প্রজেক্টের বাস্তবায়ন তদারকি করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Media Planning & Direction",
    titleBn: "মিডিয়া পরিকল্পনা ও নির্দেশনা",
    desc: "বিভিন্ন অনুষ্ঠান, প্রোগ্রাম, সফর ও বিশেষ আয়োজনের মিডিয়া পরিকল্পনা তৈরি এবং প্রয়োজন অনুযায়ী মিডিয়া কার্যক্রম পরিচালনা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: "Video Production & Editing",
    titleBn: "ভিডিও প্রোডাকশন ও এডিটিং",
    desc: "ভিডিওগ্রাফি, ভিডিও এডিটিং, কালার গ্রেডিং, অডিও এডিটিং এবং প্রয়োজনীয় ভিজ্যুয়াল কনটেন্ট তৈরির কাজ করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <path d="M15 10l4.55-2.28A1 1 0 0 1 21 8.62v6.76a1 1 0 0 1-1.45.9L15 14" />
        <rect x="3" y="6" width="12" height="12" rx="2" />
      </svg>
    ),
  },
  {
    title: "Graphic Design & Visual Communication",
    titleBn: "গ্রাফিক ডিজাইন ও ভিজ্যুয়াল কমিউনিকেশন",
    desc: "বিভিন্ন প্রোগ্রাম, শিক্ষামূলক উদ্যোগ ও ডিজিটাল প্রচারণার জন্য পোস্টার, থাম্বনেইল, ব্যানার এবং অন্যান্য গ্রাফিক ডিজাইন তৈরি ও তদারকি করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <circle cx="13.5" cy="6.5" r="2.5" />
        <path d="M17 21l-5-5-3 3-4-4-2 2v3h14z" />
        <path d="M3 3h18v18H3z" />
      </svg>
    ),
  },
  {
    title: "Digital Media Management",
    titleBn: "ডিজিটাল মিডিয়া ম্যানেজমেন্ট",
    desc: "YouTube, Facebook-সহ বিভিন্ন ডিজিটাল প্ল্যাটফর্মে কনটেন্ট পরিকল্পনা, প্রকাশ, প্রচারণা এবং সামগ্রিক মিডিয়া কার্যক্রম পরিচালনা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Personal Assistance & Coordination",
    titleBn: "ব্যক্তিগত সহায়তা ও সমন্বয়",
    desc: "প্রফেসর মোখতার আহমাদ স্যারের ব্যক্তিগত সহকারী হিসেবে তাঁর বিভিন্ন পেশাগত কার্যক্রম, সফর, অনুষ্ঠান, যোগাযোগ এবং প্রয়োজনীয় কাজের সমন্বয়ে সহযোগিতা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const SKILLS = [
  "Media Management & Leadership",
  "Video Production & Direction",
  "Professional Video Editing",
  "Graphic Design & Visual Communication",
  "Photography & Videography",
  "Social Media Management",
  "Content Planning & Development",
  "Event & Program Coordination",
  "Digital Media Strategy",
];

const STATS = [
  { value: "6+", label: "পেশাগত দায়িত্ব" },
  { value: "9", label: "দক্ষতার ক্ষেত্র" },
  { value: "24/7", label: "সহযোগিতা" },
  { value: "100%", label: "নিবেদন" },
];

/* ─────────────────────────────────────────────
   কম্পোনেন্ট
   ───────────────────────────────────────────── */

export default function PersonalAssistant() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const starRef = useRef(null);
  const topLineRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    gsap.to(topLineRef.current, {
      backgroundPosition: "200% center",
      duration: 4,
      repeat: -1,
      ease: "none",
    });
    gsap.to(starRef.current, {
      rotate: 360,
      duration: 40,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    try {
      const res = await fetch(`${API}/personal-assistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: "#020609" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap');

        .pa-heading {
          font-family: 'Anek Bangla', sans-serif;
          color: #e0f8ff;
          letter-spacing: -0.01em;
        }
        .pa-muted {
          font-family: 'Anek Bangla', sans-serif;
          color: rgba(180,240,255,0.45);
        }
        .pa-accent {
          font-family: 'Anek Bangla', sans-serif;
          color: #00d4ff;
        }

        .pa-card {
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .pa-card:hover {
          transform: translateY(-6px);
          border-color: rgba(0,212,255,0.4) !important;
          box-shadow: 0 20px 50px rgba(0,212,255,0.12) !important;
        }

        .pa-skill {
          transition: all 0.25s ease;
          cursor: default;
        }
        .pa-skill:hover {
          transform: translateY(-3px);
          border-color: rgba(0,212,255,0.5) !important;
          background: rgba(0,212,255,0.1) !important;
          color: #e0f8ff !important;
          box-shadow: 0 8px 24px rgba(0,212,255,0.15);
        }

        .pa-input {
          transition: border-color 0.25s, box-shadow 0.25s;
          font-family: 'Anek Bangla', sans-serif;
        }
        .pa-input::placeholder { color: rgba(180,240,255,0.25); }
        .pa-input:focus {
          outline: none;
          border-color: rgba(0,212,255,0.5) !important;
          box-shadow: 0 0 0 3px rgba(0,212,255,0.09);
        }

        .pa-btn {
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .pa-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(0,212,255,0.35) !important; }
        .pa-btn:active { transform: translateY(0); }

        @keyframes pa-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .pa-shimmer {
          background: linear-gradient(90deg,
            rgba(0,212,255,0) 0%,
            rgba(0,212,255,0.6) 50%,
            rgba(0,212,255,0) 100%);
          background-size: 200% auto;
          animation: pa-shimmer 4s linear infinite;
        }

        .pa-quote {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
        }

        /* Avatar Animation */
        @keyframes spin-slow {
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* ── BG pattern (ফুটারের মতো) ── */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="pa-star"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <polygon
                points="32,4 37,20 54,20 41,30 46,47 32,37 18,47 23,30 10,20 27,20"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="0.7"
              />
              <circle cx="0" cy="0" r="1" fill="#00d4ff" opacity="0.5" />
              <circle cx="64" cy="0" r="1" fill="#00d4ff" opacity="0.5" />
              <circle cx="0" cy="64" r="1" fill="#00d4ff" opacity="0.5" />
              <circle cx="64" cy="64" r="1" fill="#00d4ff" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pa-star)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(0,212,255,0.07)_0%,transparent_70%)]" />
        <div
          ref={starRef}
          className="absolute -top-32 -right-32 w-[420px] h-[420px] opacity-[0.04]"
        >
          <svg viewBox="0 0 300 300">
            <circle
              cx="150"
              cy="150"
              r="140"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.8"
              strokeDasharray="6 5"
            />
            <polygon
              points="150,20 168,78 230,78 182,114 200,173 150,138 100,173 118,114 70,78 132,78"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.8"
            />
          </svg>
        </div>
      </div>

      {/* ── Shimmer top border ── */}
      <div
        ref={topLineRef}
        className="pa-shimmer h-[2px] w-full relative z-10"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        {/* ══════════════════════════════════════
            HERO — পরিচিতি
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: "rgba(0,212,255,0.06)",
              border: "1px solid rgba(0,212,255,0.2)",
            }}
          >
            <svg viewBox="0 0 32 32" className="w-4 h-4">
              <polygon
                points="16,2 19,11 28,11 21,17 24,26 16,20 8,26 11,17 4,11 13,11"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="1.5"
              />
            </svg>
            <span className="pa-accent text-xs tracking-[0.2em] font-semibold">
              পার্সোনাল অ্যাসিস্ট্যান্ট
            </span>
          </div>

          {/* ⬇️ আপনার ইমেজ এখানে যুক্ত করা হয়েছে ⬇️ */}
          <div className="flex justify-center mb-6">
            <div className="relative group flex items-center justify-center">
              {/* Rotating dashed ring */}
              <div
                className="absolute rounded-full pointer-events-none"
                style={{
                  inset: "-12px",
                  border: "1px dashed rgba(0,212,255,0.35)",
                  animation: "spin-slow 15s linear infinite",
                }}
              />

              {/* Glowing border and Image wrapper */}
              <div
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden relative z-10 p-[3px]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,212,255,0.8), rgba(0,180,216,0.2))",
                  boxShadow: "0 0 40px rgba(0,212,255,0.3)",
                }}
              >
                <img
                  src={img}
                  alt="Murad Sheikh"
                  className="w-full h-full object-cover rounded-full"
                  style={{
                    border: "2px solid #020609", // Creates a gap between image and glowing border
                  }}
                />
              </div>
            </div>
          </div>
          {/* ⬆️ ইমেজ সেকশন শেষ ⬆️ */}

          <h1 className="pa-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-3 px-2">
            মুরাদ শেখ
          </h1>

          <p className="pa-accent text-sm sm:text-base font-semibold tracking-wide mb-4 px-2">
            Media Director &nbsp;•&nbsp; Personal Assistant to Professor Mokhter
            Ahmad
          </p>

          <p className="pa-muted text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed px-4">
            আমি মুরাদ শেখ — একজন মিডিয়া প্রফেশনাল, ভিডিও এডিটর, গ্রাফিক
            ডিজাইনার এবং মিডিয়া পরিচালক। বর্তমানে প্রফেসর মোখতার আহমাদ স্যারের
            মিডিয়া ডিপার্টমেন্টের পরিচালক এবং তাঁর ব্যক্তিগত সহকারী হিসেবে
            দায়িত্ব পালন করছি।
          </p>
        </motion.div>

        {/* ══════════════════════════════════════
            STATS
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-20"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="rounded-2xl p-5 text-center"
              style={{
                background: "rgba(0,212,255,0.04)",
                border: "1px solid rgba(0,212,255,0.12)",
              }}
            >
              <div
                className="text-2xl sm:text-3xl font-bold mb-1"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#00d4ff",
                }}
              >
                {s.value}
              </div>
              <div className="pa-muted text-xs sm:text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ══════════════════════════════════════
            ABOUT / BIO
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl p-6 sm:p-10 mb-20"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(0,180,216,0.02) 100%)",
            border: "1px solid rgba(0,212,255,0.15)",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8" style={{ background: "#00d4ff" }} />
            <p className="pa-accent text-xs tracking-[0.25em] font-semibold">
              পরিচিতি
            </p>
          </div>
          <h2 className="pa-heading text-2xl sm:text-3xl font-bold mb-4">
            আমার সম্পর্কে
          </h2>
          <div className="space-y-4">
            <p className="pa-muted text-sm sm:text-base leading-relaxed">
              মিডিয়া, সৃজনশীলতা ও ডিজিটাল কনটেন্ট নির্মাণের প্রতি আগ্রহ থেকেই
              আমার এই পেশাগত পথচলা। পরিকল্পনা থেকে শুরু করে কনটেন্ট প্রোডাকশন,
              ভিডিওগ্রাফি, ভিডিও এডিটিং এবং ডিজিটাল প্ল্যাটফর্মে কনটেন্ট প্রকাশ
              পর্যন্ত বিভিন্ন কাজে আমি সক্রিয়ভাবে যুক্ত।
            </p>
            <p className="pa-muted text-sm sm:text-base leading-relaxed">
              প্রফেসর মোখতার আহমাদ স্যারের সাথে মিডিয়া বিভাগের নেতৃত্ব দেওয়া
              এবং তাঁর ব্যক্তিগত সহকারী হিসেবে কাজ করার সুযোগ আমার জন্য একটি
              বিশেষ দায়িত্ব ও সম্মানের বিষয়।
            </p>
          </div>
        </motion.div>

        {/* ══════════════════════════════════════
            PROFESSIONAL RESPONSIBILITIES
            ══════════════════════════════════════ */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <p className="pa-accent text-xs tracking-[0.25em] font-semibold mb-3">
              পেশাগত দায়িত্ব
            </p>
            <h2 className="pa-heading text-2xl sm:text-3xl font-bold">
              Professional Responsibilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {RESPONSIBILITIES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="pa-card rounded-2xl p-6 relative overflow-hidden h-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(0,180,216,0.02) 100%)",
                  border: "1px solid rgba(0,212,255,0.15)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 flex-shrink-0"
                  style={{
                    background: "rgba(0,212,255,0.1)",
                    border: "1px solid rgba(0,212,255,0.25)",
                    color: "#00d4ff",
                  }}
                >
                  {r.icon}
                </div>
                <h3 className="pa-heading text-base sm:text-lg font-bold mb-1">
                  {r.title}
                </h3>
                <p className="pa-accent text-xs font-semibold mb-3 opacity-80">
                  {r.titleBn}
                </p>
                <p className="pa-muted text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            SKILLS & EXPERTISE
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <p className="pa-accent text-xs tracking-[0.25em] font-semibold mb-3">
              দক্ষতা
            </p>
            <h2 className="pa-heading text-2xl sm:text-3xl font-bold">
              Skills & Expertise
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="pa-skill px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium"
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.18)",
                  color: "rgba(180,240,255,0.7)",
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ══════════════════════════════════════
            VISION
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-12 mb-20 relative overflow-hidden text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(0,180,216,0.03) 100%)",
            border: "1px solid rgba(0,212,255,0.2)",
            boxShadow: "0 0 60px rgba(0,212,255,0.08)",
          }}
        >
          {/* Decorative quote mark */}
          <div
            className="pa-quote absolute top-4 left-6 opacity-20 select-none"
            style={{ fontSize: 80, color: "#00d4ff", lineHeight: 1 }}
          >
            "
          </div>

          <p className="pa-accent text-xs tracking-[0.25em] font-semibold mb-4 relative z-10">
            আমার লক্ষ্য
          </p>
          <h2 className="pa-heading text-2xl sm:text-3xl font-bold mb-5 relative z-10">
            My Vision
          </h2>

          <p
            className="text-sm sm:text-base lg:text-lg leading-relaxed mb-5 relative z-10"
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              color: "rgba(224,248,255,0.85)",
            }}
          >
            আমার লক্ষ্য হলো সৃজনশীলতা, দক্ষতা ও দায়িত্বশীলতার সমন্বয়ে এমন
            মানসম্মত মিডিয়া কনটেন্ট তৈরি করা, যা জ্ঞান, শিক্ষা ও ইতিবাচক বার্তা
            মানুষের কাছে পৌঁছে দিতে কার্যকর ভূমিকা রাখবে।
          </p>

          <div
            className="h-px w-24 mx-auto mb-5 relative z-10"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(0,212,255,0.5), transparent)",
            }}
          />

          <p
            className="pa-quote text-base sm:text-lg lg:text-xl leading-relaxed relative z-10"
            style={{ color: "#00d4ff" }}
          >
            "মিডিয়া শুধু প্রচারের মাধ্যম নয়; সঠিক পরিকল্পনা ও দায়িত্বশীল
            ব্যবহারের মাধ্যমে এটি একটি অর্থবহ পরিবর্তনের শক্তিশালী মাধ্যম হয়ে
            উঠতে পারে।"
          </p>
        </motion.div>

        {/* ══════════════════════════════════════
            CONTACT FORM
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto rounded-3xl overflow-hidden p-6 sm:p-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(0,180,216,0.02) 100%)",
            border: "1px solid rgba(0,212,255,0.18)",
            boxShadow: "0 0 60px rgba(0,212,255,0.06)",
          }}
        >
          <div className="text-center mb-8">
            <p className="pa-accent text-xs tracking-[0.25em] font-semibold mb-3">
              যোগাযোগ
            </p>
            <h2 className="pa-heading text-2xl sm:text-3xl font-bold mb-2">
              যোগাযোগ করুন
            </h2>
            <p className="pa-muted text-sm">
              মিডিয়া, সহযোগিতা বা যেকোনো প্রয়োজনে সরাসরি বার্তা পাঠান।
            </p>
          </div>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3 px-6 py-5 rounded-2xl"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(0,212,255,0.15)",
                  border: "1px solid rgba(0,212,255,0.3)",
                }}
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  className="w-4 h-4"
                >
                  <polyline points="3 8 6 11 13 4" />
                </svg>
              </div>
              <span className="pa-accent text-sm">
                আপনার বার্তা পাঠানো হয়েছে। জাযাকাল্লাহ খাইর।
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="আপনার নাম *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="pa-input w-full px-5 py-3.5 rounded-2xl text-sm"
                  style={{
                    background: "rgba(0,212,255,0.05)",
                    border: "1px solid rgba(0,212,255,0.2)",
                    color: "#e0f8ff",
                  }}
                />
                <input
                  type="email"
                  required
                  placeholder="ইমেইল *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="pa-input w-full px-5 py-3.5 rounded-2xl text-sm"
                  style={{
                    background: "rgba(0,212,255,0.05)",
                    border: "1px solid rgba(0,212,255,0.2)",
                    color: "#e0f8ff",
                  }}
                />
              </div>
              <input
                type="tel"
                placeholder="ফোন নম্বর (ঐচ্ছিক)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="pa-input w-full px-5 py-3.5 rounded-2xl text-sm"
                style={{
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.2)",
                  color: "#e0f8ff",
                }}
              />
              <textarea
                required
                rows="5"
                placeholder="আপনার বার্তা লিখুন *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="pa-input w-full px-5 py-3.5 rounded-2xl text-sm resize-none"
                style={{
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.2)",
                  color: "#e0f8ff",
                }}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === "loading"}
                className="pa-btn w-full px-6 py-4 rounded-2xl font-bold text-sm"
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  background: "linear-gradient(135deg, #00b4d8, #00d4ff)",
                  color: "#020609",
                  border: "none",
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  boxShadow: "0 4px 20px rgba(0,212,255,0.25)",
                }}
              >
                {status === "loading" ? "পাঠানো হচ্ছে..." : "বার্তা পাঠান"}
              </motion.button>

              {status === "error" && (
                <p
                  className="text-center text-sm"
                  style={{
                    color: "#ff6b6b",
                    fontFamily: "'Anek Bangla', sans-serif",
                  }}
                >
                  সমস্যা হয়েছে, আবার চেষ্টা করুন।
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
