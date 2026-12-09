import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";

const API = import.meta.env.VITE_API_URL || "http://localhost:3030/api";

const NAV_LINKS = [
  {
    heading: "প্রধান",
    links: [
      { label: "হোম", href: "/" },
      { label: "আসন্ন প্রোগ্রাম", href: "/events" },
      { label: "বই সমূহ", href: "/books" },
      { label: "উদ্ধৃতি", href: "#quotes" },
    ],
  },
  {
    heading: "সেবা",
    links: [
      { label: "কাউন্সেলিং", href: "/counselingform" },
      { label: "সাক্ষাৎ আবেদন", href: "/meet/form" },
      { label: "যোগাযোগ", href: "/contact" },
      { label: "পার্সোনাল সহযোগী ", href: "/personalassistant" },
    ],
  },
  {
    heading: "সোশ্যাল",
    links: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/MdMokhterAhmad",
        external: true,
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/@mokhterahmad",
        external: true,
      },
      { label: "Telegram", href: "https://t.me/mokhterahmad", external: true },
      {
        label: "Twitter / X",
        href: "https://x.com/mokhterahmad",
        external: true,
      },
    ],
  },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/MdMokhterAhmad",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@mokhterahmad",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Telegram",
    href: "https://t.me/mokhterahmad",
    color: "#0088CC",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "https://x.com/mokhterahmad",
    color: "#e0f8ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    color: "#00d4ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.24 8.24 0 0 0 4.83 1.55V6.79a4.85 4.85 0 0 1-1.06-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState("idle"); // idle | loading | success | error
  const topLineRef = useRef(null);
  const starRef = useRef(null);

  useEffect(() => {
    // Shimmer top border
    gsap.to(topLineRef.current, {
      backgroundPosition: "200% center",
      duration: 4,
      repeat: -1,
      ease: "none",
    });
    // Slow spin on the star
    gsap.to(starRef.current, {
      rotate: 360,
      duration: 40,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) return;
    setSubStatus("loading");
    try {
      const res = await fetch(`${API}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setSubStatus("success");
      setEmail("");
    } catch {
      setSubStatus("error");
    }
  };

  return (
    <footer
      className="relative w-full overflow-hidden"
      style={{ background: "#020609" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap');

        .footer-link {
          font-family: 'Anek Bangla', sans-serif;
          font-size: 14px;
          color: rgba(180,240,255,0.4);
          text-decoration: none;
          display: inline-block;
          transition: color 0.2s, transform 0.2s;
        }
        .footer-link:hover {
          color: #00d4ff;
          transform: translateX(4px);
        }

        .social-pill {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          transition: transform 0.2s, box-shadow 0.2s;
          text-decoration: none;
        }
        .social-pill:hover {
          transform: translateY(-3px);
        }

        @keyframes footer-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .f-shimmer {
          background: linear-gradient(90deg,
            rgba(0,212,255,0) 0%,
            rgba(0,212,255,0.6) 50%,
            rgba(0,212,255,0) 100%);
          background-size: 200% auto;
          animation: footer-shimmer 4s linear infinite;
        }

        .sub-input::placeholder { color: rgba(180,240,255,0.25); }
        .sub-input:focus {
          outline: none;
          border-color: rgba(0,212,255,0.45) !important;
          box-shadow: 0 0 0 3px rgba(0,212,255,0.08);
        }
      `}</style>

      {/* ── Islamic BG pattern ── */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.022]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="footer-star"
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
          <rect width="100%" height="100%" fill="url(#footer-star)" />
        </svg>
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(0,212,255,0.05)_0%,transparent_70%)]" />
        {/* Decorative big star BG */}
        <div
          ref={starRef}
          className="absolute -top-20 -left-20 w-72 h-72 opacity-[0.04]"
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
      <div ref={topLineRef} className="f-shimmer h-[2px] w-full" />

      {/* ── Newsletter banner ── */}
      <div
        className="relative mx-4 lg:mx-auto max-w-6xl -mt-px rounded-b-none"
        style={{ marginTop: 0 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-6xl mt-10 mb-0 rounded-3xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(0,180,216,0.04) 100%)",
            border: "1px solid rgba(0,212,255,0.18)",
            boxShadow: "0 0 60px rgba(0,212,255,0.06)",
          }}
        >
          <div className="flex flex-col lg:flex-row items-center gap-8 px-8 py-10">
            {/* Left text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center gap-2 justify-center lg:justify-start mb-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1.8"
                  className="w-5 h-5"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 12,
                    color: "#00d4ff",
                    letterSpacing: "0.18em",
                  }}
                >
                  নিউজলেটার
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: "clamp(18px, 2.5vw, 26px)",
                  fontWeight: 700,
                  color: "#e0f8ff",
                  marginBottom: 6,
                  lineHeight: 1.4,
                }}
              >
                আপডেট পেতে সাবস্ক্রাইব করুন
              </h3>
              <p
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 14,
                  color: "rgba(180,240,255,0.45)",
                  lineHeight: 1.7,
                }}
              >
                নতুন প্রোগ্রাম, বই ও বিশেষ ঘোষণা সবার আগে পান।
              </p>
            </div>

            {/* Right — subscribe form */}
            <div className="w-full lg:w-auto lg:min-w-[400px]">
              {subStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl"
                  style={{
                    background: "rgba(0,212,255,0.08)",
                    border: "1px solid rgba(0,212,255,0.25)",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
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
                  <span
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 14,
                      color: "#00d4ff",
                    }}
                  >
                    সাবস্ক্রাইব সফল হয়েছে! জাযাকাল্লাহ খাইর।
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    className="sub-input flex-1 px-5 py-3.5 rounded-2xl"
                    style={{
                      background: "rgba(0,212,255,0.05)",
                      border: "1px solid rgba(0,212,255,0.2)",
                      color: "#e0f8ff",
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 14,
                    }}
                    placeholder="আপনার ইমেইল ঠিকানা"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    disabled={subStatus === "loading"}
                    className="px-6 py-3.5 rounded-2xl font-bold whitespace-nowrap flex-shrink-0"
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 14,
                      background: "linear-gradient(135deg, #00b4d8, #00d4ff)",
                      color: "#020609",
                      border: "none",
                      cursor:
                        subStatus === "loading" ? "not-allowed" : "pointer",
                      boxShadow: "0 4px 20px rgba(0,212,255,0.25)",
                    }}
                  >
                    {subStatus === "loading" ? "..." : "সাবস্ক্রাইব"}
                  </motion.button>
                </form>
              )}
              {subStatus === "error" && (
                <p
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 12,
                    color: "#ff6b6b",
                    marginTop: 6,
                    textAlign: "center",
                  }}
                >
                  সমস্যা হয়েছে, আবার চেষ্টা করুন।
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Main footer body ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          {/* Brand col — 4/12 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            {/* Logo / name */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.25)",
                }}
              >
                <svg viewBox="0 0 32 32" className="w-7 h-7">
                  <polygon
                    points="16,2 19,11 28,11 21,17 24,26 16,20 8,26 11,17 4,11 13,11"
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#e0f8ff",
                    lineHeight: 1.2,
                  }}
                >
                  প্রফেসর মোখতার আহমাদ
                </p>
                <p
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 12,
                    color: "rgba(0,212,255,0.55)",
                  }}
                >
                  তারবিয়াহ
                </p>
              </div>
            </div>

            <p
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 14,
                color: "rgba(180,240,255,0.38)",
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              ইসলামের সহীহ জ্ঞান প্রচার ও সমাজের সার্বিক কল্যাণে নিবেদিত একটি
              শিক্ষামূলক উদ্যোগ।
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 flex-wrap">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="social-pill"
                  style={{
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}33`,
                    color: s.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 6px 20px ${s.color}35`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Nav link cols — 6/12 */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6 ">
            {NAV_LINKS.map((col, ci) => (
              <motion.div
                key={col.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ci * 0.08 }}
              >
                <p
                  style={{
                    fontFamily: "'Anek Bangla', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#00d4ff",
                    letterSpacing: "0.1em",
                    marginBottom: 14,
                  }}
                >
                  {col.heading}
                </p>
                <ul className="space-y-3 ">
                  {col.links.map((lnk) => (
                    <li key={lnk.label}>
                      <a
                        href={lnk.href}
                        target={lnk.external ? "_blank" : undefined}
                        rel={lnk.external ? "noreferrer" : undefined}
                        className="footer-link "
                      >
                        {lnk.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Contact quick info — 3/12 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <p
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#00d4ff",
                letterSpacing: "0.1em",
                marginBottom: 14,
              }}
            >
              যোগাযোগ
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  text: "mokhterahmad.info@gmail.com",
                  href: "mailto:mokhterahmad.info@gmail.com",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.33 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
                    </svg>
                  ),
                  text: "+8801841-515454",
                  href: "tel:+8801841-515454",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  text: "আফতাবনগর, ঢাকা-১২১২",
                  href: "https://maps.google.com",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-start gap-3 group"
                  style={{ textDecoration: "none" }}
                >
                  <span
                    style={{
                      color: "rgba(0,212,255,0.5)",
                      marginTop: 1,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#00d4ff")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(0,212,255,0.5)")
                    }
                  >
                    {item.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 13,
                      color: "rgba(180,240,255,0.38)",
                      lineHeight: 1.6,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "rgba(180,240,255,0.7)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(180,240,255,0.38)")
                    }
                  >
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  text: "mokhterahmad.info@gmail.com",
                  href: "mailto:mokhterahmad.info@gmail.com",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.33 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
                    </svg>
                  ),
                  text: "+8801841-515454",
                  href: "tel:+8801841-515454",
                },
                {
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="w-4 h-4"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  text: "আফতাবনগর, ঢাকা-১২১২",
                  href: "https://maps.google.com",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-start gap-3 group"
                  style={{ textDecoration: "none" }}
                >
                  <span
                    style={{
                      color: "rgba(0,212,255,0.5)",
                      marginTop: 1,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#00d4ff")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(0,212,255,0.5)")
                    }
                  >
                    {item.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Anek Bangla', sans-serif",
                      fontSize: 13,
                      color: "rgba(180,240,255,0.38)",
                      lineHeight: 1.6,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "rgba(180,240,255,0.7)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(180,240,255,0.38)")
                    }
                  >
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Divider ── */}
        <div
          className="h-px w-full mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(0,212,255,0.15), transparent)",
          }}
        />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 13,
              color: "rgba(180,240,255,0.25)",
            }}
          >
            © {new Date().getFullYear()} Mokhterahmad.com সর্বস্বত্ব সংরক্ষিত।
          </p>

          <div className="flex items-center gap-2">
            <div
              className="h-px w-8"
              style={{ background: "rgba(0,212,255,0.2)" }}
            />
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 13,
                color: "rgba(0,212,255,0.3)",
                letterSpacing: "0.15em",
              }}
            ></span>
            <div
              className="h-px w-8"
              style={{ background: "rgba(0,212,255,0.2)" }}
            />
          </div>

          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 12,
              color: "rgba(180,240,255,0.18)",
            }}
          >
            ইসলামের সেবায় নিবেদিত
          </p>
        </div>
      </div>
    </footer>
  );
}
