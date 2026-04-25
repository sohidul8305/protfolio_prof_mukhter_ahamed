import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ── Stagger children helper ──────────────────────────────────────────────────
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.25 } },
};

// ── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      key="lightbox-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      {/* Prev */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
        aria-label="Previous"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Image */}
      <motion.div
        key={item._id}
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-4xl w-full mx-16 md:mx-24"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
        />
        {/* Caption bar */}
        <div className="mt-4 flex items-center justify-between px-1">
          <div>
            <p className="text-white font-semibold text-lg leading-tight">
              {item.title}
            </p>
            {item.category && (
              <span className="text-xs uppercase tracking-widest text-blue-400 font-medium mt-0.5 inline-block">
                {item.category}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors ml-4 p-1.5 rounded-full hover:bg-white/10"
            aria-label="Close"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Next */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
        aria-label="Next"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function GalleryHome() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [loading, setLoading] = useState(true);

  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: "-60px" });

  useEffect(() => {
    fetch(`${API}/gallery`)
      .then((r) => r.json())
      .then((d) => {
        setItems(d);
        const cats = [
          "all",
          ...new Set(d.map((i) => i.category).filter(Boolean)),
        ];
        setCategories(cats);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered =
    active === "all" ? items : items.filter((i) => i.category === active);

  // Lightbox navigation
  const openLightbox = (idx) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevItem = () =>
    setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const nextItem = () => setLightboxIdx((i) => (i + 1) % filtered.length);

  // Limit to 8 items on homepage for the bento grid
  const preview = filtered.slice(0, 8);

  return (
    <>
      <section
        id="gallery-home"
        className="relative bg-[#080a0f] py-20 px-4 md:px-12 overflow-hidden"
      >
        {/* Ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at center, #1d4ed8 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          {/* ── Header ── */}
          <div ref={headingRef} className="mb-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-end gap-4 flex-wrap"
            >
              <div>
                <p className="text-blue-500 text-xs font-bold uppercase tracking-[0.25em] mb-2">
                  Visual Stories
                </p>
                <h2
                  className="text-4xl md:text-5xl font-black text-white leading-none"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Gallery{" "}
                  <span
                    style={{
                      WebkitTextStroke: "1.5px #3b82f6",
                      color: "transparent",
                    }}
                  >
                    Collection
                  </span>
                </h2>
              </div>
              {/* Count badge */}
              {filtered.length > 0 && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="mb-1 inline-flex items-center gap-1.5 bg-blue-600/15 border border-blue-500/25 text-blue-400 text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block animate-pulse" />
                  {filtered.length} photos
                </motion.span>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 0.5, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-gray-500 mt-3 text-sm max-w-md"
            >
              Moments from our events and programs — hover to explore.
            </motion.p>
          </div>

          {/* ── Category Pills ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
                  active === cat
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300 bg-white/[0.04] border border-white/10 hover:border-white/20"
                }`}
              >
                {active === cat && (
                  <motion.span
                    layoutId="pill-active"
                    className="absolute inset-0 rounded-full bg-blue-600"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </motion.div>

          {/* ── Gallery Grid ── */}
          {loading ? (
            // Skeleton
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/[0.04] animate-pulse aspect-[4/3]"
                />
              ))}
            </div>
          ) : preview.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-gray-600">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="mb-4 opacity-40"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <p className="text-sm">No photos in this category yet.</p>
            </div>
          ) : (
            <motion.div
              layout
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
            >
              <AnimatePresence mode="popLayout">
                {preview.map((item, idx) => (
                  <motion.div
                    key={item._id}
                    variants={cardVariant}
                    layout
                    className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-[4/3]"
                    onClick={() => openLightbox(idx)}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category chip */}
                    {item.category && (
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-widest bg-black/50 text-blue-300 border border-blue-500/30 rounded-full px-2 py-0.5 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.category}
                      </span>
                    )}

                    {/* Title */}
                    <div className="absolute bottom-0 inset-x-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-white text-sm font-semibold leading-snug line-clamp-2">
                        {item.title}
                      </p>
                    </div>

                    {/* Expand icon */}
                    <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/20">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                      >
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── View All CTA ── */}
          {items.length > 8 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-10 flex justify-center"
            >
              <a
                href="#gallery"
                className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-blue-500/40 text-blue-400 text-sm font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
              >
                View full gallery
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Lightbox Portal ── */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <Lightbox
            item={filtered[lightboxIdx]}
            onClose={closeLightbox}
            onPrev={prevItem}
            onNext={nextItem}
          />
        )}
      </AnimatePresence>
    </>
  );
}
