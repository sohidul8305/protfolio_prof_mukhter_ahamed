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
    href: "https://x.com/mokhterahmad?t=DI3e0jCCRqR1dFl15iKdtw&s=09",
    label: "X/Twitter",
    hoverColor: "hover:bg-zinc-600",
  },
  {
    icon: <FaInstagram />,
    href: "instagram.com/mokhter.ahmad/",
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

const marqueeText =
  " স্বাগত জানাই \u00a0\u00a0 ॥ স্বাগত জানাই\u00a0\u00a0স্বাগত জানাই \u00a0\u00a0স্বাগত জানাই ॥ \u00a0\u00a0 স্বাগত জানাই";

export default function TopBar() {
  const tickerRef = useRef(null);
  const wrapperRef = useRef(null);
  const iconsRef = useRef([]);

  useLayoutEffect(() => {
    const ticker = tickerRef.current;
    const wrapper = wrapperRef.current;

    if (!ticker || !wrapper) return;

    const wrapperWidth = wrapper.offsetWidth;
    const textWidth = ticker.scrollWidth;

    if (!wrapperWidth || !textWidth) return; // safety check

    // Hide before paint
    gsap.set(wrapper, { visibility: "hidden" });

    // Set initial ticker position
    gsap.set(ticker, { x: wrapperWidth });

    // Show after setup
    gsap.set(wrapper, { visibility: "visible" });

    // Ticker animation loop using repeat
    gsap.to(ticker, {
      x: -textWidth,
      duration: (wrapperWidth + textWidth) / 35,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % (wrapperWidth + textWidth)}px`,
      },
    });

    // Social Icons Entrance Animation
    gsap.fromTo(
      iconsRef.current,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      },
    );

    return () => {
      gsap.killTweensOf(ticker);
    };
  }, []);

  // Hover animations
  const handleEnter = (el) => {
    gsap.to(el, {
      y: -3,
      scale: 1.15,
      boxShadow: "0px 4px 12px rgba(255,255,255,0.2)",
      duration: 0.2,
      ease: "power2.out",
    });
  };

  const handleLeave = (el) => {
    gsap.to(el, {
      y: 0,
      scale: 1,
      boxShadow: "0px 0px 0px rgba(0,0,0,0)",
      duration: 0.2,
      ease: "power2.out",
    });
  };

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
              className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white ${hoverColor} transition-colors duration-200 text-[15px]`}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Ticker */}
        <div
          ref={wrapperRef}
          className="hidden md:block flex-1 overflow-hidden ml-4 border max-w-2xl"
          style={{ visibility: "hidden" }}
        >
          <div ref={tickerRef} className="inline-flex items-center">
            <span className="whitespace-nowrap font-serif text-[11px] text-white select-none">
              {marqueeText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
