import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import sir from "../../assets/about.png";

// ─── Social Data ─────────────────────────────────────────────────────────────
const socials = [
  {
    id: "facebook",
    name: "Facebook",
    desc: "Follow and like Official Facebook Page for the latest updates!",
    count: "9.7M+",
    label: "Followers",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: "tiktok",
    name: "TikTok",
    desc: "Catch the latest trends and updates—follow our official TikTok today!",
    count: "1.3M+",
    label: "Followers",
    color: "#00d4ff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.24 8.24 0 0 0 4.83 1.55V6.79a4.85 4.85 0 0 1-1.06-.1z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    desc: "Stay connected! Follow our Instagram for updates and exclusive moments!",
    count: "612K+",
    label: "Followers",
    color: "#E1306C",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "Youtube",
    desc: "Don't miss out—like, subscribe, and hit the bell on our YouTube channel!",
    count: "3.43M+",
    label: "Subscribers",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: "twitter",
    name: "Twitter",
    desc: "Stay updated—follow our official Twitter account for real-time news and insights!",
    count: "129k+",
    label: "Followers",
    color: "#1DA1F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    name: "Telegram",
    desc: "Stay connected! Follow and join our official Telegram channel for exciting content",
    count: "100+",
    label: "Subscribers",
    color: "#0088CC",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
];

// ─── Islamic Geometric Background SVG ────────────────────────────────────────
function IslamicBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Deep dark base */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      {/* Subtle gold geometric overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="islamic-star"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            {/* 8-pointed star */}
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
            {/* Corner dots */}
            <circle cx="0" cy="0" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="80" cy="0" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="0" cy="80" r="1.5" fill="#00d4ff" opacity="0.6" />
            <circle cx="80" cy="80" r="1.5" fill="#00d4ff" opacity="0.6" />
          </pattern>
          <pattern
            id="arabic-arch"
            x="0"
            y="0"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M80,10 Q120,40 120,80 Q120,130 80,150 Q40,130 40,80 Q40,40 80,10 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.5"
              opacity="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-star)" />
        <rect
          width="100%"
          height="100%"
          fill="url(#arabic-arch)"
          opacity="0.3"
        />
      </svg>

      {/* Radial glow from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(0,212,255,0.06)_0%,transparent_70%)]" />

      {/* Top and bottom arch borders */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-40" />

      {/* Corner arabesque motifs */}
      {[
        "top-0 left-0",
        "top-0 right-0 rotate-90",
        "bottom-0 right-0 rotate-180",
        "bottom-0 left-0 -rotate-90",
      ].map((pos, i) => (
        <svg
          key={i}
          className={`absolute ${pos} w-40 h-40 opacity-10`}
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,0 Q50,0 50,50 Q50,0 100,0"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="1"
          />
          <path
            d="M0,0 Q30,0 30,30 Q15,15 0,0"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="0.8"
          />
          <path
            d="M10,0 Q40,10 40,40 Q40,10 70,0"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="0.5"
          />
          <circle cx="0" cy="0" r="4" fill="#00d4ff" opacity="0.5" />
        </svg>
      ))}
    </div>
  );
}

