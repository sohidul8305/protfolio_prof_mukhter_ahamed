import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import book1 from "../../assets/book1.jpg";
import book2 from "../../assets/book2.png";

const books = [
  {
    id: 1,
    title: "নাসীহাহ",
    subtitle: "প্রফেসর মোখতার আহমাদ",
    src: book1,
    buyLink:
      "https://www.wafilife.com/naseehah-apnar-khidmote-ekguccha-upodesh/pd/14183",
  },
  {
    id: 2,
    title: "সোনালী যুগের মায়েরা",
    subtitle: "প্রফেসর মোখতার আহমাদ",
    src: book2,
    buyLink: "https://www.wafilife.com/sonali-juger-mayera/pd/31831",
  },
];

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

    gsap.to(cardRef.current, {
      rotateX: ((y - cy) / cy) * -6,
      rotateY: ((x - cx) / cx) * 6,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 60,
        y: y - 60,
        opacity: 0.14,
        duration: 0.3,
      });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)",
    });
    if (glowRef.current)
      gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center group border"
    >
      <div className="w-full rounded-xl border border-white/15 bg-white/10 p-4 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:border-white/28 hover:bg-white/[0.05] transition-all duration-500">
        <div
          ref={cardRef}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full cursor-pointer"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            ref={glowRef}
            className="absolute w-32 h-32 rounded-full bg-white opacity-0 blur-3xl pointer-events-none z-10"
          />

          <div className="relative overflow-hidden rounded-lg border border-white/10 shadow-xl shadow-black/70">
            <img
              src={book.src}
              alt={book.title}
              className="w-auto aspect-[3/4]  transition-transform duration-700 group-hover:scale-105"
              draggable={false}
            />

            <AnimatePresence>
              {hovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/55 flex items-center justify-center"
                >
                  <motion.a
                    href={book.buyLink}
                    initial={{ scale: 0.8, opacity: 0, y: 8 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="px-6 py-2 border border-white text-white text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors duration-200 rounded-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Buy Now
                  </motion.a>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-white/80 via-white to-white/80"
              animate={{ width: hovered ? "100%" : "0%" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="mt-4 text-center px-1">
          <h3 className="text-white text-sm font-medium leading-snug tracking-wide border-y-2 border-white  py-3">
            {book.title}
          </h3>
          <p className="mt-1.5 text-white text-[11px] leading-relaxed line-clamp-2">
            {book.subtitle}
          </p>
          <motion.a
            href={book.buyLink}
            whileHover={{
              scale: 1.08,
              y: -3,
              boxShadow: "0px 8px 25px rgba(255,255,255,0.25)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="inline-block mt-4 text-[10px] uppercase tracking-[0.18em] text-white border border-amber-500 rounded-xl px-5 py-2 hover:text-gray transition-colors duration-200"
          >
            Buy Now
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

const Books = () => {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black py-20 px-6 overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-3xl pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-white/20 text-[10px] uppercase tracking-[0.4em]">
            Collection
          </span>
          <h2 className="text-white text-2xl md:text-3xl font-light tracking-[0.12em] uppercase mt-2">
            Published Books
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-6">
          {books.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className=" text-center mt-10"
        >
          <a
            href="https://www.wafilife.com/cat/books/author/%E0%A6%B6%E0%A6%BE%E0%A7%9F%E0%A6%96-%E0%A6%AE%E0%A7%8B%E0%A6%96%E0%A6%A4%E0%A6%BE%E0%A6%B0-%E0%A6%86%E0%A6%B9%E0%A6%AE%E0%A6%BE%E0%A6%A6"
            className="inline-flex items-center gap-3 text-white/45 hover:text-white text-[11px] uppercase tracking-[0.25em] transition-colors duration-300 group"
          >
            View All Books
            <span className="block w-7 h-px bg-white/30 group-hover:w-12 group-hover:bg-white transition-all duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Books;
