import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import professor from "../../assets/fbprofile.jpg";

const QUOTES = [
  {
    id: 1,
    text: "এমন কিছু লোক তৈরি করুন, যারা দশ বছর পরে হলেও এ দেশকে সকল ক্ষেত্রে ইসলামী অনুশাসন অনুসারে চালাতে সক্ষম হবে",
    author: "প্রফেসর মোখতার আহমাদ",
  },
  {
    id: 2,
    text: "বৃষ্টিই যদি আপনাকে আঁটকে দেয়, তবে রোদ আপনাকে মুক্তি এনে দিতে পারবে না।",
    author: "প্রফেসর মোখতার আহমাদ",
  },
  {
    id: 3,
    text: "দোয়া ছাড়া যাদের কোনো অস্ত্র নেই, আল্লাহ ছাড়া যাদের কোনো ভরসা নেই, তাদের ভয় করুন।",
    author: "প্রফেসর মোখতার আহমাদ",
  },
  {
    id: 4,
    text: "অন্যায় কে অন্যায়, আর অপরাধকে অপরাধ বলাই জাস্টিস। অপরাধকে অপরাধ আর অপরাধীকে না বলার মধ্যে কোনো উদারতা নেই, রয়েছে উদাসীনতা।",
    author: "প্রফেসর মোখতার আহমাদ",
  },
  {
    id: 5,
    text: "বয়ানের বিপরীতে বয়ান তৈরি করুন। মুক্তিযুদ্ধের বয়ান, আগেরবারের আর এবারের। মিথ্যা ন্যারেটিভের বিপরীতে সত্য ন্যারেটিভ তৈরি করা রাষ্ট্রচিন্তকদের প্রায়োরিটিতে থাকুক। আমাদের মানুষেরা, শিশুরা সত্য জানুক",
    author: "প্রফেসর মোখতার আহমাদ",
  },
  {
    id: 6,
    text: "অতীতে যারা মুসলিমদের মানচিত্র পরিবর্তন করতে এসেছে, তাদের নিজেদের মানচিত্র দুনিয়া থেকেই মুছে গিয়েছে। যদি মুসলিমরা খাঁটি তাওহীদবাদী হতে পারে, মহান আল্লাহর উপর যথাযথ তাওয়াককুল রাখতে পারে, তবে এর বিপরীত কখনোই হবেনা, ইনশাআল্লাহ!",
    author: "প্রফেসর মোখতার আহমাদ",
  },
];

const DURATION = 3000;

export default function Quotes() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const progressRef = useRef(null);
  const isPausedRef = useRef(false);
  const currentRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // ✅ Stable loop (no interval drift)
  useEffect(() => {
    let timeout;

    const run = () => {
      if (!isPausedRef.current) {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % QUOTES.length);
      }
      timeout = setTimeout(run, DURATION);
    };

    timeout = setTimeout(run, DURATION);

    return () => clearTimeout(timeout);
  }, []);

  // ✅ Progress bar fix
  useEffect(() => {
    if (!progressRef.current) return;

    gsap.killTweensOf(progressRef.current);
    gsap.set(progressRef.current, { scaleX: 0 });

    if (!isPaused) {
      gsap.to(progressRef.current, {
        scaleX: 1,
        duration: DURATION / 1000,
        ease: "none",
        overwrite: "auto",
      });
    }
  }, [current, isPaused]);

  const next = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % QUOTES.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + QUOTES.length) % QUOTES.length);
  };

  const goTo = (idx) => {
    setDirection(idx > currentRef.current ? 1 : -1);
    setCurrent(idx);
  };

  // ✅ Smooth variants (no blur)
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.98,
    }),
  };

  return (
    <section
      className="relative w-full py-20 px-4 overflow-hidden"
      style={{ background: "#04080b" }}
      onMouseEnter={() => {
        if (!isPausedRef.current) setIsPaused(false);
      }}
      onMouseLeave={() => {
        if (isPausedRef.current) setIsPaused(false);
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Card */}
        <div className="rounded-3xl overflow-hidden border border-cyan-500/20 bg-[#08121a]">
          {/* Progress */}
          <div className="h-[2px] bg-cyan-500/10">
            <div ref={progressRef} className="h-full origin-left bg-cyan-400" />
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Left Image */}
            <div className="lg:w-[300px] flex justify-center items-center p-8">
              <img
                src={professor}
                alt="professor"
                className="w-50 h-50 object-cover rounded-full border border-cyan-400/30"
              />
            </div>

            {/* Right Content */}
            <div className="flex-1 p-8 flex flex-col justify-center">
              {/* Counter */}
              <p className="text-cyan-400 mb-4 text-sm">
                {current + 1} / {QUOTES.length}
              </p>

              {/* Quote */}
              <div className="relative min-h-[120px]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center"
                  >
                    <p className="text-lg text-cyan-100 leading-8">
                      "{QUOTES[current].text}"
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Author */}
              <p className="text-cyan-400 mt-6 font-semibold">
                — {QUOTES[current].author}
              </p>

              {/* Controls */}
              <div className="flex justify-between items-center mt-8">
                {/* Dots */}
                <div className="flex gap-2">
                  {QUOTES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className="rounded-full transition-all"
                      style={{
                        width: i === current ? 20 : 8,
                        height: 8,
                        background:
                          i === current ? "#22d3ee" : "rgba(34,211,238,0.3)",
                      }}
                    />
                  ))}
                </div>

                {/* Arrows */}
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    className="px-3 py-2 border border-cyan-400/30 text-cyan-400 rounded-lg"
                  >
                    ←
                  </button>
                  <button
                    onClick={next}
                    className="px-3 py-2 border border-cyan-400/30 text-cyan-400 rounded-lg"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
