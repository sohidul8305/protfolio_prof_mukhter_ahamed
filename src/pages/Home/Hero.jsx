import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import hero1 from "../../assets/hero1.png";
import hero2 from "../../assets/hero2.png";

// ── Add your images here ──────────────────────────────────
// import img1 from "../assets/hero/1.jpg";
// import img2 from "../assets/hero/2.jpg";
// const images = [img1, img2, ...];

const images = [hero1, hero2];

const INTERVAL = 5000;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [direction, setDirection] = useState(1);
  const [dragging, setDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);

  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const progressTweenRef = useRef(null);
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorTextRef = useRef(null);

  // ── Navigation ──────────────────────────────────────────
  const goTo = useCallback(
    (index, dir = 1) => {
      setPrev(current);
      setDirection(dir);
      setCurrent((index + images.length) % images.length);
    },
    [current],
  );

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev_ = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  // ── Auto-play + progress bar ─────────────────────────────
  const startTimer = useCallback(() => {
    clearInterval(timerRef.current);
    if (progressTweenRef.current) progressTweenRef.current.kill();

    if (progressRef.current) {
      gsap.set(progressRef.current, { scaleX: 0 });
      progressTweenRef.current = gsap.to(progressRef.current, {
        scaleX: 1,
        duration: INTERVAL / 1000,
        ease: "none",
      });
    }

    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((p) => {
        setPrev(p);
        return (p + 1) % images.length;
      });
      startTimer();
    }, INTERVAL);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      clearInterval(timerRef.current);
      if (progressTweenRef.current) progressTweenRef.current.kill();
    };
  }, [startTimer]);

  // ── Custom cursor ────────────────────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    const moveCursor = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const isLeft = x < rect.width / 2;

      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power2.out",
      });
      if (cursorTextRef.current) {
        cursorTextRef.current.textContent = isLeft ? "←" : "→";
      }
    };

    const showCursor = () =>
      gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.25 });
    const hideCursor = () =>
      gsap.to(cursor, { opacity: 0, scale: 0.6, duration: 0.25 });

    container.addEventListener("mousemove", moveCursor);
    container.addEventListener("mouseenter", showCursor);
    container.addEventListener("mouseleave", hideCursor);

    return () => {
      container.removeEventListener("mousemove", moveCursor);
      container.removeEventListener("mouseenter", showCursor);
      container.removeEventListener("mouseleave", hideCursor);
    };
  }, []);

  // ── Click to navigate ────────────────────────────────────
  const handleClick = (e) => {
    if (dragging) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) {
      prev_();
    } else {
      next();
    }
    startTimer();
  };

  // ── Drag / swipe ─────────────────────────────────────────
  const handleDragStart = (e) => {
    setDragging(false);
    setDragStartX(e.clientX ?? e.touches?.[0]?.clientX);
  };

  const handleDragEnd = (e) => {
    const endX = e.clientX ?? e.changedTouches?.[0]?.clientX;
    const diff = dragStartX - endX;
    if (Math.abs(diff) > 40) {
      setDragging(true);
      diff > 0 ? next() : prev_();
      startTimer();
    }
  };

  // ── Slide variants ───────────────────────────────────────
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? "100%" : "-100%",
      scale: 1.05,
      opacity: 0,
    }),
    center: {
      x: 0,
      scale: 1,
      opacity: 1,
      transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? "-100%" : "100%",
      scale: 0.97,
      opacity: 0,
      transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
    }),
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      {/* ── Slides ── */}
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-none"
        onClick={handleClick}
        onMouseDown={handleDragStart}
        onMouseUp={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchEnd={handleDragEnd}
      >
        <AnimatePresence custom={direction} initial={false}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
          >
            <img src={images[current]} alt="" className="" draggable={false} />
            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Custom cursor (desktop only) ── */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-50 pointer-events-none opacity-0 -translate-x-1/2 -translate-y-1/2 hidden md:flex"
      >
        <div className="w-14 h-14 rounded-full border border-white/60 bg-black/30 backdrop-blur-sm flex items-center justify-center">
          <span ref={cursorTextRef} className="text-white text-lg leading-none">
            →
          </span>
        </div>
      </div>

      {/* ── Mobile arrows ── */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 z-20 md:hidden pointer-events-none">
        <button
          onClick={(e) => {
            e.stopPropagation();
            prev_();
            startTimer();
          }}
          className="pointer-events-auto w-10 h-10 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white/80"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M9 11.5L4.5 7 9 2.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            next();
            startTimer();
          }}
          className="pointer-events-auto w-10 h-10 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white/80"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M5 2.5L9.5 7 5 11.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* ── Slide counter ── */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
        <span className="text-white text-sm font-light tabular-nums">
          {String(current + 1).padStart(2, "0")}
        </span>
        <div className="w-8 h-px bg-white/30" />
        <span className="text-white/35 text-xs tabular-nums">
          {String(images.length).padStart(2, "0")}
        </span>
      </div>

      {/* ── Dot indicators ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 items-center">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              goTo(i, i > current ? 1 : -1);
              startTimer();
            }}
            className="relative h-[3px] rounded-full overflow-hidden transition-all duration-400"
            style={{
              width: i === current ? "28px" : "10px",
              background: "rgba(255,255,255,0.3)",
            }}
          >
            {i === current && (
              <motion.span
                key={`dot-${current}`}
                className="absolute inset-0 bg-white rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTERVAL / 1000, ease: "linear" }}
                style={{ transformOrigin: "left" }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Progress bar (top) ── */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10 z-20 overflow-hidden">
        <div
          ref={progressRef}
          className="h-full bg-white/50 origin-left"
          style={{ scaleX: 0 }}
        />
      </div>

      {/* ── Vertical slide strip (desktop) ── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-3">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              goTo(i, i > current ? 1 : -1);
              startTimer();
            }}
            className="relative overflow-hidden rounded-sm transition-all duration-500"
            style={{ width: "36px", height: i === current ? "52px" : "36px" }}
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div
              className={`absolute inset-0 transition-all duration-300 ${i === current ? "bg-transparent ring-1 ring-white/60" : "bg-black/60"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
