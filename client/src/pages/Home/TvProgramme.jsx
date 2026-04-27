import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import etvLogo from "../../assets/Etv.png";
import bvLogo from "../../assets/bvision.png";
import quranicGeniusImg from "../../assets/qgenius.jpeg";
import quranerAloImg from "../../assets/QuranerAlo.jpeg";

const programmes = [
  {
    id: 1,
    title: "Quranic Genius",
    channel: "Ekhushey ETV",
    description:
      "An acclaimed Islamic knowledge programme testing participants on their deep understanding of the Holy Quran — its verses, meanings, and wisdom.",
    badge: "Knowledge · Competition",
    accent: "#00BFFF",
    glow: "rgba(0,191,255,0.18)",
    logo: etvLogo,
    image: quranicGeniusImg,
    link: "https://quranicgenius.com/",
  },
  {
    id: 2,
    title: "Quraner Alo",
    channel: "Banglavision",
    description:
      "A soul-enriching programme bringing the light of the Quran to millions of viewers — exploring tafsir, recitation, and spiritual reflection.",
    badge: "Spiritual · Education",
    accent: "#A78BFA",
    glow: "rgba(167,139,250,0.18)",
    logo: bvLogo,
    image: quranerAloImg,
    link: "https://quranicgenius.com/quraner-alo",
  },
];

function ProgrammeCard({ prog, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.15,
      }}
      className="relative group"
    >
      {/* Glow behind card */}
      <div
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"
        style={{ background: prog.glow }}
      />

      <div
        className="relative rounded-3xl overflow-hidden border"
        style={{
          borderColor: `${prog.accent}22`,
          background: "rgba(10,12,20,0.9)",
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px z-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${prog.accent}, transparent)`,
          }}
        />

        <div className="flex flex-col">
          {/* Image panel */}
          <div className="relative w-full h-72 md:h-96 overflow-hidden flex-shrink-0">
            {prog.image ? (
              <>
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
              </>
            ) : (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                style={{
                  background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, ${prog.glow} 100%)`,
                }}
              >
                <span className="text-5xl opacity-20">📺</span>
                <p
                  className="text-xs tracking-widest uppercase opacity-30"
                  style={{ color: prog.accent }}
                >
                  Add Programme Image
                </p>
              </div>
            )}

            {/* Bottom fade for content readability */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[rgba(10,12,20,0.5)] to-transparent" />

            {/* On-air badge */}
            <div
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md z-10"
              style={{
                background: "rgba(10,12,20,0.75)",
                border: `1px solid ${prog.accent}44`,
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: prog.accent }}
              />
              <span
                className="text-xs font-bold tracking-wider"
                style={{ color: prog.accent }}
              >
                ON AIR
              </span>
            </div>
          </div>

          {/* Content panel */}
          <div className="w-full p-8 lg:p-12 flex flex-col justify-center gap-5">
            {/* Badge */}
            <span
              className="inline-flex self-start items-center gap-1.5 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
              style={{
                background: `${prog.accent}18`,
                color: prog.accent,
                border: `1px solid ${prog.accent}33`,
                fontFamily: "Georgia, serif",
              }}
            >
              {prog.badge}
            </span>

            {/* Title */}
            <h3
              className="text-3xl lg:text-4xl font-black text-white leading-tight"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {prog.title}
            </h3>

            {/* Accent rule */}
            <div
              className="w-12 h-0.5 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${prog.accent}, transparent)`,
              }}
            />

            {/* Description */}
            <p
              className="text-gray-400 leading-relaxed text-sm lg:text-base"
              style={{ fontFamily: "Palatino Linotype, Palatino, serif" }}
            >
              {prog.description}
            </p>

            {/* Channel row + CTA */}
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 mt-2 pt-5"
              style={{ borderTop: `1px solid ${prog.accent}18` }}
            >
              {/* Logo + channel name */}
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl p-1.5 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: `1px solid ${prog.accent}33`,
                  }}
                >
                  <img
                    src={prog.logo}
                    alt={prog.channel}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">
                    {prog.channel}
                  </p>
                  <p className="text-gray-600 text-xs mt-0.5">
                    Television Programme
                  </p>
                </div>
              </div>

              {/* View Programme button */}
              <a
                href={prog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:ml-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300"
                style={{
                  background: `${prog.accent}18`,
                  border: `1px solid ${prog.accent}44`,
                  color: prog.accent,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = prog.accent;
                  e.currentTarget.style.color = "#000";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${prog.accent}18`;
                  e.currentTarget.style.color = prog.accent;
                }}
              >
                View Programme
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TvProgramme() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section
      className="relative py-24 px-4 md:px-12 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #000 0%, #050810 50%, #000 100%)",
      }}
      id="tv-programmes"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient blobs */}
      <div
        className="absolute top-1/4 left-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: "#00BFFF" }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: "#A78BFA" }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase text-gray-600 mb-3"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Media Appearances
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            TV{" "}
            <span
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.3)",
                color: "transparent",
              }}
            >
              Programmes
            </span>
          </h2>
          <p
            className="text-gray-500 mt-4 max-w-md text-sm leading-relaxed"
            style={{ fontFamily: "Palatino Linotype, serif" }}
          >
            Featured on leading Bengali television channels, sharing the wisdom
            and light of the Quran with audiences across Bangladesh.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col gap-8">
          {programmes.map((prog, i) => (
            <ProgrammeCard key={prog.id} prog={prog} index={i} />
          ))}
        </div>

        {/* Footer quote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-700 text-xs mt-14 tracking-widest uppercase"
          style={{ fontFamily: "Georgia, serif" }}
        >
          — Spreading the light of Quran through media —
        </motion.p>
      </div>
    </section>
  );
}
