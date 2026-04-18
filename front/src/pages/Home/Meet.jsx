import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { gsap } from "gsap";

export default function Meet() {
  const navigate = useNavigate();
  const glowRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    // Pulsing glow behind image
    gsap.to(glowRef.current, {
      scale: 1.15,
      opacity: 0.6,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    // Button shimmer
    gsap.to(btnRef.current, {
      boxShadow: "0 0 30px rgba(0,212,255,0.5), 0 0 60px rgba(0,212,255,0.2)",
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden py-20 px-4"
      style={{ background: "#04080b" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap');

        @keyframes float-prof {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        .float-prof { animation: float-prof 4s ease-in-out infinite; }

        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-rev  { to { transform: rotate(-360deg); } }
        .spin-slow { animation: spin-slow 25s linear infinite; }
        .spin-rev  { animation: spin-rev 18s linear infinite; }
      `}</style>

      {/* BG pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="meet-star"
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
          <rect width="100%" height="100%" fill="url(#meet-star)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff55] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff55] to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div
          className="flex flex-col lg:flex-row items-center gap-12 rounded-3xl p-8 lg:p-14"
          style={{
            background:
              "linear-gradient(135deg, rgba(8,18,26,0.98) 0%, rgba(4,10,15,1) 100%)",
            border: "1px solid rgba(0,212,255,0.12)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
          }}
        >
          {/* Image col */}
          <div className="relative flex-shrink-0 flex items-center justify-center w-64 h-64 lg:w-72 lg:h-72">
            {/* Glow */}
            <div
              ref={glowRef}
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,212,255,0.18) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />
            {/* Rotating rings */}
            <svg
              className="absolute inset-0 w-full h-full spin-slow opacity-15"
              viewBox="0 0 280 280"
            >
              <circle
                cx="140"
                cy="140"
                r="128"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="1"
                strokeDasharray="6 5"
              />
            </svg>
            <svg
              className="absolute inset-0 w-full h-full spin-rev opacity-10"
              viewBox="0 0 280 280"
            >
              <circle
                cx="140"
                cy="140"
                r="108"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="0.6"
                strokeDasharray="3 9"
              />
              <polygon
                points="140,12 160,75 228,75 174,114 194,178 140,140 86,178 106,114 52,75 120,75"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="0.5"
              />
            </svg>

            {/* Photo */}
            <div
              className="float-prof relative z-10 w-52 h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden"
              style={{
                border: "3px solid rgba(0,212,255,0.25)",
                boxShadow:
                  "0 0 40px rgba(0,212,255,0.12), 0 20px 60px rgba(0,0,0,0.7)",
              }}
            >
              <img
                src="/professor.png"
                alt="প্রফেসর মোখতার আহমাদ"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.parentNode.style.background =
                    "linear-gradient(135deg,#0a1a2e,#061219)";
                  e.target.style.display = "none";
                }}
              />
            </div>
          </div>

          {/* Text col */}
          <div className="flex-1 text-center lg:text-left">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 justify-center lg:justify-start mb-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#00d4ff]" />
              <span
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 12,
                  color: "#00d4ff",
                  letterSpacing: "0.2em",
                }}
              >
                বিশেষ সুযোগ
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#00d4ff]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: "clamp(22px, 3.5vw, 36px)",
                fontWeight: 700,
                color: "#e0f8ff",
                lineHeight: 1.5,
                marginBottom: 12,
                textShadow: "0 0 30px rgba(0,212,255,0.15)",
              }}
            >
              প্রফেসর মোখতার আহমাদ এর সাথে{" "}
              <span style={{ color: "#00d4ff" }}>সাক্ষাৎ</span> করতে চাইলে ক্লিক
              করুন।
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 15,
                color: "rgba(180,240,255,0.5)",
                lineHeight: 1.8,
                marginBottom: 32,
                maxWidth: 480,
              }}
            >
              আবেদন ফর্ম পূরণ করুন। যোগ্য প্রার্থীদের নির্বাচন করে সরাসরি
              যোগাযোগ করা হবে ইন-শা-আল্লাহ।
            </motion.p>

            <motion.button
              ref={btnRef}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/meet/form")}
              className="relative overflow-hidden px-10 py-4 rounded-2xl font-bold text-base"
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                background: "linear-gradient(135deg, #00b4d8, #00d4ff)",
                color: "#04080b",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              {/* Shimmer overlay */}
              <span
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
                  animation: "shimmer-btn 2s ease-in-out infinite",
                }}
              />
              <style>{`
                @keyframes shimmer-btn {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(100%); }
                }
              `}</style>
              <span className="relative z-10">আবেদন করুন →</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
