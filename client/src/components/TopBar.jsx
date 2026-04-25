import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaTelegram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  {
    icon: <FaFacebookF />,
    href: "https://www.facebook.com/MdMokhterAhmad",
    label: "Facebook",
    hoverColor: "hover:bg-blue-600",
  },
  {
    icon: <FaYoutube />,
    href: "https://www.youtube.com/@mokhterahmad",
    label: "YouTube",
    hoverColor: "hover:bg-red-600",
  },
  {
    icon: <FaXTwitter />,
    href: "https://x.com/mokhterahmad",
    label: "X/Twitter",
    hoverColor: "hover:bg-zinc-600",
  },
  {
    icon: <FaInstagram />,
    href: "https://instagram.com/mokhter.ahmad/",
    label: "Instagram",
    hoverColor: "hover:bg-pink-600",
  },
  {
    icon: <FaTiktok />,
    href: "#",
    label: "TikTok",
    hoverColor: "hover:bg-zinc-700",
  },
  {
    icon: <FaTelegram />,
    href: "https://t.me/mokhterahmad",
    label: "Telegram",
    hoverColor: "hover:bg-sky-600",
  },
];

// ✅ Edit freely — any length works
const marqueeText =
  " আস-সালামু 'আলাইকুম, প্রফেসর মোখতার আহমাদ এর প্রোফাইলে আপনাকে স্বাগতম। ইলম অর্জন একটি বরকতময় ও আবশ্যিক আধ্যাত্মিক যাত্রা, যেখানে ফেরেশতা ও সৃষ্টিকুলও মুমিনের জন্য দোয়া করে। এই পথকে সহজ করতে তারবিয়াহ ডিপ্লোমা ইন ইসলামিক স্টাডিজ প্রোগ্রামে দেশবরেণ্য আলেমদের সান্নিধ্যে ব্যক্তিগত, পারিবারিক ও পেশাগত জীবনকে ইলমের আলোয় আলোকিত করার সুযোগ রয়েছে। প্রোগ্রাম সম্পর্কে বিস্তারিত জানুন tarbiyahonline.com।";

const SCROLL_SPEED = 60; // px/sec

export default function TopBar() {
  const trackRef = useRef(null);
  const cloneARef = useRef(null);
  const wrapperRef = useRef(null);
  const iconsRef = useRef([]);
  const animRef = useRef(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const a = cloneARef.current;
    if (!wrapper || !track || !a) return;

    const raf = requestAnimationFrame(() => {
      const singleWidth = a.scrollWidth;
      const duration = singleWidth / SCROLL_SPEED;

      // ✅ KEY FIX: start at x=0 (text already visible from left edge),
      // animate left by singleWidth, repeat — clone B takes over seamlessly.
      gsap.set(track, { x: 0 });

      animRef.current = gsap.to(track, {
        x: -singleWidth,
        duration,
        ease: "none",
        repeat: -1,
        repeatDelay: 0,
      });

      gsap.set(wrapper, { visibility: "visible" });
    });

    gsap.fromTo(
      iconsRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
    );

    return () => {
      cancelAnimationFrame(raf);
      animRef.current?.kill();
    };
  }, []);

  const handleEnter = (el) =>
    gsap.to(el, {
      y: -3,
      scale: 1.15,
      boxShadow: "0px 4px 12px rgba(255,255,255,0.2)",
      duration: 0.2,
      ease: "power2.out",
    });

  const handleLeave = (el) =>
    gsap.to(el, {
      y: 0,
      scale: 1,
      boxShadow: "none",
      duration: 0.2,
      ease: "power2.out",
    });

  return (
    <div className="bg-black border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-12">
        {/* Social icons */}
        <div className="flex items-center gap-[5px] shrink-0">
          {socialLinks.map(({ icon, href, label, hoverColor }, i) => (
            <a
              key={label}
              href={href}
              ref={(el) => (iconsRef.current[i] = el)}
              onMouseEnter={(e) => handleEnter(e.currentTarget)}
              onMouseLeave={(e) => handleLeave(e.currentTarget)}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white ${hoverColor} transition-colors duration-200 text-[15px]`}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Ticker */}
        <div
          ref={wrapperRef}
          className="hidden md:block flex-1 overflow-hidden ml-100"
          style={{ visibility: "hidden" }}
        >
          {/*
            Two identical copies sit side by side.
            We animate from x=0 to x=-singleWidth.
            At that exact moment, clone B is pixel-perfectly
            where clone A started → zero gap, zero jump.
          */}
          <div ref={trackRef} className="flex will-change-transform">
            <span
              ref={cloneARef}
              className="whitespace-nowrap font-serif text-[11px] text-white select-none pr-20"
            >
              {marqueeText}
            </span>
            <span
              aria-hidden="true"
              className="whitespace-nowrap font-serif text-[11px] text-white select-none pr-20"
            >
              {marqueeText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
