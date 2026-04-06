import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── Book Data ─────────────────────────────────────────────
// Replace src with your actual imported images
const books = [
  {
    id: 1,
    title: "এক নজরে কুরআন",
    subtitle: "কুরআন কথা বলে মানুষের সাথে",
    src: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
    buyLink:
      "https://www.facebook.com/story.php?story_fbid=846570558410754&id=100091734527293&rdid=MX43FtECwflFoMVOhttps://www.wafilife.com/sonali-juger-mayera/pd/31831",
  },
  {
    id: 2,
    title: "জেগে ওঠো আবার",
    subtitle: "জেগে ওঠো আবার",
    src: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
    buyLink: "#",
  },
  {
    id: 3,
    title: "রিফ্লেকশন ফ্রম সূরা ইউসুফ",
    subtitle: "স্বপ্ন-ষড়যন্ত্র-দাসত্ব-দুর্ভিক্ষ-রাজত্ব",
    src: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80",
    buyLink: "#",
  },
];

// ── Book Card ─────────────────────────────────────────────
function BookCard({ book, index }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;

    gsap.to(cardRef.current, {
      rotateX,
      rotateY,
      transformPerspective: 800,
      duration: 0.4,
      ease: "power2.out",
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 60,
        y: y - 60,
        opacity: 0.18,
        duration: 0.3,
      });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    });
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="flex flex-col items-center group"
    >
      {/* Card wrapper with 3D tilt */}
      <div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Glow blob */}
        <div
          ref={glowRef}
          className="absolute w-32 h-32 rounded-full bg-white opacity-0 blur-2xl pointer-events-none z-10"
        />

        {/* Book image */}
        <div className="relative overflow-hidden rounded-lg border border-white/10 shadow-2xl shadow-black/60">
          <img
            src={book.src}
            alt={book.title}
            className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
            draggable={false}
          />

          {/* Dark overlay on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-black/50 flex items-center justify-center"
              >
                <motion.a
                  href={book.buyLink}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="px-6 py-2.5 border border-white text-white text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-200 rounded-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  Buy Now
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom shimmer line */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-white/60"
            animate={{ width: hovered ? "100%" : "0%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Text */}
      <div className="mt-4 text-center px-2">
        <h3 className="text-white text-sm font-medium leading-snug tracking-wide">
          {book.title}
        </h3>
        <p className="mt-1 text-white/40 text-xs leading-relaxed line-clamp-2">
          {book.subtitle}
        </p>
        <motion.a
          href={book.buyLink}
          whileHover={{ letterSpacing: "0.25em" }}
          transition={{ duration: 0.3 }}
          className="inline-block mt-3 text-[11px] uppercase tracking-[0.18em] text-white/70 border-b border-white/30 pb-px hover:text-white hover:border-white transition-colors duration-200"
        >
          Buy Now
        </motion.a>
      </div>
    </motion.div>
  );
}

// ── Section Header ─────────────────────────────────────────
function SectionHeader() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    gsap.fromTo(
      el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      },
    );
  }, []);

  return (
    <div ref={ref} className="text-center mb-16 opacity-0">
      {/* Decorative lines */}
      <div className="flex items-center justify-center gap-4 mb-5">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-px w-20 bg-gradient-to-r from-transparent to-white/40 origin-right"
        />
        <span className="text-white/20 text-[10px] uppercase tracking-[0.4em]">
          Collection
        </span>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-px w-20 bg-gradient-to-l from-transparent to-white/40 origin-left"
        />
      </div>

      <h2 className="text-white text-3xl md:text-4xl font-light tracking-[0.12em] uppercase">
        Published Books
      </h2>

      <div className="mt-4 flex justify-center">
        <div className="h-px w-12 bg-white/25" />
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────
export default function Books() {
  const sectionRef = useRef(null);

  // Subtle background particle lines via GSAP
  useEffect(() => {
    const lines = sectionRef.current?.querySelectorAll(".bg-line");
    if (!lines?.length) return;
    lines.forEach((line, i) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          delay: i * 0.15,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        },
      );
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black min-h-screen py-24 px-6 overflow-hidden"
    >
      {/* Background texture lines */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-line absolute h-px bg-white/[0.04] origin-left"
            style={{
              top: `${15 + i * 14}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
      </div>

      {/* Radial glow center */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader />

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 md:gap-8">
          {books.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 text-white/50 hover:text-white text-xs uppercase tracking-[0.25em] transition-colors duration-300 group"
          >
            View All Books
            <span className="block w-8 h-px bg-white/30 group-hover:w-14 group-hover:bg-white transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