// ─── Social Card ──────────────────────────────────────────────────────────────
function SocialCard({ social, index }) {
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(cardRef.current, {
      scale: 1.03,
      y: -4,
      boxShadow: `0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px ${social.color}55`,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      scale: 1,
      y: 0,
      boxShadow: "0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,212,255,0.15)",
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center gap-4 p-5 rounded-2xl cursor-pointer overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(20,20,20,0.95) 0%, rgba(15,15,15,0.98) 100%)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,212,255,0.15)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Islamic mini-arch accent top border */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${social.color}88, transparent)`,
        }}
      />

      {/* Icon */}
      <div
        className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${social.color}22, ${social.color}44)`,
          border: `1px solid ${social.color}44`,
          color: social.color,
        }}
      >
        {social.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <h3
          className="font-bold text-base leading-tight mb-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#e0f8ff",
            letterSpacing: "0.02em",
          }}
        >
          {social.name}
        </h3>
        <p
          className="text-xs leading-relaxed"
          style={{
            color: "rgba(180,240,255,0.5)",
            fontFamily: "'Lato', sans-serif",
          }}
        >
          {social.desc}
        </p>
      </div>

      {/* Divider */}
      <div
        className="w-px self-stretch mx-1"
        style={{ background: "rgba(0,212,255,0.2)" }}
      />

      {/* Count */}
      <div className="flex-shrink-0 text-right">
        <div
          className="font-black text-xl leading-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#00d4ff",
            letterSpacing: "-0.02em",
          }}
        >
          {social.count}
        </div>
        <div
          className="text-xs mt-1"
          style={{
            color: "rgba(180,240,255,0.45)",
            fontFamily: "'Lato', sans-serif",
          }}
        >
          {social.label}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Links() {
  const headerRef = useRef(null);
  const bismillahRef = useRef(null);

  useEffect(() => {
    // GSAP entrance for bismillah text
    gsap.fromTo(
      bismillahRef.current,
      { opacity: 0, scaleX: 0.6 },
      {
        opacity: 1,
        scaleX: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.3,
      },
    );

    // Floating animation for the image
    gsap.to("#sheikh-image", {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Shimmer on gold lines
    gsap.to(".cyan-shimmer", {
      backgroundPosition: "200% center",
      duration: 3,
      repeat: -1,
      ease: "none",
    });
  }, []);

  const left = socials.slice(0, 3);
  const right = socials.slice(3);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
      style={{ fontFamily: "'Lato', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700;800&family=Lato:wght@300;400;700&display=swap');

        .cyan-text {
          background: linear-gradient(135deg, #00d4ff 0%, #7eeeff 50%, #00d4ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .cyan-shimmer {
          background: linear-gradient(
            90deg,
            rgba(0,212,255,0.15) 0%,
            rgba(0,212,255,0.5) 50%,
            rgba(0,212,255,0.15) 100%
          );
          background-size: 200% auto;
        }
      `}</style>

      {/* Islamic BG */}
      <IslamicBackground />

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Bismillah Header */}
        <div className="text-center pt-8 pb-2 px-4">
          <div ref={bismillahRef} className="inline-block">
            <p
              className="text-3xl mb-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#00d4ff",
                textShadow: "0 0 30px rgba(0,212,255,0.4)",
                letterSpacing: "0.1em",
              }}
            >
              Social
            </p>
          </div>
          <div className="cyan-shimmer h-px w-64 mx-auto rounded-full mt-2" />
        </div>

        {/* Main Grid: cards | image | cards */}
        <div
          ref={headerRef}
          className="flex-1 flex items-center justify-center px-4 py-6 gap-6 lg:gap-10"
        >
          {/* Left Cards */}
          <div className="hidden lg:flex flex-col gap-4 w-80 xl:w-96">
            {left.map((s, i) => (
              <SocialCard key={s.id} social={s} index={i} />
            ))}
          </div>

          {/* Center Image */}
          <div className="relative flex-shrink-0 flex flex-col items-center">
            {/* Arch frame behind image */}
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
              <svg
                viewBox="0 0 340 500"
                className="w-full h-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M30,500 L30,200 Q30,30 170,30 Q310,30 310,200 L310,500"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                />
                <path
                  d="M60,500 L60,210 Q60,70 170,70 Q280,70 280,210 L280,500"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="0.8"
                />
                {/* Arch ornament */}
                <circle
                  cx="170"
                  cy="30"
                  r="8"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1"
                />
                <circle cx="170" cy="30" r="3" fill="#00d4ff" />
                <line
                  x1="110"
                  y1="80"
                  x2="130"
                  y2="80"
                  stroke="#00d4ff"
                  strokeWidth="0.8"
                />
                <line
                  x1="210"
                  y1="80"
                  x2="230"
                  y2="80"
                  stroke="#00d4ff"
                  strokeWidth="0.8"
                />
              </svg>
            </div>

            {/* Glow behind person */}
            <div
              className="absolute bottom-0 w-64 h-80 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />

            {/* Person image */}
            <motion.div
              id="sheikh-image"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative z-10"
            >
              <img
                src={sir}
                alt="Sheikh"
                className="w-[260px] lg:w-[320px] xl:w-[360px] object-contain object-bottom drop-shadow-2xl"
                style={{
                  filter:
                    "drop-shadow(0 30px 60px rgba(0,0,0,0.8)) drop-shadow(0 0 40px rgba(0,212,255,0.12))",
                  maxHeight: "520px",
                }}
              />
            </motion.div>

            {/* Name tag below image */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="relative z-10 mt-3 text-center"
            >
              <div className="cyan-shimmer px-6 py-2 rounded-full border border-[#00d4ff33]">
                <span
                  className="cyan-text font-bold text-sm tracking-widest uppercase"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Official Social Links
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Cards */}
          <div className="hidden lg:flex flex-col gap-4 w-80 xl:w-96">
            {right.map((s, i) => (
              <SocialCard key={s.id} social={s} index={i + 3} />
            ))}
          </div>
        </div>

        {/* Mobile: all cards stacked below */}
        <div className="lg:hidden flex flex-col gap-3 px-4 pb-8">
          {socials.map((s, i) => (
            <SocialCard key={s.id} social={s} index={i} />
          ))}
        </div>

        {/* Footer */}
        <div className="text-center pb-6 px-4">
          <div className="cyan-shimmer h-px w-48 mx-auto rounded-full mb-4" />
          <p
            className="text-xs"
            style={{
              color: "rgba(0,212,255,0.4)",
              fontFamily: "'Lato', sans-serif",
              letterSpacing: "0.15em",
            }}
          >
            &nbsp; Peace &nbsp;
          </p>
        </div>
      </div>
    </div>
  );
}
