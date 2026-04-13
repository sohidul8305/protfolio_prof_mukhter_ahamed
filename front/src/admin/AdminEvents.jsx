import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ─── helpers ─────────────────────────────────────────────────────────────────
function useCountdown(targetDate) {
  const calc = () => {
    const diff = new Date(targetDate) - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return time;
}

function formatBn(date) {
  if (!date) return "";
  const d = new Date(date);
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const toBn = (n) =>
    String(n)
      .split("")
      .map((c) => (/\d/.test(c) ? bnDigits[+c] : c))
      .join("");
  const months = [
    "জানুয়ারি",
    "ফেব্রুয়ারি",
    "মার্চ",
    "এপ্রিল",
    "মে",
    "জুন",
    "জুলাই",
    "আগস্ট",
    "সেপ্টেম্বর",
    "অক্টোবর",
    "নভেম্বর",
    "ডিসেম্বর",
  ];
  const days = [
    "রোববার",
    "সোমবার",
    "মঙ্গলবার",
    "বুধবার",
    "বৃহস্পতিবার",
    "শুক্রবার",
    "শনিবার",
  ];
  return `${toBn(d.getDate())} ${months[d.getMonth()]}, ${toBn(d.getFullYear())}, ${days[d.getDay()]}`;
}

function CountdownBox({ value, label }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex flex-col items-center justify-center"
      style={{
        width: 72,
        height: 72,
        border: "1.5px solid #00d4ff55",
        borderRadius: 8,
        background: "rgba(0,212,255,0.06)",
        backdropFilter: "blur(6px)",
        boxShadow:
          "0 0 16px rgba(0,212,255,0.12), inset 0 0 10px rgba(0,212,255,0.05)",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 28,
            fontWeight: 700,
            color: "#00d4ff",
            lineHeight: 1,
            textShadow: "0 0 12px rgba(0,212,255,0.6)",
          }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </AnimatePresence>
      <span
        style={{
          fontSize: 11,
          color: "rgba(0,212,255,0.6)",
          fontFamily: "'Hind Siliguri', sans-serif",
          marginTop: 2,
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

// ─── Islamic BG ───────────────────────────────────────────────────────────────
function IslamicBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#060c0f]" />
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="ev-star"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="40,8 47,28 68,28 52,42 58,63 40,50 22,63 28,42 12,28 33,28"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.8"
            />
            <polygon
              points="40,18 44,32 58,32 47,40 51,55 40,46 29,55 33,40 22,32 36,32"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.4"
            />
            <circle cx="0" cy="0" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="80" cy="0" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="0" cy="80" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="80" cy="80" r="1.5" fill="#00d4ff" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ev-star)" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-30" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-30" />
    </div>
  );
}

// ─── Event Card ───────────────────────────────────────────────────────────────
function EventCard({ event, index }) {
  const countdown = useCountdown(event.startTime);
  const cardRef = useRef(null);

  const isLeft = index % 2 === 0;

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,212,255,0.3)",
      duration: 0.3,
      ease: "power2.out",
    });
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,212,255,0.1)",
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="w-full flex flex-col lg:flex-row gap-0 overflow-hidden rounded-2xl"
      style={{
        background:
          "linear-gradient(135deg, rgba(10,18,25,0.98) 0%, rgba(6,12,16,1) 100%)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,212,255,0.1)",
      }}
    >
      {/* Image — left on even, right on odd (desktop) */}
      <div
        className={`relative w-full lg:w-[420px] flex-shrink-0 overflow-hidden ${
          !isLeft ? "lg:order-2" : ""
        }`}
        style={{ minHeight: 300 }}
      >
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
            style={{ minHeight: 300 }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              minHeight: 300,
              background: "linear-gradient(135deg, #0a1a2e 0%, #061219 100%)",
            }}
          >
            <svg viewBox="0 0 80 80" className="w-24 h-24 opacity-20">
              <polygon
                points="40,4 47,24 68,24 52,38 58,59 40,46 22,59 28,38 12,24 33,24"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        )}
        {/* Gradient overlay on image edge */}
        <div
          className={`absolute inset-y-0 ${isLeft ? "right-0" : "left-0"} w-20 hidden lg:block`}
          style={{
            background: isLeft
              ? "linear-gradient(to right, transparent, rgba(6,12,16,1))"
              : "linear-gradient(to left, transparent, rgba(6,12,16,1))",
          }}
        />
      </div>

      {/* Content */}
      <div
        className={`flex-1 p-6 lg:p-8 flex flex-col justify-between ${
          !isLeft ? "lg:order-1" : ""
        }`}
      >
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div
              className="h-px flex-1"
              style={{
                background: "linear-gradient(to right, #00d4ff55, transparent)",
              }}
            />
            <span
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 12,
                color: "#00d4ff",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              আসন্ন প্রোগ্রাম
            </span>
            <div
              className="h-px flex-1"
              style={{
                background: "linear-gradient(to left, #00d4ff55, transparent)",
              }}
            />
          </div>

          <h2
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 26,
              fontWeight: 700,
              color: "#e0f8ff",
              lineHeight: 1.3,
              marginBottom: 8,
              textShadow: "0 0 20px rgba(0,212,255,0.2)",
            }}
          >
            {event.title}
          </h2>

          {event.description && (
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 14,
                color: "rgba(180,240,255,0.55)",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {event.description}
            </p>
          )}

          {/* Details */}
          <div className="space-y-3 mb-6">
            {/* Start date */}
            <div className="flex items-start gap-3">
              <div
                className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.25)",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  className="w-4 h-4"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <div>
                <span
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 13,
                    color: "rgba(0,212,255,0.7)",
                    display: "block",
                  }}
                >
                  প্রোগ্রাম শুরুর সময়:
                </span>
                <span
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 14,
                    color: "#e0f8ff",
                    fontWeight: 600,
                  }}
                >
                  {formatBn(event.startTime)}
                </span>
              </div>
            </div>

            {/* End time */}
            {event.endTime && (
              <div className="flex items-start gap-3">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                  style={{
                    background: "rgba(255,80,80,0.1)",
                    border: "1px solid rgba(255,80,80,0.25)",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff5555"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "'Hind Siliguri', sans-serif",
                      fontSize: 13,
                      color: "rgba(255,80,80,0.7)",
                      display: "block",
                    }}
                  >
                    প্রোগ্রাম শেষের সময়:
                  </span>
                  <span
                    style={{
                      fontFamily: "'Hind Siliguri', sans-serif",
                      fontSize: 14,
                      color: "#e0f8ff",
                      fontWeight: 600,
                    }}
                  >
                    {formatBn(event.endTime)}
                  </span>
                </div>
              </div>
            )}

            {/* Location */}
            {event.location && (
              <div className="flex items-start gap-3">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
                  style={{
                    background: "rgba(0,212,255,0.1)",
                    border: "1px solid rgba(0,212,255,0.25)",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="2"
                    className="w-4 h-4"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "'Hind Siliguri', sans-serif",
                      fontSize: 13,
                      color: "rgba(0,212,255,0.7)",
                      display: "block",
                    }}
                  >
                    স্থান:
                  </span>
                  <span
                    style={{
                      fontFamily: "'Hind Siliguri', sans-serif",
                      fontSize: 14,
                      color: "#e0f8ff",
                    }}
                  >
                    {event.location}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Countdown */}
        <div>
          <p
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 12,
              color: "rgba(0,212,255,0.5)",
              marginBottom: 10,
              letterSpacing: "0.05em",
            }}
          >
            ⏱ প্রোগ্রাম শুরু হতে বাকি
          </p>
          <div className="flex gap-3">
            <CountdownBox value={countdown.days} label="দিন" />
            <CountdownBox value={countdown.hours} label="ঘণ্টা" />
            <CountdownBox value={countdown.minutes} label="মিনিট" />
            <CountdownBox value={countdown.seconds} label="সেকেন্ড" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function HomeEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const titleRef = useRef(null);

  useEffect(() => {
    console.log("HomeEvents: fetching from", `${API}/events`);
    fetch(`${API}/events`)
      .then((r) => {
        console.log("HomeEvents: response status", r.status);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        console.log("HomeEvents: got data", data);
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("HomeEvents fetch error:", err);
        setError("প্রোগ্রামের তথ্য লোড করতে সমস্যা হয়েছে।");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading && titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
      );
    }
  }, [loading]);

  return (
    <section className="relative w-full overflow-hidden py-16 px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700;800&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');

        .cyan-shimmer-ev {
          background: linear-gradient(
            90deg,
            rgba(0,212,255,0.0) 0%,
            rgba(0,212,255,0.4) 50%,
            rgba(0,212,255,0.0) 100%
          );
          background-size: 200% auto;
          animation: shimmer-ev 3s linear infinite;
        }

        @keyframes shimmer-ev {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .pulse-dot {
          animation: pulse-dot 2s ease-in-out infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,212,255,0.6); }
          50% { box-shadow: 0 0 0 8px rgba(0,212,255,0); }
        }
      `}</style>

      <IslamicBg />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-12">
          {/* Bismillah-style top ornament */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="cyan-shimmer-ev h-px w-24 rounded-full" />
            <svg viewBox="0 0 40 20" className="w-10 opacity-60">
              <polygon
                points="20,2 23,10 32,10 25,15 28,23 20,18 12,23 15,15 8,10 17,10"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="1"
              />
            </svg>
            <div className="cyan-shimmer-ev h-px w-24 rounded-full" />
          </div>

          <h1
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 700,
              color: "#00d4ff",
              textShadow: "0 0 40px rgba(0,212,255,0.35)",
              marginBottom: 10,
              letterSpacing: "0.02em",
            }}
          >
            আসন্ন ইসলামিক প্রোগ্রাম
          </h1>

          <p
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 16,
              color: "rgba(180,240,255,0.55)",
              maxWidth: 540,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            শায়খ আহমাদুল্লাহ এই প্রোগ্রামগুলোতে অংশগ্রহণ করবেন ইন-শা-আল্লাহ।
          </p>

          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="cyan-shimmer-ev h-px w-32 rounded-full" />
            <div
              className="pulse-dot w-2 h-2 rounded-full"
              style={{ background: "#00d4ff" }}
            />
            <div className="cyan-shimmer-ev h-px w-32 rounded-full" />
          </div>
        </div>

        {/* Events List */}
        {loading ? (
          <div className="flex flex-col gap-6">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="w-full h-64 rounded-2xl animate-pulse"
                style={{
                  background: "rgba(0,212,255,0.05)",
                  border: "1px solid rgba(0,212,255,0.08)",
                }}
              />
            ))}
          </div>
        ) : error ? (
          <div
            className="text-center py-16"
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              color: "rgba(0,212,255,0.5)",
              fontSize: 16,
            }}
          >
            {error}
          </div>
        ) : events.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div
              className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{
                background: "rgba(0,212,255,0.06)",
                border: "1px solid rgba(0,212,255,0.15)",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="1.5"
                className="w-8 h-8 opacity-50"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="16" y1="2" x2="16" y2="6" />
              </svg>
            </div>
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                color: "rgba(180,240,255,0.4)",
                fontSize: 15,
              }}
            >
              বর্তমানে কোনো আসন্ন প্রোগ্রাম নেই।
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-8">
            {events.map((event, i) => (
              <EventCard key={event._id} event={event} index={i} />
            ))}
          </div>
        )}

        {/* Footer ornament */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-4">
            <div className="cyan-shimmer-ev h-px w-20 rounded-full" />
            <span
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 13,
                color: "rgba(0,212,255,0.3)",
                letterSpacing: "0.1em",
              }}
            >
              ﷽
            </span>
            <div className="cyan-shimmer-ev h-px w-20 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
