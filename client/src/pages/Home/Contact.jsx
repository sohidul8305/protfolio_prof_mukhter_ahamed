import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
// সব বার্তা এই নাম্বারে যাবে
const RECEIVER_NUMBER = "+8801703005000";

// ── Data ─────────────────────────────────────────────────────────────────────
const CONTACT_CARDS = [
  {
    label: "ফোন",
    value: "+880 1703-005000",
    sub: "শনি–বৃহস্পতি, সকাল ৯টা–বিকাল ৫টা",
    href: "tel:+8801703005000",
    color: "#00d464",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-6 h-6"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
      </svg>
    ),
  },
  {
    label: "ঠিকানা",
    value: "সাফা গার্ডেন",
    sub: "মোহাম্মাদপুর, ঢাকা-১২০৭",
    href: "https://maps.google.com/?q=Mohammadpur+Dhaka",
    color: "#ffc800",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-6 h-6"
      >
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: "অফিস সময়",
    value: "শনি – বৃহস্পতি",
    sub: "সকাল ৯টা থেকে বিকাল ৫টা",
    href: null,
    color: "#b47eff",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-6 h-6"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/MdMokhterAhmad",
    color: "#1877F2",
    count: "↗️",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@mokhterahmad",
    color: "#FF0000",
    count: "↗️",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/mokhterahmad",
    color: "#0088CC",
    count: "↗️",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://x.com/mokhterahmad",
    color: "#e0f8ff",
    count: "↗️",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/mokhter.ahmad/",
    color: "#E1306C",
    count: "↗️",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: "সাক্ষাতের জন্য কিভাবে আবেদন করব?",
    a: "সাক্ষাৎ পেজে গিয়ে 'আবেদন করুন' বাটনে ক্লিক করুন এবং ফর্মটি পূরণ করুন। যোগ্য প্রার্থীদের সাথে যোগাযোগ করা হবে।",
  },
  {
    q: "কাউন্সেলিং সেশন কীভাবে বুক করব?",
    a: "কাউন্সেলিং পেজে আপনার পছন্দমতো প্যাকেজ বেছে 'এখনই বুক করুন' ক্লিক করুন। ফর্ম পূরণ করলে আমরা কনফার্ম করব।",
  },
  {
    q: "অনলাইনে কি পরামর্শ নেওয়া সম্ভব?",
    a: "হ্যাঁ, Zoom বা Google Meet-এর মাধ্যমে অনলাইন সেশন নেওয়া সম্ভব। বুকিং ফর্মে 'অনলাইন মিটিং' বেছে নিন।",
  },
  {
    q: "যোগাযোগের পর কতদিনের মধ্যে উত্তর পাব?",
    a: "সাধারণত ২৪–৪৮ ঘণ্টার মধ্যে আমরা যোগাযোগ করি। জরুরি বিষয়ে সরাসরি ফোন করুন।",
  },
];

