import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { gsap } from "gsap";

export default function NotFound() {
  const navigate = useNavigate();
  const orbitRef = useRef(null);
  const glitchRef = useRef(null);

  useEffect(() => {
    // Rotating orbit ring
    gsap.to(orbitRef.current, {
      rotate: 360,
      duration: 30,
      repeat: -1,
      ease: "none",
      transformOrigin: "center",
    });

    // Subtle glitch flicker on the 404 number
    gsap.to(glitchRef.current, {
      skewX: 2,
      duration: 0.08,
      repeat: -1,
      repeatDelay: 4,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4"
      style={{ background: "#04080b", overflowX: "hidden" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap');

        @keyframes shimmer-c {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .c-shimmer {
          background: linear-gradient(90deg, rgba(0,212,255,0) 0%, rgba(0,212,255,0.55) 50%, rgba(0,212,255,0) 100%);
          background-size: 200% auto;
          animation: shimmer-c 3.5s linear infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.15; }
          50%       { opacity: 0.35; }
        }
        .glow-pulse { animation: pulse-glow 3s ease-in-out infinite; }
      `}</style>

      {/* Background grid pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="nf-pat"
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
        <rect width="100%" height="100%" fill="url(#nf-pat)" />
      </svg>

      {/* Radial glow */}
      <div
        className="glow-pulse absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Orbit ring */}
      <div
        ref={orbitRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.06]"
        style={{
          width: "clamp(260px, 60vw, 520px)",
          height: "clamp(260px, 60vw, 520px)",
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
            r="180"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="0.5"
            strokeDasharray="3 12"
          />
          <circle cx="250" cy="10" r="5" fill="#00d4ff" opacity="0.6" />
          <circle cx="250" cy="490" r="3" fill="#00d4ff" opacity="0.4" />
          <circle cx="10" cy="250" r="3" fill="#00d4ff" opacity="0.4" />
          <circle cx="490" cy="250" r="5" fill="#00d4ff" opacity="0.6" />
        </svg>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-lg mx-auto"
      >
        {/* 404 glitch number */}
        <div ref={glitchRef} className="relative inline-block mb-2">
          {/* Ghost layer for glitch effect */}
          <span
            aria-hidden
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(100px, 28vw, 180px)",
              fontWeight: 700,
              color: "transparent",
              WebkitTextStroke: "1px rgba(0,212,255,0.15)",
              position: "absolute",
              top: 3,
              left: 3,
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            404
          </span>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(100px, 28vw, 180px)",
              fontWeight: 700,
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(0,212,255,0.55)",
              lineHeight: 1,
              display: "block",
              textShadow: "0 0 80px rgba(0,212,255,0.2)",
            }}
          >
            404
          </span>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="c-shimmer h-px w-16 rounded-full" />
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: "#00d4ff",
              boxShadow: "0 0 10px rgba(0,212,255,0.8)",
            }}
          />
          <div className="c-shimmer h-px w-16 rounded-full" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{
            fontFamily: "'Anek Bangla', sans-serif",
            fontSize: "clamp(20px, 5vw, 30px)",
            fontWeight: 700,
            color: "#e0f8ff",
            marginBottom: 12,
          }}
        >
          পেজটি পাওয়া যায়নি
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontFamily: "'Anek Bangla', sans-serif",
            fontSize: "clamp(13px, 3vw, 15px)",
            color: "rgba(180,240,255,0.45)",
            lineHeight: 1.85,
            marginBottom: 36,
          }}
        >
          আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে
          <br />
          অথবা সাময়িকভাবে অনুপলব্ধ।
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.button
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              background: "linear-gradient(135deg, #00b4d8, #00d4ff)",
              color: "#04080b",
              border: "none",
              borderRadius: 14,
              padding: "13px 32px",
              cursor: "pointer",
              boxShadow: "0 8px 28px rgba(0,212,255,0.25)",
              width: "100%",
              maxWidth: 220,
            }}
          >
            ← হোমে ফিরুন
          </motion.button>

          <motion.button
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              background: "rgba(0,212,255,0.06)",
              color: "#00d4ff",
              border: "1px solid rgba(0,212,255,0.22)",
              borderRadius: 14,
              padding: "13px 32px",
              cursor: "pointer",
              width: "100%",
              maxWidth: 220,
            }}
          >
            আগের পেজে যান
          </motion.button>
        </motion.div>

        {/* Bottom label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            fontFamily: "'Anek Bangla', sans-serif",
            fontSize: 12,
            color: "rgba(0,212,255,0.3)",
            marginTop: 40,
            letterSpacing: "0.1em",
          }}
        >
          ERROR · 404 · PAGE NOT FOUND
        </motion.p>
      </motion.div>
    </div>
  );
}
