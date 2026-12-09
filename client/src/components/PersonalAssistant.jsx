import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

const API = import.meta.env.VITE_API_URL || "http://localhost:3030/api";
// সব বার্তা এই নাম্বারে যাবে
const RECEIVER_NUMBER = "+8801703005000";
import img from "../assets/muradshek.png";

/* ─────────────────────────────────────────────
   ডেটা (Responsibilities, Skills, Stats)
   ───────────────────────────────────────────── */
const RESPONSIBILITIES = [
  {
    title: "Media Department Management",
    titleBn: "মিডিয়া বিভাগ পরিচালনা",
    desc: "মিডিয়া বিভাগের সামগ্রিক কার্যক্রম পরিচালনা, কাজের পরিকল্পনা, টিম সমন্বয় এবং বিভিন্ন প্রজেক্টের বাস্তবায়ন তদারকি করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Media Planning & Direction",
    titleBn: "মিডিয়া পরিকল্পনা ও নির্দেশনা",
    desc: "বিভিন্ন অনুষ্ঠান, প্রোগ্রাম, সফর ও বিশেষ আয়োজনের মিডিয়া পরিকল্পনা তৈরি এবং প্রয়োজন অনুযায়ী মিডিয়া কার্যক্রম পরিচালনা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: "Video Production & Editing",
    titleBn: "ভিডিও প্রোডাকশন ও এডিটিং",
    desc: "ভিডিওগ্রাফি, ভিডিও এডিটিং, কালার গ্রেডিং, অডিও এডিটিং এবং প্রয়োজনীয় ভিজ্যুয়াল কনটেন্ট তৈরির কাজ করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <path d="M15 10l4.55-2.28A1 1 0 0 1 21 8.62v6.76a1 1 0 0 1-1.45.9L15 14" />
        <rect x="3" y="6" width="12" height="12" rx="2" />
      </svg>
    ),
  },
  {
    title: "Graphic Design & Visual Communication",
    titleBn: "গ্রাফিক ডিজাইন ও ভিজ্যুয়াল কমিউনিকেশন",
    desc: "বিভিন্ন প্রোগ্রাম, শিক্ষামূলক উদ্যোগ ও ডিজিটাল প্রচারণার জন্য পোস্টার, থাম্বনেইল, ব্যানার এবং অন্যান্য গ্রাফিক ডিজাইন তৈরি ও তদারকি করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <circle cx="13.5" cy="6.5" r="2.5" />
        <path d="M17 21l-5-5-3 3-4-4-2 2v3h14z" />
        <path d="M3 3h18v18H3z" />
      </svg>
    ),
  },
  {
    title: "Digital Media Management",
    titleBn: "ডিজিটাল মিডিয়া ম্যানেজমেন্ট",
    desc: "YouTube, Facebook-সহ বিভিন্ন ডিজিটাল প্ল্যাটফর্মে কনটেন্ট পরিকল্পনা, প্রকাশ, প্রচারণা এবং সামগ্রিক মিডিয়া কার্যক্রম পরিচালনা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: "Personal Assistance & Coordination",
    titleBn: "ব্যক্তিগত সহায়তা ও সমন্বয়",
    desc: "প্রফেসর মোখতার আহমাদ স্যারের ব্যক্তিগত সহকারী হিসেবে তাঁর বিভিন্ন পেশাগত কার্যক্রম, সফর, অনুষ্ঠান, যোগাযোগ এবং প্রয়োজনীয় কাজের সমন্বয়ে সহযোগিতা করা।",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="w-6 h-6"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const SKILLS = [
  "Media Management & Leadership",
  "Video Production & Direction",
  "Professional Video Editing",
  "Graphic Design & Visual Communication",
  "Photography & Videography",
  "Social Media Management",
  "Content Planning & Development",
  "Event & Program Coordination",
  "Digital Media Strategy",
];

const STATS = [
  { value: "6+", label: "পেশাগত দায়িত্ব" },
  { value: "9", label: "দক্ষতার ক্ষেত্র" },
  { value: "24/7", label: "সহযোগিতা" },
  { value: "100%", label: "নিবেদন" },
];

/* ─────────────────────────────────────────────
   ৪২টি লোকাল ইমেজ অটো-ইমপোর্ট (Gallery)
   ───────────────────────────────────────────── */
const imageModules = import.meta.glob("/src/assets/*.jpeg", {
  eager: true,
  import: "default",
});

const categoryFor = (num) => {
  if (num <= 10) return "Events";
  if (num <= 20) return "Workshops";
  if (num <= 30) return "Seminars";
  return "Moments";
};

const localImages = Object.entries(imageModules)
  .filter(([path]) => /geniusgelary/i.test(path))
  .map(([path, src]) => {
    const m = path.match(/\((\d+)\)/);
    return { src, num: m ? parseInt(m[1], 10) : 0 };
  })
  .sort((a, b) => a.num - b.num)
  .map(({ src, num }, idx) => {
    const n = num || idx + 1;
    return {
      _id: `local-${n}`,
      imageUrl: src,
      title: `Gallery ${n}`,
      category: categoryFor(n),
    };
  });

// প্রথমে কয়টি ছবি দেখাবে এবং প্রতিবার "আরও দেখুন" চাপলে কয়টি বাড়বে
const INITIAL_VISIBLE = 8;
const LOAD_STEP = 8;

/* ─────────────────────────────────────────────
   Gallery Component (একই ফাইলের ভেতরে)
   ───────────────────────────────────────────── */
function GallerySection() {
  const [items, setItems] = useState(localImages);
  const [active, setActive] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const categories = useMemo(() => {
    return ["all", ...new Set(items.map((i) => i.category).filter(Boolean))];
  }, [items]);

  const filtered = useMemo(() => {
    return active === "all"
      ? items
      : items.filter((i) => i.category === active);
  }, [active, items]);

  // শুধু visibleCount পর্যন্ত ছবি গ্রিডে দেখাবে
  const visibleItems = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );
  const hasMore = visibleCount < filtered.length;
  const canCollapse =
    !hasMore &&
    filtered.length > INITIAL_VISIBLE &&
    visibleCount > INITIAL_VISIBLE;

  const handleCategory = (cat) => {
    setActive(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const nextItem = useCallback(
    () => setLightboxIdx((i) => (i + 1) % filtered.length),
    [filtered.length],
  );
  const prevItem = useCallback(
    () => setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length),
    [filtered.length],
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextItem();
      if (e.key === "ArrowLeft") prevItem();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx, closeLightbox, nextItem, prevItem]);

  return (
    <section id="gallery" className="relative py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold mb-3 uppercase pa-bn">
            ভিজ্যুয়াল স্টোরিজ
          </p>
          <h2 className="pa-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Gallery <span className="text-[#00d4ff]">Collection</span>
          </h2>
        </div>

        {/* ক্যাটাগরি ফিল্টার বাটন */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "bg-[#00d4ff] text-[#020609] shadow-[0_0_15px_rgba(0,212,255,0.4)]"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {cat === "all" ? "All Photos" : cat}
            </button>
          ))}
        </div>

        {/* রেসপন্সিভ গ্রিড */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-[4/3] bg-white/[0.02] border border-white/5"
                onClick={() => setLightboxIdx(idx)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[#00d4ff] text-[10px] font-bold uppercase tracking-wider mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-white text-sm font-bold truncate">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* আরও দেখুন / কম দেখুন */}
        {(hasMore || canCollapse) && (
          <div className="flex flex-col items-center gap-3 mt-10">
            <p className="text-gray-500 text-xs pa-bn">
              {visibleItems.length} / {filtered.length} টি ছবি দেখানো হচ্ছে
            </p>
            {hasMore ? (
              <button
                onClick={() =>
                  setVisibleCount((c) =>
                    Math.min(c + LOAD_STEP, filtered.length),
                  )
                }
                className="pa-btn px-8 py-3 rounded-full text-sm font-bold bg-[#00d4ff] text-[#020609] shadow-[0_4px_20px_rgba(0,212,255,0.25)] pa-bn"
              >
                আরও দেখুন
              </button>
            ) : (
              <button
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="px-8 py-3 rounded-full text-sm font-semibold bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10 transition-all duration-300 pa-bn"
              >
                কম দেখুন
              </button>
            )}
          </div>
        )}
      </div>

      {/* লাইটবক্স */}
      <AnimatePresence>
        {lightboxIdx !== null && filtered[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-50 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevItem();
              }}
              className="absolute left-4 md:left-10 z-50 p-3 rounded-full bg-black/50 border border-white/10 text-white hover:bg-[#00d4ff] hover:text-[#020609] transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <motion.div
              key={filtered[lightboxIdx]._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full mx-4 md:mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIdx].imageUrl}
                alt={filtered[lightboxIdx].title}
                className="w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-lg font-bold">
                  {filtered[lightboxIdx].title}
                </h3>
                <p className="text-gray-400 text-sm">
                  {lightboxIdx + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextItem();
              }}
              className="absolute right-4 md:right-10 z-50 p-3 rounded-full bg-black/50 border border-white/10 text-white hover:bg-[#00d4ff] hover:text-[#020609] transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Main Component
   ───────────────────────────────────────────── */
export default function PersonalAssistant() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  // idle | loading | success | whatsapp | error | invalid
  const [status, setStatus] = useState("idle");
  const starRef = useRef(null);
  const topLineRef = useRef(null);

  useEffect(() => {
    gsap.to(topLineRef.current, {
      backgroundPosition: "200% center",
      duration: 4,
      repeat: -1,
      ease: "none",
    });
    gsap.to(starRef.current, {
      rotate: 360,
      duration: 40,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
  }, []);

  // বার্তার টেক্সট (SMS / WhatsApp এর জন্য)
  const buildText = () =>
    [
      "নতুন বার্তা (ওয়েবসাইট)",
      `নাম: ${form.name}`,
      form.email ? `ইমেইল: ${form.email}` : null,
      form.phone ? `ফোন: ${form.phone}` : null,
      `বার্তা: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // নাম + বার্তা লাগবে, আর ইমেইল বা ফোনের মধ্যে যেকোনো একটি লাগবে
    if (!form.name || !form.message || (!form.email && !form.phone)) {
      setStatus("invalid");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(`${API}/personal-assistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sendTo: RECEIVER_NUMBER,
          text: buildText(),
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      // ব্যাকএন্ড কাজ না করলে WhatsApp খুলে ওই নাম্বারে বার্তা প্রি-ফিল হবে
      const waLink = `https://wa.me/${RECEIVER_NUMBER.replace(
        /\D/g,
        "",
      )}?text=${encodeURIComponent(buildText())}`;
      const win = window.open(waLink, "_blank");
      if (win) {
        setStatus("whatsapp");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#020609] font-sans scroll-smooth">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,600&display=swap');
        .pa-heading { font-family: 'Space Grotesk', 'Anek Bangla', sans-serif; }
        .pa-bn { font-family: 'Anek Bangla', sans-serif; }
        .pa-quote { font-family: 'Cormorant Garamond', serif; }
        .pa-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .pa-card:hover { transform: translateY(-8px); border-color: rgba(0, 212, 255, 0.4) !important; box-shadow: 0 20px 50px rgba(0, 212, 255, 0.15) !important; }
        .pa-skill { transition: all 0.3s ease; }
        .pa-skill:hover { transform: translateY(-3px) scale(1.05); border-color: rgba(0, 212, 255, 0.6) !important; background: rgba(0, 212, 255, 0.15) !important; color: #ffffff !important; box-shadow: 0 8px 24px rgba(0, 212, 255, 0.2); }
        .pa-input { transition: all 0.3s ease; }
        .pa-input::placeholder { color: rgba(180, 240, 255, 0.3); }
        .pa-input:focus { outline: none; border-color: rgba(0, 212, 255, 0.6) !important; box-shadow: 0 0 0 4px rgba(0, 212, 255, 0.1); background: rgba(0, 212, 255, 0.08) !important; }
        .pa-btn { transition: all 0.3s ease; }
        .pa-btn:hover { transform: translateY(-2px); box-shadow: 0 15px 35px rgba(0, 212, 255, 0.4) !important; filter: brightness(1.1); }
        @keyframes pa-shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .pa-shimmer { background: linear-gradient(90deg, rgba(0,212,255,0) 0%, rgba(0,212,255,0.8) 50%, rgba(0,212,255,0) 100%); background-size: 200% auto; animation: pa-shimmer 4s linear infinite; }
        @keyframes spin-slow { 100% { transform: rotate(360deg); } }
      `}</style>

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="pa-star"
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
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pa-star)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(0,212,255,0.1)_0%,transparent_70%)]" />
        <div
          ref={starRef}
          className="absolute -top-32 -right-32 w-[420px] h-[420px] opacity-[0.05]"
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

      <div
        ref={topLineRef}
        className="pa-shimmer h-[2px] w-full relative z-10"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-20">
        {/* HERO SECTION (id="home") */}
        <motion.div
          id="home"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16 mb-20 lg:mb-32 scroll-mt-24"
        >
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-[#00d4ff]/10 border border-[#00d4ff]/20">
              <svg viewBox="0 0 32 32" className="w-4 h-4 text-[#00d4ff]">
                <polygon
                  points="16,2 19,11 28,11 21,17 24,26 16,20 8,26 11,17 4,11 13,11"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="text-[#00d4ff] text-xs tracking-[0.2em] font-semibold uppercase pa-bn">
                পার্সোনাল অ্যাসিস্ট্যান্ট
              </span>
            </div>
            <h1 className="pa-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              মুরাদ শেখ
            </h1>
            <p className="text-[#00d4ff] text-sm sm:text-base font-semibold tracking-wide mb-6 pa-bn">
              Media Director &nbsp;•&nbsp; Personal Assistant to Prof. Mokhter
              Ahmad
            </p>
            <p className="pa-bn text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              আমি মুরাদ শেখ — একজন মিডিয়া প্রফেশনাল, ভিডিও এডিটর, গ্রাফিক
              ডিজাইনার এবং মিডিয়া পরিচালক। বর্তমানে প্রফেসর মোখতার আহমাদ
              স্যারের মিডিয়া ডিপার্টমেন্টের পরিচালক এবং তাঁর ব্যক্তিগত সহকারী
              হিসেবে দায়িত্ব পালন করছি।
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              {["facebook", "youtube", "linkedin", "instagram"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-gray-400 hover:text-[#00d4ff] hover:border-[#00d4ff]/50 hover:bg-[#00d4ff]/10 transition-all duration-300"
                  >
                    <span className="capitalize text-xs font-bold">
                      {social[0]}
                    </span>
                  </a>
                ),
              )}
            </div>

            {/* নেভিগেশন মেনু */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8">
              <a
                href="#home"
                className="text-gray-400 hover:text-[#00d4ff] text-sm font-bold uppercase tracking-wider transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-400 hover:text-[#00d4ff] text-sm font-bold uppercase tracking-wider transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#gallery"
                className="text-gray-400 hover:text-[#00d4ff] text-sm font-bold uppercase tracking-wider transition-colors duration-300 relative group"
              >
                Gallery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00d4ff] transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a
                href="#contact"
                className="text-gray-400 hover:text-[#00d4ff] text-sm font-bold uppercase tracking-wider transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="flex-shrink-0 relative flex items-center justify-center">
            <div
              className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full border border-dashed border-[#00d4ff]/30"
              style={{ animation: "spin-slow 20s linear infinite" }}
            />
            <div className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] rounded-full border border-[#00d4ff]/10" />
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden relative z-10 p-1 bg-gradient-to-tr from-[#00d4ff] to-transparent shadow-[0_0_50px_rgba(0,212,255,0.3)]">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#020609] bg-[#0a1520]">
                <img
                  src={img}
                  alt="Murad Sheikh"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* STATS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 lg:mb-32"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-6 text-center bg-white/[0.02] border border-white/5 hover:border-[#00d4ff]/30 transition-colors duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold mb-2 text-[#00d4ff] pa-heading">
                {s.value}
              </div>
              <div className="text-gray-400 text-xs sm:text-sm pa-bn">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* ABOUT */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl p-8 sm:p-12 mb-20 lg:mb-32 relative overflow-hidden bg-gradient-to-br from-[#00d4ff]/[0.05] to-transparent border border-[#00d4ff]/10 scroll-mt-24"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00d4ff]/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#00d4ff]" />
            <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold uppercase pa-bn">
              পরিচিতি
            </p>
          </div>
          <h2 className="pa-heading text-2xl sm:text-3xl font-bold text-white mb-6">
            আমার সম্পর্কে
          </h2>
          <div className="space-y-5 max-w-4xl">
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed pa-bn">
              মিডিয়া, সৃজনশীলতা ও ডিজিটাল কনটেন্ট নির্মাণের প্রতি আগ্রহ থেকেই
              আমার এই পেশাগত পথচলা। পরিকল্পনা থেকে শুরু করে কনটেন্ট প্রোডাকশন,
              ভিডিওগ্রাফি, ভিডিও এডিটিং এবং ডিজিটাল প্ল্যাটফর্মে কনটেন্ট প্রকাশ
              পর্যন্ত বিভিন্ন কাজে আমি সক্রিয়ভাবে যুক্ত।
            </p>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed pa-bn">
              প্রফেসর মোখতার আহমাদ স্যারের সাথে মিডিয়া বিভাগের নেতৃত্ব দেওয়া
              এবং তাঁর ব্যক্তিগত সহকারী হিসেবে কাজ করার সুযোগ আমার জন্য একটি
              বিশেষ দায়িত্ব ও সম্মানের বিষয়।
            </p>
          </div>
        </motion.div>

        {/* RESPONSIBILITIES */}
        <div className="mb-20 lg:mb-32 pt-10">
          <div className="text-center mb-12">
            <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold mb-3 uppercase pa-bn">
              আমার পেশাগত দায়িত্ব
            </p>
            <h2 className="pa-heading text-3xl sm:text-4xl font-bold text-white">
              My Professional Responsibilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {RESPONSIBILITIES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="pa-card rounded-2xl p-6 sm:p-8 bg-white/[0.02] border border-white/5 relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[#00d4ff] group-hover:scale-110 transition-transform duration-300 relative z-10">
                  {r.icon}
                </div>
                <h3 className="pa-heading text-lg font-bold text-white mb-2 relative z-10">
                  {r.title}
                </h3>
                <p className="text-[#00d4ff] text-xs font-semibold mb-4 opacity-90 relative z-10 pa-bn">
                  {r.titleBn}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10 pa-bn">
                  {r.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ✅ GALLERY SECTION (এখানে ৪২টি ছবি আসবে) */}
        <GallerySection />

        {/* SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 lg:mb-32"
        >
          <div className="text-center mb-10">
            <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold mb-3 uppercase pa-bn">
              দক্ষতা
            </p>
            <h2 className="pa-heading text-3xl sm:text-4xl font-bold text-white">
              Skills & Expertise
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            {SKILLS.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="pa-skill px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-white/10 text-gray-300"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* VISION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-14 mb-20 lg:mb-32 relative overflow-hidden text-center bg-gradient-to-b from-[#00d4ff]/10 to-transparent border border-[#00d4ff]/20 shadow-[0_0_80px_rgba(0,212,255,0.1)]"
        >
          <div className="pa-quote absolute top-6 left-8 opacity-10 select-none text-[#00d4ff] text-8xl leading-none">
            "
          </div>
          <div className="pa-quote absolute bottom-6 right-8 opacity-10 select-none text-[#00d4ff] text-8xl leading-none rotate-180">
            "
          </div>
          <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold mb-4 uppercase relative z-10 pa-bn">
            আমার লক্ষ্য
          </p>
          <h2 className="pa-heading text-3xl sm:text-4xl font-bold text-white mb-6 relative z-10">
            My Vision
          </h2>
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 relative z-10 pa-bn">
            আমার লক্ষ্য হলো সৃজনশীলতা, দক্ষতা ও দায়িত্বশীলতার সমন্বয়ে এমন
            মানসম্মত মিডিয়া কনটেন্ট তৈরি করা, যা জ্ঞান, শিক্ষা ও ইতিবাচক বার্তা
            মানুষের কাছে পৌঁছে দিতে কার্যকর ভূমিকা রাখবে।
          </p>
          <div className="h-px w-32 mx-auto mb-8 bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent relative z-10" />
          <p className="pa-quote text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#00d4ff] relative z-10 italic">
            "মিডিয়া শুধু প্রচারের মাধ্যম নয়; সঠিক পরিকল্পনা ও দায়িত্বশীল
            ব্যবহারের মাধ্যমে এটি একটি অর্থবহ পরিবর্তনের শক্তিশালী মাধ্যম হয়ে
            উঠতে পারে।"
          </p>
        </motion.div>

        {/* CONTACT FORM */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto rounded-3xl p-6 sm:p-10 bg-white/[0.02] border border-white/5 backdrop-blur-sm scroll-mt-24"
        >
          <div className="text-center mb-8">
            <p className="text-[#00d4ff] text-xs tracking-[0.25em] font-semibold mb-3 uppercase pa-bn">
              যোগাযোগ
            </p>
            <h2 className="pa-heading text-3xl font-bold text-white mb-2">
              যোগাযোগ করুন
            </h2>
            <p className="text-gray-400 text-sm pa-bn">
              মিডিয়া, সহযোগিতা বা যেকোনো প্রয়োজনে সরাসরি বার্তা পাঠান।
            </p>
          </div>
          {status === "success" || status === "whatsapp" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6 py-10 rounded-2xl bg-[#00d4ff]/5 border border-[#00d4ff]/20 text-center"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[#00d4ff]/20 border border-[#00d4ff]/30 text-[#00d4ff]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-6 h-6"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="text-[#00d4ff] text-base font-semibold pa-bn">
                {status === "whatsapp"
                  ? "WhatsApp খোলা হয়েছে, সেখানে 'Send' চাপলেই বার্তা পৌঁছে যাবে।"
                  : "আপনার বার্তা পাঠানো হয়েছে। জাযাকাল্লাহ খাইর।"}
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="আপনার নাম *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="pa-input pa-bn w-full px-5 py-3.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white"
                />
                <input
                  type="email"
                  placeholder="ইমেইল"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="pa-input pa-bn w-full px-5 py-3.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white"
                />
              </div>
              <input
                type="tel"
                placeholder="ফোন নম্বর"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="pa-input pa-bn w-full px-5 py-3.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white"
              />
              <textarea
                required
                rows="5"
                placeholder="আপনার বার্তা লিখুন *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="pa-input pa-bn w-full px-5 py-3.5 rounded-xl text-sm bg-white/5 border border-white/10 text-white resize-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === "loading"}
                className="pa-btn w-full px-6 py-4 rounded-xl font-bold text-sm bg-[#00d4ff] text-[#020609] shadow-[0_4px_20px_rgba(0,212,255,0.25)] disabled:opacity-70 disabled:cursor-not-allowed pa-bn"
              >
                {status === "loading" ? "পাঠানো হচ্ছে..." : "বার্তা পাঠান"}
              </motion.button>
              {(status === "error" || status === "invalid") && (
                <p className="text-center text-sm text-red-400 pa-bn mt-2">
                  {status === "invalid"
                    ? "ইমেইল অথবা ফোন নম্বর যেকোনো একটি দিন।"
                    : "সমস্যা হয়েছে, আবার চেষ্টা করুন।"}
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
