import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

import hero1 from "../../assets/h1.jpeg";
import hero2 from "../../assets/hero22.jpeg";
import hero3 from "../../assets/h3.jpeg";

const images = [hero1, hero2, hero3];
const INTERVAL = 5000;

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dragging, setDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const cursorRef = useRef(null);
  const cursorTextRef = useRef(null);

  const timerRef = useRef(null);
  const progressRef = useRef(null);
  const progressTweenRef = useRef(null);
  const containerRef = useRef(null);

  // ── Navigation ─────────────────────────
  const goTo = useCallback((index, dir = 1) => {
    setDirection(dir);
    setCurrent((index + images.length) % images.length);
  }, []);

  const next = useCallback(() => goTo(current + 1, 1), [current, goTo]);
  const prev_ = useCallback(() => goTo(current - 1, -1), [current, goTo]);

  // ── Auto play ─────────────────────────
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
      setCurrent((p) => (p + 1) % images.length);
      startTimer();
    }, INTERVAL);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    const moveCursor = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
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

  useEffect(() => {
    startTimer();
    return () => {
      clearInterval(timerRef.current);
      if (progressTweenRef.current) progressTweenRef.current.kill();
    };
  }, [startTimer]);

  // ── Click ─────────────────────────────
  const handleClick = (e) => {
    if (dragging) {
      setDragging(false);
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;

    x < rect.width / 2 ? prev_() : next();
    startTimer();
  };

  // ── Swipe ─────────────────────────────
  const handleDragStart = (e) => {
    setDragging(false);
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    setDragStartX(x);
  };

  const handleDragEnd = (e) => {
    const x = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;

    const diff = dragStartX - x;

    if (Math.abs(diff) > 50) {
      setDragging(true);
      diff > 0 ? next() : prev_();
      startTimer();
    }
  };

  // ── Animation ─────────────────────────
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 1 },
    },
    exit: (dir) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
      transition: { duration: 1 },
    }),
  };

  return (
    <div
      className="relative w-full bg-black overflow-hidden select-none h-[150px] md:h-[600px]"
      style={{ height: undefined }}
    >
      <div
        className="relative w-full bg-black overflow-hidden select-none h-[150px] md:h-[600px]"
        style={{
          height: window.innerWidth >= 768 ? "600px" : "150px",
        }}
      >
        {/* ── Slides ── */}
        <div
          ref={containerRef}
          className="absolute inset-0"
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
              {/* IMAGE */}
              <img
                src={images[current]}
                alt=""
                className="w-full h-full object-contain md:object-cover object-center"
                draggable={false}
              />

              {/* Bottom fade for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />

              {/* Very subtle side vignette */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />
            </motion.div>
          </AnimatePresence>
          {/* ── Vertical slide strip (desktop) ── */}
          <div className="absolute right-6 top-1/5 -translate-y-1/2 z-20 hidden md:flex flex-col gap-2">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(i, i > current ? 1 : -1);
                  startTimer();
                }}
                className="relative overflow-hidden rounded-sm transition-all duration-500"
                style={{
                  width: "50px",
                  height: i === current ? "30px" : "30px",
                }}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    i === current
                      ? "bg-transparent ring-1 ring-white/60"
                      : "bg-black/60"
                  }`}
                />
              </button>
            ))}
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
          {/* ── Custom cursor (desktop only) ── */}
          <div
            ref={cursorRef}
            className="fixed top-0 left-0 z-50 pointer-events-none opacity-0 -translate-x-1/2 -translate-y-1/2 hidden md:flex"
          >
            <div className="w-14 h-14 rounded-full border border-white/60 bg-black/30 backdrop-blur-sm flex items-center justify-center">
              <span
                ref={cursorTextRef}
                className="text-white text-lg leading-none"
              >
                →
              </span>
            </div>
          </div>
        </div>

        {/* ── Mobile arrows ── */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 z-20 md:hidden">
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev_();
              startTimer();
            }}
            className="w-12 h-12 rounded-full bg-black/40 text-white active:scale-90 transition"
          >
            ←
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
              startTimer();
            }}
            className="w-12 h-12 rounded-full bg-black/40 text-white active:scale-90 transition"
          >
            →
          </button>
        </div>

        {/* ── Progress bar ── */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10 z-20">
          <div
            ref={progressRef}
            className="h-full bg-white/50 origin-left"
            style={{ scaleX: 0 }}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