// ── helpers ──────────────────────────────────────────────────────────────────
const inputStyle = {
  width: "100%",
  background: "rgba(0,212,255,0.04)",
  border: "1px solid rgba(0,212,255,0.14)",
  borderRadius: 12,
  padding: "14px 18px",
  color: "#e0f8ff",
  fontFamily: "'Anek Bangla', sans-serif",
  fontSize: 15,
  outline: "none",
  transition: "border-color .2s, box-shadow .2s",
  boxSizing: "border-box",
};

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        style={{
          fontFamily: "'Anek Bangla', sans-serif",
          fontSize: 13,
          color: "rgba(0,212,255,0.75)",
          fontWeight: 600,
        }}
      >
        {label} {required && <span style={{ color: "#ff5555" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

// ── FAQ item ─────────────────────────────────────────────────────────────────
function FaqItem({ item, i }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08, duration: 0.5 }}
      className="rounded-2xl overflow-hidden"
      style={{
        border: `1px solid ${open ? "rgba(0,212,255,0.25)" : "rgba(0,212,255,0.1)"}`,
        transition: "border-color .3s",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
        style={{
          background: open ? "rgba(0,212,255,0.07)" : "rgba(0,212,255,0.03)",
          cursor: "pointer",
          border: "none",
        }}
      >
        <span
          style={{
            fontFamily: "'Anek Bangla', sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: open ? "#e0f8ff" : "rgba(180,240,255,0.7)",
          }}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          style={{
            color: "#00d4ff",
            fontSize: 22,
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="px-6 pb-5"
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 14,
                color: "rgba(180,240,255,0.5)",
                lineHeight: 1.8,
              }}
            >
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [viaWhatsApp, setViaWhatsApp] = useState(false);
  const [error, setError] = useState("");
  const orbitRef = useRef(null);
  const orbitRef2 = useRef(null);
  const heroRef = useRef(null);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    gsap.to(orbitRef.current, {
      rotate: 360,
      duration: 35,
      repeat: -1,
      ease: "none",
      transformOrigin: "center",
    });
    gsap.to(orbitRef2.current, {
      rotate: -360,
      duration: 22,
      repeat: -1,
      ease: "none",
      transformOrigin: "center",
    });
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.1 },
    );
  }, []);

  // বার্তার টেক্সট (SMS / WhatsApp এর জন্য)
  const buildText = () =>
    [
      "নতুন বার্তা (ওয়েবসাইট)",
      `নাম: ${form.name}`,
      `ফোন: ${form.phone}`,
      form.subject ? `বিষয়: ${form.subject}` : null,
      `বার্তা: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // নাম + ফোন নম্বর + বার্তা আবশ্যিক
    if (!form.name || !form.phone || !form.message) {
      setError("নাম, ফোন নম্বর ও বার্তা আবশ্যিক।");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sendTo: RECEIVER_NUMBER,
          text: buildText(),
        }),
      });
      if (!res.ok) throw new Error();
      setViaWhatsApp(false);
      setSubmitted(true);
      setForm({ name: "", phone: "", subject: "", message: "" });
    } catch {
      // ব্যাকএন্ড কাজ না করলে WhatsApp খুলে ওই নাম্বারে বার্তা প্রি-ফিল হবে
      const waLink = `https://wa.me/${RECEIVER_NUMBER.replace(
        /\D/g,
        "",
      )}?text=${encodeURIComponent(buildText())}`;
      const win = window.open(waLink, "_blank");
      if (win) {
        setViaWhatsApp(true);
        setSubmitted(true);
        setForm({ name: "", phone: "", subject: "", message: "" });
      } else {
        setError("বার্তা পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "#04080b", overflowX: "hidden" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap');

        .c-input:focus { border-color: rgba(0,212,255,0.5) !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.08) !important; }
        .c-input::placeholder { color: rgba(180,240,255,0.22); }

        .contact-card-hover { transition: transform .25s, box-shadow .25s, border-color .25s; }
        .contact-card-hover:hover { transform: translateY(-5px); }

        .social-row-hover { transition: background .2s, border-color .2s, transform .2s; }
        .social-row-hover:hover { transform: translateX(5px); }

        @keyframes shimmer-c {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .c-shimmer {
          background: linear-gradient(90deg, rgba(0,212,255,0) 0%, rgba(0,212,255,0.55) 50%, rgba(0,212,255,0) 100%);
          background-size: 200% auto;
          animation: shimmer-c 3.5s linear infinite;
        }

        /* FIX: Mobile responsive overrides */
        @media (max-width: 640px) {
          .hero-section {
            padding-top: 5rem !important;
            padding-bottom: 4rem !important;
          }
          .orbit-ring-lg {
            width: 260px !important;
            height: 260px !important;
          }
          .orbit-ring-sm {
            width: 160px !important;
            height: 160px !important;
          }
          .contact-card-hover:hover {
            transform: none !important;
          }
          .social-row-hover:hover {
            transform: none !important;
          }
        }
      `}</style>

      {/* ── Hero banner ──────────────────────────────────────────────────── */}
      <div
        className="hero-section relative overflow-hidden px-4"
        style={{
          background: "linear-gradient(180deg, #060e14 0%, #04080b 100%)",
          /* FIX: Use clamp for padding so it scales down on mobile */
          paddingTop: "clamp(4rem, 12vw, 7rem)",
          paddingBottom: "clamp(3rem, 10vw, 8rem)",
        }}
      >
        {/* BG pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="c-hero-pat"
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
          <rect width="100%" height="100%" fill="url(#c-hero-pat)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_30%,rgba(0,212,255,0.06)_0%,transparent_70%)]" />

        {/* FIX: Orbit decorations — clamped size so they don't overflow on mobile */}
        <div
          ref={orbitRef}
          className="orbit-ring-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none"
          style={{
            width: "clamp(220px, 60vw, 500px)",
            height: "clamp(220px, 60vw, 500px)",
          }}
        >
          <svg viewBox="0 0 500 500" style={{ width: "100%", height: "100%" }}>
            <circle
              cx="250"
              cy="250"
              r="240"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="1"
              strokeDasharray="8 6"
            />
            <circle
              cx="250"
              cy="250"
              r="190"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.5"
              strokeDasharray="4 10"
            />
          </svg>
        </div>
        <div
          ref={orbitRef2}
          className="orbit-ring-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none"
          style={{
            width: "clamp(130px, 35vw, 320px)",
            height: "clamp(130px, 35vw, 320px)",
          }}
        >
          <svg viewBox="0 0 300 300" style={{ width: "100%", height: "100%" }}>
            <polygon
              points="150,10 172,78 244,78 186,120 208,192 150,150 92,192 114,120 56,78 128,78"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div
          ref={heroRef}
          className="relative z-10 max-w-2xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="c-shimmer h-px w-16 rounded-full" />
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 12,
                color: "#00d4ff",
                letterSpacing: "0.22em",
              }}
            >
              আমাদের সাথে থাকুন
            </span>
            <div className="c-shimmer h-px w-16 rounded-full" />
          </div>
          <h1
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(28px, 7vw, 60px)",
              fontWeight: 700,
              color: "#e0f8ff",
              lineHeight: 1.2,
              marginBottom: 14,
              textShadow: "0 0 60px rgba(0,212,255,0.2)",
            }}
          >
            যোগাযোগ <span style={{ color: "#00d4ff" }}>করুন</span>
          </h1>
          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(14px, 3.5vw, 16px)",
              color: "rgba(180,240,255,0.45)",
              lineHeight: 1.85,
            }}
          >
            যেকোনো প্রশ্ন, মতামত বা পরামর্শের জন্য আমরা সর্বদা আপনার পাশে আছি।
            <br />
            আপনার সুবিধামতো যোগাযোগ করুন ইন-শা-আল্লাহ।
          </p>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div className="c-shimmer h-px w-28 rounded-full" />
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: "#00d4ff",
                boxShadow: "0 0 10px rgba(0,212,255,0.8)",
              }}
            />
            <div className="c-shimmer h-px w-28 rounded-full" />
          </div>
        </div>
      </div>

      {/* ── Contact cards ───────────────────────────────────────────────── */}
      {/* FIX: Removed negative margin entirely; use positive mt for clean spacing */}
      <div className="max-w-6xl mx-auto px-4 mt-8 mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CONTACT_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={
                i === CONTACT_CARDS.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }
            >
              {card.href ? (
                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  style={{ textDecoration: "none", display: "block" }}
                  className="contact-card-hover h-full"
                >
                  <CardInner card={card} />
                </a>
              ) : (
                <div className="contact-card-hover h-full">
                  <CardInner card={card} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Map + Form ──────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 mb-14">
        {/* FIX: Stack map above form on mobile, side-by-side on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                border: "1px solid rgba(0,212,255,0.12)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              }}
            >
              {/* FIX: Use a fixed height on mobile instead of padding-bottom % */}
              <div
                className="relative"
                style={{
                  height: "clamp(200px, 50vw, 340px)",
                  background: "#061018",
                }}
              >
                <iframe
                  title="অফিসের অবস্থান"
                  src="https://www.google.com/maps?q=23.7579274,90.3556649&z=17&output=embed"
                  className="absolute inset-0 w-full h-full"
                  style={{
                    border: 0,
                    filter:
                      "invert(90%) hue-rotate(180deg) saturate(0.4) brightness(0.85)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div
                  className="absolute bottom-4 left-4 px-4 py-2 rounded-xl"
                  style={{
                    background: "rgba(4,8,11,0.88)",
                    border: "1px solid rgba(0,212,255,0.25)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 13,
                      color: "#00d4ff",
                      fontWeight: 600,
                    }}
                  >
                    📍তারবিয়াহ
                  </p>
                  <p
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 11,
                      color: "rgba(180,240,255,0.5)",
                    }}
                  >
                    মোহাম্মাদপুর, ঢাকা-১২০৭
                  </p>
                </div>
              </div>
            </div>

            {/* Social media links */}
            <div
              className="rounded-3xl p-5 sm:p-6"
              style={{
                background:
                  "linear-gradient(135deg,rgba(8,18,26,0.98),rgba(4,10,15,1))",
                border: "1px solid rgba(0,212,255,0.1)",
              }}
            >
              <p
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#00d4ff",
                  marginBottom: 14,
                  letterSpacing: "0.08em",
                }}
              >
                সোশ্যাল মিডিয়ায় যুক্ত হন
              </p>
              <div className="space-y-2 sm:space-y-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-row-hover flex items-center justify-between px-4 py-3 rounded-xl"
                    style={{
                      background: `${s.color}0e`,
                      border: `1px solid ${s.color}28`,
                      textDecoration: "none",
                    }}
                  >
                    <div
                      className="flex items-center gap-3"
                      style={{ color: s.color }}
                    >
                      {s.icon}
                      <span
                        style={{
                          fontFamily: "'Anek Bangla', sans-serif",
                          fontSize: 14,
                          color: "#e0f8ff",
                          fontWeight: 500,
                        }}
                      >
                        {s.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 15,
                        fontWeight: 700,
                        color: s.color,
                      }}
                    >
                      {s.count}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="rounded-3xl p-5 sm:p-8"
              style={{
                background:
                  "linear-gradient(135deg,rgba(8,18,26,0.98),rgba(4,10,15,1))",
                border: "1px solid rgba(0,212,255,0.12)",
                boxShadow: "0 30px 70px rgba(0,0,0,0.4)",
              }}
            >
              <div className="mb-7">
                <h2
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#e0f8ff",
                    marginBottom: 6,
                  }}
                >
                  বার্তা পাঠান
                </h2>
                <div
                  className="h-px w-14"
                  style={{
                    background: "linear-gradient(90deg,#00d4ff,transparent)",
                  }}
                />
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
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
                    <h3
                      style={{
                        fontFamily: "'Anek Bangla', sans-serif",
                        fontSize: 22,
                        fontWeight: 700,
                        color: "#00d4ff",
                        marginBottom: 8,
                      }}
                    >
                      {viaWhatsApp
                        ? "WhatsApp খোলা হয়েছে!"
                        : "বার্তা পাঠানো হয়েছে!"}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'Anek Bangla', sans-serif",
                        fontSize: 14,
                        color: "rgba(180,240,255,0.5)",
                      }}
                    >
                      {viaWhatsApp
                        ? "সেখানে 'Send' চাপলেই বার্তা পৌঁছে যাবে।"
                        : "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব ইন-শা-আল্লাহ।"}
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 px-7 py-3 rounded-xl"
                      style={{
                        fontFamily: "'Anek Bangla', sans-serif",
                        background: "rgba(0,212,255,0.08)",
                        border: "1px solid rgba(0,212,255,0.25)",
                        color: "#00d4ff",
                        cursor: "pointer",
                        fontSize: 14,
                      }}
                    >
                      আবার বার্তা পাঠান
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* FIX: On mobile stack name/phone vertically; side-by-side on sm+ */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <Field label="আপনার নাম" required>
                        <input
                          className="c-input"
                          style={inputStyle}
                          placeholder="পূর্ণ নাম"
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          required
                        />
                      </Field>
                      <Field label="ফোন নম্বর" required>
                        <input
                          className="c-input"
                          style={inputStyle}
                          type="tel"
                          placeholder="+880 1XXX-XXXXXX"
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          required
                        />
                      </Field>
                    </div>
                    <Field label="বিষয়">
                      <input
                        className="c-input"
                        style={inputStyle}
                        placeholder="বার্তার বিষয়"
                        value={form.subject}
                        onChange={(e) => set("subject", e.target.value)}
                      />
                    </Field>
                    <Field label="বার্তা" required>
                      <textarea
                        className="c-input"
                        style={{
                          ...inputStyle,
                          minHeight: 130,
                          resize: "vertical",
                        }}
                        placeholder="আপনার বার্তা এখানে লিখুন..."
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        rows={5}
                        required
                      />
                    </Field>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                          fontFamily: "'Anek Bangla', sans-serif",
                          color: "#ff6b6b",
                          fontSize: 13,
                          textAlign: "center",
                        }}
                      >
                        {error}
                      </motion.p>
                    )}
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-4 rounded-2xl font-bold relative overflow-hidden"
                      style={{
                        fontFamily: "'Anek Bangla', sans-serif",
                        fontSize: 16,
                        background: submitting
                          ? "rgba(0,212,255,0.2)"
                          : "linear-gradient(135deg,#00b4d8,#00d4ff)",
                        color: submitting ? "rgba(0,212,255,0.5)" : "#04080b",
                        border: "none",
                        cursor: submitting ? "not-allowed" : "pointer",
                        boxShadow: submitting
                          ? "none"
                          : "0 8px 30px rgba(0,212,255,0.28)",
                      }}
                    >
                      {!submitting && (
                        <span
                          className="absolute inset-0 opacity-20"
                          style={{
                            background:
                              "linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.5) 50%,transparent 60%)",
                            animation: "shimmer-c 2.5s ease-in-out infinite",
                          }}
                        />
                      )}
                      <span className="relative z-10">
                        {submitting ? "পাঠানো হচ্ছে..." : "বার্তা পাঠান →"}
                      </span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(20px,3vw,30px)",
              fontWeight: 700,
              color: "#e0f8ff",
              marginBottom: 6,
            }}
          >
            সাধারণ <span style={{ color: "#00d4ff" }}>প্রশ্নোত্তর</span>
          </h2>
          <div className="c-shimmer h-px w-32 mx-auto rounded-full mt-3" />
        </motion.div>
        <div className="space-y-3">
          {FAQS.map((item, i) => (
            <FaqItem key={i} item={item} i={i} />
          ))}
        </div>
      </div>

      {/* ── Bottom ornament ─────────────────────────────────────────────── */}
      <div className="text-center pb-10">
        <div className="flex items-center justify-center gap-4">
          <div className="c-shimmer h-px w-20 rounded-full" />
          <span
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 18,
              color: "rgba(0,212,255,0.3)",
            }}
          ></span>
          <div className="c-shimmer h-px w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

