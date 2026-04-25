import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView } from "framer-motion";
import shaykhImg from "../../assets/about.png";
gsap.registerPlugin(ScrollTrigger);

// ── replace with your actual image import ──
// import shaykhImg from "./assets/shaykh.jpg";

const highlights = [
  { value: "20+", label: "Years Teaching" },
  { value: "5", label: "Continents" },
  { value: "4", label: "Institutions" },
];

const tags = ["Tarbiyah Academy", "Online Madrasa", "Tarbiyah Institute"];

function Bg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none  ">
      <div className="absolute inset-0" style={{ background: "#04080f" }} />
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.025]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="ah-star"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="50,8 54,34 80,34 60,50 68,76 50,60 32,76 40,50 20,34 46,34"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ah-star)" />
      </svg>
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #00d4ff, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, #4fffb0, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00d4ff44, transparent)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00d4ff22, transparent)",
        }}
      />
    </div>
  );
}

export default function AboutHome() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, x: -50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.1,
        },
      );
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.25,
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20 px-4 "
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;0,800;1,400&family=Hind+Siliguri:wght@400;500;600;700&display=swap');

        .ah-shimmer {
          background: linear-gradient(90deg, transparent, rgba(0,212,255,0.35), transparent);
          background-size: 200% auto;
          animation: ahShimmer 3.5s linear infinite;
        }
        @keyframes ahShimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }

        .ah-pulse { animation: ahPulse 2.5s ease-in-out infinite; }
        @keyframes ahPulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(0,212,255,0.5); }
          50% { box-shadow: 0 0 0 10px rgba(0,212,255,0); }
        }

        .ah-btn {
          position: relative; overflow: hidden;
          transition: all 0.35s ease;
        }
        .ah-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
          transform: translateX(-100%);
          transition: transform 0.5s ease;
        }
        .ah-btn:hover::before { transform: translateX(100%); }
        .ah-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(0,212,255,0.25); }
      `}</style>

      <Bg />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* ── Image ── */}
          <div
            ref={imgRef}
            className="flex-shrink-0 w-64 md:w-72 lg:w-80"
            style={{ opacity: 0 }}
          >
            <div className="relative">
              {/* Corner accents */}
              {[
                "top-0 left-0 border-t border-l",
                "top-0 right-0 border-t border-r",
                "bottom-0 left-0 border-b border-l",
                "bottom-0 right-0 border-b border-r",
              ].map((cls, i) => (
                <div
                  key={i}
                  className={`absolute ${cls} w-5 h-5 z-10`}
                  style={{ borderColor: "#00d4ff", opacity: 0.7 }}
                />
              ))}

              {/* Outer frame */}
              <div
                className="absolute -inset-2 rounded-2xl opacity-20"
                style={{ border: "1px solid #00d4ff" }}
              />

              <img
                src={shaykhImg}
                alt="Professor Mokhter Ahmad"
                className="w-full rounded-xl object-cover object-top"
                style={{
                  aspectRatio: "3/4",
                  boxShadow:
                    "0 0 0 1px rgba(0,212,255,0.15), 0 0 50px rgba(0,212,255,0.12), 0 24px 60px rgba(0,0,0,0.7)",
                }}
              />

              {/* Badge */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 flex items-center gap-2"
                style={{
                  background: "rgba(4,8,15,0.95)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                <div
                  className="ah-pulse w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: "#4fffb0" }}
                />
                <span
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 10,
                    color: "#4fffb0",
                    letterSpacing: "0.06em",
                  }}
                >
                  Torch Bearer of Bengal
                </span>
              </div>
            </div>
          </div>

          {/* ── Content ── */}
          <div ref={contentRef} className="flex-1 flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-3">
              <div className="ah-shimmer h-px w-10 rounded-full" />
              <span
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  color: "#00d4ff",
                  textTransform: "uppercase",
                }}
              >
                Founder Chairman · Tarbiyah Education Network
              </span>
            </div>

            {/* Name */}
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "#e0f8ff",
                textShadow: "0 0 30px rgba(0,212,255,0.12)",
                marginBottom: 6,
              }}
            >
              Professor <span style={{ color: "#00d4ff" }}>Mokhter Ahmad</span>
            </h2>

            {/* Italic title */}
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 16,
                fontStyle: "italic",
                color: "rgba(180,240,255,0.45)",
                marginBottom: 16,
              }}
            >
              "Torch Bearer of the Quran in the Land of Bengal"
            </p>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="ah-shimmer h-px w-16 rounded-full" />
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 opacity-50">
                <polygon
                  points="8,1 10,6 15,6 11,9 12,14 8,11 4,14 5,9 1,6 6,6"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1"
                />
              </svg>
              <div className="ah-shimmer h-px w-16 rounded-full" />
            </div>

            {/* Bio — short */}
            <p
              style={{
                fontFamily: "'Hind Siliguri', sans-serif",
                fontSize: 14,
                color: "rgba(180,240,255,0.55)",
                lineHeight: 1.85,
                marginBottom: 20,
                maxWidth: 520,
              }}
            >
              A graduate of the University of Dhaka, Professor Mokhter Ahmad has
              spent over two decades enlightening the Ummah with authentic
              Quranic teachings. As founder of the{" "}
              <span style={{ color: "#00d4ff" }}>
                Tarbiyah Education Network
              </span>{" "}
              — Bangladesh's largest online Islamic platform — his students span
              all five continents.
            </p>

            {/* Stats */}
            <div className="flex gap-6 mb-6">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col">
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: 32,
                      fontWeight: 700,
                      color: "#00d4ff",
                      lineHeight: 1,
                      textShadow: "0 0 16px rgba(0,212,255,0.4)",
                    }}
                  >
                    {h.value}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Hind Siliguri', sans-serif",
                      fontSize: 11,
                      color: "rgba(180,240,255,0.4)",
                      marginTop: 3,
                    }}
                  >
                    {h.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'Hind Siliguri', sans-serif",
                    fontSize: 10,
                    color: "#00d4ff",
                    background: "rgba(0,212,255,0.07)",
                    border: "1px solid rgba(0,212,255,0.18)",
                    borderRadius: 999,
                    padding: "3px 10px",
                  }}
                >
                  ✦ {t}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div>
              <button
                onClick={() => navigate("/about")}
                className="ah-btn rounded-xl px-7 py-3 flex items-center gap-3"
                style={{
                  fontFamily: "'Hind Siliguri', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#04080f",
                  background:
                    "linear-gradient(135deg, #00d4ff 0%, #00b8e0 100%)",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                }}
              >
                View Full Profile
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4"
                >
                  <path
                    d="M4 10h12M12 5l5 5-5 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
