import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import logo from "../assets/logoef.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Videos", to: "/videos" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blogs", to: "/blogs" },
  { label: "Events", to: "/events" },
  { label: "Books", to: "/books" },
  { label: "Contact", to: "/contact" },
];

// ── Framer variants ─────────────────────────────────────
const logoVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
  },
};

const curtainVariants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: (i) => ({
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 0.5,
      delay: 0.35 + i * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const mobileMenuVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
};

const mobileLinkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.055, duration: 0.3 },
  }),
  exit: (i) => ({
    opacity: 0,
    x: -12,
    transition: { delay: i * 0.03, duration: 0.18 },
  }),
};

// ── Component ───────────────────────────────────────────
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const logoRef = useRef(null);
  const navBarRef = useRef(null);

  // Scroll shadow
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Logo animation
  useEffect(() => {
    if (!logoRef.current) return;
    gsap.fromTo(
      logoRef.current,
      { opacity: 0, filter: "blur(10px)", y: -10 },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
      },
    );
  }, []);

  // Navbar animation
  useEffect(() => {
    if (!navBarRef.current) return;
    gsap.fromTo(
      navBarRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, delay: 0.3 },
    );
  }, []);

  return (
    <div className=" bg  relative w-full z-50">
      {/* ── Overlay Container (absolute over hero) ── */}
      <div
        className={` top-0 left-0 w-full transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        {/* <h1 className="text-center text-3xl bg-black text-white py-5">
          Mokhter Ahmad
        </h1> */}
        {/* ── Logo ── */}
        <motion.div
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center items-center py-1 hidden md:block border-b border-white/10 w-full bg-black backdrop-blur-sm"
        >
          <NavLink to="/" className="flex  justify-center w-full">
            <img
              ref={logoRef}
              src={logo}
              alt="Logo"
              className="object-contain w-22 h-22 mx-auto"
            />
          </NavLink>
        </motion.div>

        {/* ── Desktop Nav ── */}
        <div
          ref={navBarRef}
          className="hidden md:flex justify-center bg-white/10 absolute  top-full left-0 w-full z-50"
        >
          <nav className="flex items-end -sm">
            {navLinks.map(({ label, to }, i) => (
              <motion.div
                key={to}
                custom={i}
                variants={curtainVariants}
                initial="hidden"
                animate="visible"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <NavLink
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `relative flex flex-col items-center px-6 py-4 text-[11.5px] uppercase tracking-[0.18em] ${
                      isActive ? "text-white/50" : "text-white hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {label}

                      {/* Active underline */}
                      <motion.span
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/40"
                        animate={{
                          scaleX: isActive ? 1 : 0,
                          opacity: isActive ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        style={{ transformOrigin: "center" }}
                      />

                      {/* Hover underline */}
                      {!isActive && (
                        <motion.span
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                          animate={{
                            scaleX: hoveredIndex === i ? 1 : 0,
                          }}
                          transition={{ duration: 0.25 }}
                          style={{ transformOrigin: "left" }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>
        </div>

        {/* ── Mobile Header ── */}
        <div className="flex md:hidden items-center justify-between px-5 py-4 bg-black">
          <NavLink to="/">
            <img src={logo} alt="Logo" className="h-12" />
          </NavLink>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-5 bg-white"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[1.5px] w-4 bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block h-[1.5px] w-5 bg-white"
            />
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden border-t bg-black border-white/10 backdrop-blur-md"
            >
              {navLinks.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  custom={i}
                  variants={mobileLinkVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <NavLink
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-4 text-white hover:bg-white/10"
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