// ── Card inner (shared) ───────────────────────────────────────────────────────
function CardInner({ card }) {
  return (
    <div
      className="h-full rounded-2xl"
      /* FIX: Smaller padding on mobile so cards fit in 2-col grid */
      style={{
        padding: "clamp(12px, 3vw, 20px)",
        background:
          "linear-gradient(135deg,rgba(8,18,26,0.97),rgba(4,10,15,1))",
        border: `1px solid ${card.color}22`,
        boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      }}
    >
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3"
        style={{
          background: `${card.color}18`,
          border: `1px solid ${card.color}33`,
          color: card.color,
        }}
      >
        {card.icon}
      </div>
      <p
        style={{
          fontFamily: "'Anek Bangla', sans-serif",
          fontSize: 11,
          color: `${card.color}99`,
          marginBottom: 3,
          letterSpacing: "0.06em",
        }}
      >
        {card.label}
      </p>
      <p
        style={{
          fontFamily: "'Anek Bangla', sans-serif",
          fontSize: "clamp(12px, 2.5vw, 15px)",
          fontWeight: 700,
          color: "#e0f8ff",
          marginBottom: 3,
          lineHeight: 1.4,
        }}
      >
        {card.value}
      </p>
      <p
        style={{
          fontFamily: "'Anek Bangla', sans-serif",
          fontSize: "clamp(10px, 2vw, 12px)",
          color: "rgba(180,240,255,0.38)",
          lineHeight: 1.6,
        }}
      >
        {card.sub}
      </p>
    </div>
  );
}
