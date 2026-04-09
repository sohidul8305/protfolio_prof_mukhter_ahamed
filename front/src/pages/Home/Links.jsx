import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import links from "../../assets/links2.png";

gsap.registerPlugin(ScrollTrigger);

// ── Replace with your actual image ───────────────────────
// import photo from "../assets/links-photo.png";
const photo = links;

// ── Social data ───────────────────────────────────────────
const leftCards = [
  {
    name: "Facebook",
    desc: "Follow the official page for latest updates & lectures.",
    count: "9.7M+",
    label: "Followers",
    href: "#",
    color: "#1877F2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97h-1.514c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    desc: "Catch short clips, trends & daily reminders.",
    count: "1.3M+",
    label: "Followers",
    href: "#",
    color: "#010101",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    desc: "Behind-the-scenes moments & exclusive content.",
    count: "612K+",
    label: "Followers",
    href: "#",
    color: "#E1306C",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
];

const rightCards = [
  {
    name: "YouTube",
    desc: "Subscribe for full lectures, talks & live sessions.",
    count: "3.43M+",
    label: "Subscribers",
    href: "#",
    color: "#FF0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    desc: "Real-time news, thoughts & Islamic insights.",
    count: "129K+",
    label: "Followers",
    href: "#",
    color: "#000000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    desc: "Join the channel for exclusive updates & content.",
    count: "100K+",
    label: "Subscribers",
    href: "#",
    color: "#25D366",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

// ── Social Card ───────────────────────────────────────────
function SocialCard({ platform, index, side }) {
  const fromX = side === "left" ? -60 : 60;

  return (
    <motion.a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: fromX, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.03, x: side === "left" ? 4 : -4 }}
      className="group flex items-center gap-3 w-full rounded-xl border border-white/10 bg-white/[0.035] backdrop-blur-sm px-4 py-3.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:border-white/25 hover:bg-white/[0.07] transition-colors duration-300 cursor-pointer"
    >
      {/* Icon */}
      <div
        className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
        style={{
          backgroundColor: platform.color + "22",
          color: platform.color,
          border: `1px solid ${platform.color}33`,
        }}
      >
        {platform.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-xs font-semibold tracking-wide leading-tight">
          {platform.name}
        </p>
        <p className="text-white/35 text-[10px] leading-snug mt-0.5 line-clamp-2">
          {platform.desc}
        </p>
      </div>

      {/* Count */}
      <div
        className={`shrink-0 text-right ${side === "left" ? "pl-2 border-l border-white/10" : "pr-0"}`}
      >
        <p className="text-white text-sm font-light tabular-nums leading-tight">
          {platform.count}
        </p>
        <p className="text-white/30 text-[9px] uppercase tracking-widest mt-0.5">
          {platform.label}
        </p>
      </div>

      {/* Hover shimmer line */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1.5px] rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${platform.color}, transparent)`,
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      />
    </motion.a>
  );
}

// ── Main ──────────────────────────────────────────────────
const Links = () => {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    if (!photoRef.current) return;
    gsap.fromTo(
      photoRef.current,
      { opacity: 0, y: 40, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: photoRef.current,
          start: "top 80%",
          once: true,
        },
      },
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black pt-5  px-6 overflow-hidden"
    >
      {/* Background lines */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-white/[0.035]"
            style={{ top: `${15 + i * 17}%`, left: 0, right: 0 }}
          />
        ))}
      </div>

      {/* Radial glow behind center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.025] blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-white/35" />
            <span className="text-white/20 text-[10px] uppercase tracking-[0.45em]">
              Connect
            </span>
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-white/35" />
          </div>
          <h2 className="text-white text-2xl md:text-3xl font-light tracking-[0.1em] uppercase">
            Follow Along
          </h2>
          <div className="mt-3 h-px w-10 bg-white/20 mx-auto" />
        </motion.div>

        {/* Three-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center">
          {/* ── Left cards ── */}
          <div className="flex flex-col gap-4">
            {leftCards.map((p, i) => (
              <SocialCard key={p.name} platform={p} index={i} side="left" />
            ))}
          </div>

          {/* ── Center photo ── */}
          {/* ── Center photo ── */}
          <div ref={photoRef} className="opacity-0 flex justify-center">
            <div className="relative flex items-center justify-center">
              {/* Soft glow behind image */}
              <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-white/[0.04] blur-3xl rounded-full pointer-events-none" />

              {/* Image (NO border, NO clipping) */}
              <img
                src={photo}
                alt="Profile"
                className="relative w-60 md:w-[420px] object-contain select-none pointer-events-none drop-shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
                draggable={false}
              />

              {/* Floating dots (optional, keep for style) */}
              {[
                "-top-3 -left-3",
                "-top-3 -right-3",
                "-bottom-3 -left-3",
                "-bottom-3 -right-3",
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute ${pos} w-1.5 h-1.5 rounded-full bg-white/40`}
                />
              ))}
            </div>
          </div>

          {/* ── Right cards ── */}
          <div className="flex flex-col gap-4">
            {rightCards.map((p, i) => (
              <SocialCard key={p.name} platform={p} index={i} side="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Links;
