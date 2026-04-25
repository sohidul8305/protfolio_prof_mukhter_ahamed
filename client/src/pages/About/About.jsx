import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView, AnimatePresence } from "framer-motion";
import shaykhImg from "../../assets/about.png";

gsap.registerPlugin(ScrollTrigger);

// ── replace with your actual image import ──
// import shaykhImg from "./assets/shaykh.jpg";

// ─── Data ─────────────────────────────────────────────────────────────────────
const education = [
  {
    degree: "PhD (On Going)",
    field: "Islamic Studies on Zakat Management",
    sub: "A Sustainable Approach for Poverty Alleviation",
    inst: "University of Dhaka",
    year: "Present",
    grade: null,
  },
  {
    degree: "Master of Arts (M.A.)",
    field: "Islamic Studies",
    inst: "University of Dhaka",
    year: "1999 CE",
    grade: "First Class 5th",
  },
  {
    degree: "Kamil",
    field: "Major in Hadith",
    inst: "Bangladesh Madrasah Education Board",
    year: "1996 CE",
    grade: "First Class",
  },
  {
    degree: "Dakhil",
    field: "",
    inst: "Bangladesh Madrasah Education Board",
    year: "1990 CE",
    grade: "First Class",
  },
];

const experience = [
  {
    role: "Associate Professor & Coordinator",
    dept: "CENURC, BBA & MBA Program",
    org: "International Islamic University Chittagong",
    period: "2001 – 2017",
    color: "#00d4ff",
  },
  {
    role: "Guest Professor",
    dept: "Department of Technical & Vocational Education (TVE)",
    org: "Islamic University of Technology (IUT)",
    period: "2006 – 2022",
    color: "#4fffb0",
  },
  {
    role: "Professor",
    dept: "Islamic Studies Department",
    org: "Asian University of Bangladesh",
    period: "2017 – 2020",
    color: "#ffb347",
  },
  {
    role: "Director & Professor",
    dept: "Daffodil Islamic Center",
    org: "Daffodil International University",
    period: "2018 – 2023",
    color: "#c084fc",
  },
];

// ─── Geometric Background ─────────────────────────────────────────────────────
function Bg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0" style={{ background: "#04080f" }} />
      {/* Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.028]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="about-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.6"
            />
          </pattern>
          <pattern
            id="about-star"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="60,10 66,42 98,42 73,62 83,95 60,75 37,95 47,62 22,42 54,42"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#about-grid)" />
        <rect
          width="100%"
          height="100%"
          fill="url(#about-star)"
          opacity="0.6"
        />
      </svg>
      {/* Radial glows */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, #4fffb0 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />
      {/* Top & bottom lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00d4ff55, transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00d4ff33, transparent)",
        }}
      />
    </div>
  );
}

// ─── Ornament divider ─────────────────────────────────────────────────────────
function Ornament({ label }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <div
        className="flex-1 h-px"
        style={{
          background: "linear-gradient(to right, transparent, #00d4ff44)",
        }}
      />
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 20 20" className="w-5 h-5 opacity-70">
          <polygon
            points="10,1 12,7 18,7 13,11 15,17 10,13 5,17 7,11 2,7 8,7"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="1"
          />
        </svg>
        <span
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            fontSize: 12,
            letterSpacing: "0.2em",
            color: "#00d4ff",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <svg viewBox="0 0 20 20" className="w-5 h-5 opacity-70">
          <polygon
            points="10,1 12,7 18,7 13,11 15,17 10,13 5,17 7,11 2,7 8,7"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="1"
          />
        </svg>
      </div>
      <div
        className="flex-1 h-px"
        style={{
          background: "linear-gradient(to left, transparent, #00d4ff44)",
        }}
      />
    </div>
  );
}

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ end, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setVal(end);
        clearInterval(timer);
      } else setVal(start);
    }, 20);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <span
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 48,
          fontWeight: 700,
          color: "#00d4ff",
          textShadow: "0 0 24px rgba(0,212,255,0.5)",
          lineHeight: 1,
        }}
      >
        {val}+
      </span>
      <span
        style={{
          fontFamily: "'Hind Siliguri', sans-serif",
          fontSize: 13,
          color: "rgba(180,240,255,0.5)",
          marginTop: 6,
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Education Timeline ───────────────────────────────────────────────────────
function EduCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative pl-8 pb-8"
    >
      {/* Timeline line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px"
        style={{
          background: "linear-gradient(to bottom, #00d4ff44, transparent)",
        }}
      />
      {/* Dot */}
      <div
        className="absolute left-0 top-1 w-2 h-2 rounded-full -translate-x-[3px]"
        style={{
          background: "#00d4ff",
          boxShadow: "0 0 10px rgba(0,212,255,0.8)",
        }}
      />

      <div
        className="rounded-xl p-4"
        style={{
          background: "rgba(0,212,255,0.04)",
          border: "1px solid rgba(0,212,255,0.1)",
        }}
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                fontWeight: 700,
                color: "#e0f8ff",
              }}
            >
              {item.degree}
            </p>
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 13,
                color: "#00d4ff",
                marginTop: 2,
              }}
            >
              {item.field}
            </p>
            {item.sub && (
              <p
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: 11,
                  color: "rgba(180,240,255,0.4)",
                  fontStyle: "italic",
                  marginTop: 2,
                }}
              >
                {item.sub}
              </p>
            )}
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 12,
                color: "rgba(180,240,255,0.5)",
                marginTop: 4,
              }}
            >
              {item.inst}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 15,
                color: "#00d4ff",
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.2)",
                borderRadius: 999,
                padding: "2px 12px",
                display: "inline-block",
              }}
            >
              {item.year}
            </span>
            {item.grade && (
              <p
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: 11,
                  color: "#4fffb0",
                  marginTop: 6,
                }}
              >
                ✦ {item.grade}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Experience Card ──────────────────────────────────────────────────────────
function ExpCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative rounded-xl overflow-hidden p-5"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: `1px solid ${item.color}22`,
        boxShadow: `0 0 30px ${item.color}08`,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl"
        style={{
          background: `linear-gradient(to bottom, ${item.color}, ${item.color}33)`,
        }}
      />

      <div className="pl-3">
        <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#e0f8ff",
            }}
          >
            {item.role}
          </p>
          <span
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 11,
              color: item.color,
              background: `${item.color}15`,
              border: `1px solid ${item.color}30`,
              borderRadius: 999,
              padding: "2px 10px",
              flexShrink: 0,
            }}
          >
            {item.period}
          </span>
        </div>
        <p
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            fontSize: 13,
            color: item.color,
            opacity: 0.8,
          }}
        >
          {item.dept}
        </p>
        <p
          style={{
            fontFamily: "'Hind Siliguri', sans-serif",
            fontSize: 12,
            color: "rgba(180,240,255,0.45)",
            marginTop: 4,
          }}
        >
          {item.org}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function About() {
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 0.92, x: -40 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.2,
        },
      );
      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.3,
        },
      );

      // Parallax on image
      gsap.to(imgRef.current, {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: "#04080f" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');

        .about-shimmer {
          background: linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.35) 50%, transparent 100%);
          background-size: 200% auto;
          animation: aShimmer 4s linear infinite;
        }
        @keyframes aShimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }

        .about-pulse { animation: aPulse 3s ease-in-out infinite; }
        @keyframes aPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(0,212,255,0.5); }
          50% { box-shadow: 0 0 0 12px rgba(0,212,255,0); }
        }

        .img-glow { box-shadow: 0 0 0 1px rgba(0,212,255,0.2), 0 0 60px rgba(0,212,255,0.15), 0 30px 80px rgba(0,0,0,0.7); }

        .tab-btn { transition: all 0.3s ease; }
        .tab-btn.active {
          background: rgba(0,212,255,0.12) !important;
          border-color: rgba(0,212,255,0.4) !important;
          color: #00d4ff !important;
        }
        .tab-btn:not(.active):hover {
          background: rgba(0,212,255,0.05) !important;
          border-color: rgba(0,212,255,0.2) !important;
        }
      `}</style>

      <Bg />

      {/* ── HERO ── */}
      <div
        ref={heroRef}
        className="relative z-10 max-w-7xl mx-auto px-4 pt-20 pb-16"
      >
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          {/* Image column */}
          <div
            ref={imgRef}
            className="flex-shrink-0 w-full lg:w-[380px]"
            style={{ opacity: 0 }}
          >
            <div className="relative">
              {/* Decorative frame */}
              <div
                className="absolute -inset-3 rounded-2xl opacity-30"
                style={{ border: "1px solid #00d4ff", borderRadius: 20 }}
              />
              <div
                className="absolute -inset-6 rounded-2xl opacity-10"
                style={{ border: "1px dashed #00d4ff", borderRadius: 24 }}
              />

              {/* Corner accents */}
              {[
                ["top-0 left-0", "border-t border-l"],
                ["top-0 right-0", "border-t border-r"],
                ["bottom-0 left-0", "border-b border-l"],
                ["bottom-0 right-0", "border-b border-r"],
              ].map(([pos, bdr], i) => (
                <div
                  key={i}
                  className={`absolute ${pos} w-6 h-6 ${bdr}`}
                  style={{ borderColor: "#00d4ff", opacity: 0.8 }}
                />
              ))}

              <img
                src={shaykhImg}
                alt="Professor Mokhter Ahmad"
                className="w-full rounded-xl object-cover img-glow"
                style={{ aspectRatio: "3/4", objectPosition: "top" }}
              />

              {/* Floating badge */}
              <div
                className="absolute -bottom-5 -right-5 rounded-xl px-4 py-3"
                style={{
                  background: "rgba(4,8,15,0.95)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#00d4ff",
                    lineHeight: 1,
                  }}
                >
                  20+
                </p>
                <p
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 10,
                    color: "rgba(180,240,255,0.55)",
                    marginTop: 2,
                  }}
                >
                  Years of Teaching
                </p>
              </div>

              {/* Live pulse dot */}
              <div
                className="absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1.5"
                style={{
                  background: "rgba(4,8,15,0.85)",
                  border: "1px solid rgba(0,212,255,0.25)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div
                  className="about-pulse w-2 h-2 rounded-full"
                  style={{ background: "#4fffb0" }}
                />
                <span
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 10,
                    color: "#4fffb0",
                  }}
                >
                  Torch Bearer of Bengal
                </span>
              </div>
            </div>
          </div>

          {/* Text column */}
          <div ref={textRef} className="flex-1">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <div className="about-shimmer h-px w-12 rounded-full" />
              <span
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: 11,
                  letterSpacing: "0.25em",
                  color: "#00d4ff",
                  textTransform: "uppercase",
                }}
              >
                Founder Chairman · Tarbiyah Education Network
              </span>
            </div>

            {/* Name */}
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 60px)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "#e0f8ff",
                textShadow: "0 0 40px rgba(0,212,255,0.15)",
                marginBottom: 8,
              }}
            >
              Professor
              <br />
              <span style={{ color: "#00d4ff" }}>Mokhter Ahmad</span>
            </h1>

            {/* Title */}
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                fontStyle: "italic",
                color: "rgba(180,240,255,0.5)",
                marginBottom: 20,
              }}
            >
              "Torch Bearer of the Quran in the Land of Bengal"
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="about-shimmer h-px flex-1 rounded-full" />
              <svg viewBox="0 0 20 20" className="w-4 h-4 opacity-60">
                <polygon
                  points="10,1 12,7 18,7 13,11 15,17 10,13 5,17 7,11 2,7 8,7"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1"
                />
              </svg>
              <div className="about-shimmer h-px flex-1 rounded-full" />
            </div>

            {/* Bio */}
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 15,
                color: "rgba(180,240,255,0.6)",
                lineHeight: 1.9,
                marginBottom: 16,
              }}
            >
              As ignorance & innovation in the name of religion spread over the
              land of Bengal, people from all walks of life were craving for an
              enlightened soul who would enlighten the mass Muslim of the land
              with the real teachings of the Quran & Sunnah.
            </p>
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 15,
                color: "rgba(180,240,255,0.55)",
                lineHeight: 1.9,
                marginBottom: 24,
              }}
            >
              Born in the 80s, Professor Mokhter Ahmad completed his graduation
              from the University of Dhaka and dedicated himself to repelling
              the ignorance about Quran. Now, thousands from all five continents
              study under the umbrella of{" "}
              <span style={{ color: "#00d4ff" }}>
                Tarbiyah Education Network
              </span>
              .
            </p>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-4 mb-8 py-5 rounded-xl"
              style={{
                background: "rgba(0,212,255,0.04)",
                border: "1px solid rgba(0,212,255,0.1)",
              }}
            >
              <Counter end={5} label="Continents" />
              <Counter end={20} label="Years Teaching" />
              <Counter end={4} label="Institutions" />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {[
                "Tarbiyah Academy",
                "Tarbiyah Online Madrasa",
                "Tarbiyah Institute",
                "Madrasatut Tarbiyah",
              ].map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 11,
                    color: "#00d4ff",
                    background: "rgba(0,212,255,0.07)",
                    border: "1px solid rgba(0,212,255,0.2)",
                    borderRadius: 999,
                    padding: "4px 12px",
                    letterSpacing: "0.03em",
                  }}
                >
                  ✦ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MISSION QUOTE ── */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center rounded-2xl px-8 py-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(79,255,176,0.03) 100%)",
            border: "1px solid rgba(0,212,255,0.12)",
            boxShadow: "0 0 60px rgba(0,212,255,0.05)",
          }}
        >
          <div
            className="text-3xl mb-4"
            style={{ color: "#00d4ff", opacity: 0.4 }}
          >
            ❝
          </div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(20px, 3vw, 28px)",
              fontStyle: "italic",
              fontWeight: 600,
              color: "#e0f8ff",
              lineHeight: 1.6,
            }}
          >
            An endless journey has begun for the sake of humanity — to build an
            Ummah free from the ignorance of basic understandings of Quran.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="about-shimmer h-px w-16 rounded-full" />
            <span
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 12,
                color: "rgba(0,212,255,0.5)",
              }}
            >
              Professor Mokhter Ahmad
            </span>
            <div className="about-shimmer h-px w-16 rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* ── ACADEMIC & EXPERIENCE TABS ── */}
      <AcademicExperience />

      {/* ── FOOTER ORNAMENT ── */}
      <div className="relative z-10 text-center pb-16">
        <div className="flex items-center justify-center gap-4">
          <div className="about-shimmer h-px w-24 rounded-full" />
          <span
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              fontSize: 20,
              color: "rgba(0,212,255,0.3)",
            }}
          >
            May Allah Bless You
          </span>
          <div className="about-shimmer h-px w-24 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// ─── Academic + Experience with tabs ─────────────────────────────────────────
function AcademicExperience() {
  const [tab, setTab] = useState("education");

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-4 pb-16">
      {/* Tab switcher */}
      <div className="flex justify-center gap-3 mb-12">
        {[
          { id: "education", label: "Academic" },
          { id: "experience", label: "Experience" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`tab-btn px-6 py-2.5 rounded-xl text-sm font-medium ${tab === t.id ? "active" : ""}`}
            style={{
              fontFamily: "'Hind Siliguri', sans-serif",
              background: "transparent",
              border: "1px solid rgba(0,212,255,0.12)",
              color: "rgba(180,240,255,0.45)",
              cursor: "pointer",
              letterSpacing: "0.05em",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "education" ? (
          <motion.div
            key="education"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Ornament label="Education" />
            <div className="max-w-3xl mx-auto">
              {education.map((item, i) => (
                <EduCard key={i} item={item} index={i} />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Ornament label="Experience" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
              {experience.map((item, i) => (
                <ExpCard key={i} item={item} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
