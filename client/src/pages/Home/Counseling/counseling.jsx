import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { gsap } from "gsap";

export const COUNSELING_PACKAGES = [
  {
    id: "basic",
    name: "বেসিক পরামর্শ",
    duration: "৩০ মিনিট",
    durationEn: "30",
    price: "৩০০০ টাকা",
    priceNum: 3000,
    color: "#00d4ff",
    features: ["একক সমস্যা আলোচনা", "সংক্ষিপ্ত গাইডলাইন", "অনলাইন"],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    id: "standard",
    name: "স্ট্যান্ডার্ড পরামর্শ",
    duration: "১ ঘণ্টা",
    durationEn: "60",
    price: "৫০০০ টাকা",
    priceNum: 5000,
    color: "#7eeeff",
    featured: true,
    features: [
      "বিস্তারিত সমস্যা বিশ্লেষণ",
      "বাস্তবমুখী সমাধান পরিকল্পনা",
      "ফলো-আপ নির্দেশনা",
      "অনলাইন",
    ],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: "premium",
    name: "প্রিমিয়াম পরামর্শ",
    duration: "২ ঘণ্টা",
    durationEn: "120",
    price: "৯০০০ টাকা",
    priceNum: 9000,
    color: "#00b4d8",
    features: [
      "গভীর সমস্যা পর্যালোচনা",
      "পারিবারিক / প্রাতিষ্ঠানিক পরামর্শ",
      "কর্ম পরিকল্পনা প্রণয়ন",
      "ফলো-আপ সাপোর্ট",
      "অনলাইন / সরাসরি",
    ],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
];

function PackageCard({ pkg, index, onBook }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!pkg.featured) return;
    gsap.to(cardRef.current, {
      boxShadow: `0 0 40px ${pkg.color}30, 0 0 0 1px ${pkg.color}44`,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="relative flex flex-col rounded-3xl overflow-hidden"
      style={{
        background: pkg.featured
          ? `linear-gradient(160deg, rgba(0,212,255,0.1) 0%, rgba(4,10,15,0.98) 60%)`
          : "linear-gradient(160deg, rgba(8,18,26,0.98) 0%, rgba(4,10,15,1) 100%)",
        border: `1px solid ${pkg.featured ? pkg.color + "44" : "rgba(0,212,255,0.1)"}`,
        boxShadow: pkg.featured
          ? `0 20px 60px rgba(0,212,255,0.12)`
          : "0 8px 30px rgba(0,0,0,0.4)",
      }}
    >
      {/* Featured badge */}
      {pkg.featured && (
        <div
          className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
          style={{
            background: "rgba(0,212,255,0.15)",
            border: "1px solid rgba(0,212,255,0.35)",
            color: "#00d4ff",
            fontFamily: "'Anek Bangla', sans-serif",
            letterSpacing: "0.08em",
          }}
        >
          সবচেয়ে জনপ্রিয়
        </div>
      )}

      {/* Top accent line */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${pkg.color}, transparent)`,
        }}
      />

      <div className="flex-1 p-7 flex flex-col">
        {/* Icon + Name */}
        <div
          className="flex items-center gap-3 mb-5"
          style={{ color: pkg.color }}
        >
          {pkg.icon}
          <h3
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#e0f8ff",
            }}
          >
            {pkg.name}
          </h3>
        </div>

        {/* Price & Duration */}
        <div className="flex items-end gap-3 mb-6">
          <div>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 42,
                fontWeight: 700,
                color: pkg.color,
                lineHeight: 1,
                textShadow: `0 0 20px ${pkg.color}55`,
              }}
            >
              {pkg.price.split(" ")[0]}
            </span>
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 14,
                color: "rgba(180,240,255,0.5)",
                marginLeft: 4,
              }}
            >
              টাকা
            </span>
          </div>
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full mb-1"
            style={{
              background: `${pkg.color}18`,
              border: `1px solid ${pkg.color}33`,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke={pkg.color}
              strokeWidth="2"
              className="w-3.5 h-3.5"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 13,
                color: pkg.color,
              }}
            >
              {pkg.duration}
            </span>
          </div>
        </div>

        {/* Features */}
        <ul className="flex-1 space-y-3 mb-7">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <svg viewBox="0 0 16 16" className="w-4 h-4 flex-shrink-0 mt-0.5">
                <circle
                  cx="8"
                  cy="8"
                  r="7"
                  fill={`${pkg.color}20`}
                  stroke={pkg.color}
                  strokeWidth="1"
                />
                <polyline
                  points="5 8 7 10 11 6"
                  stroke={pkg.color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <span
                style={{
                  fontFamily: "'Anek Bangla', sans-serif",
                  fontSize: 14,
                  color: "rgba(180,240,255,0.65)",
                }}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>

        {/* Book button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onBook(pkg)}
          className="w-full py-3.5 rounded-2xl font-bold text-sm relative overflow-hidden"
          style={{
            fontFamily: "'Anek Bangla', sans-serif",
            background: pkg.featured
              ? `linear-gradient(135deg, #00b4d8, #00d4ff)`
              : `${pkg.color}18`,
            border: `1px solid ${pkg.color}44`,
            color: pkg.featured ? "#04080b" : pkg.color,
            cursor: "pointer",
            letterSpacing: "0.04em",
          }}
        >
          এখনই বুক করুন
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Counseling() {
  const navigate = useNavigate();

  const handleBook = (pkg) => {
    // Strip non-serializable fields (icon is JSX) before passing via navigate state
    const { icon, ...serializablePkg } = pkg;
    navigate("/counselingform", { state: { package: serializablePkg } });
  };

  return (
    <section
      className="relative w-full overflow-hidden py-20 px-4"
      style={{ background: "#04080b" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap');
      `}</style>

      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.025]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="c-pat"
              width="70"
              height="70"
              patternUnits="userSpaceOnUse"
            >
              <polygon
                points="35,5 41,22 59,22 45,33 50,51 35,40 20,51 25,33 11,22 29,22"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#c-pat)" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,rgba(0,212,255,0.04)_0%,transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff44] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff44] to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#00d4ff55]" />
            <span
              style={{
                fontFamily: "'Anek Bangla', sans-serif",
                fontSize: 12,
                color: "#00d4ff",
                letterSpacing: "0.2em",
              }}
            >
              পেশাদার পরামর্শ সেবা
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#00d4ff55]" />
          </div>
          <h2
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: "clamp(26px, 4vw, 42px)",
              fontWeight: 700,
              color: "#e0f8ff",
              textShadow: "0 0 40px rgba(0,212,255,0.2)",
              marginBottom: 12,
            }}
          >
            কাউন্সেলিং <span style={{ color: "#00d4ff" }}>প্যাকেজ</span>
          </h2>
          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 15,
              color: "rgba(180,240,255,0.5)",
              maxWidth: 520,
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            প্রফেসর মোখতার আহমাদ এর সাথে সরাসরি পরামর্শ সেশনে যোগ দিন। আপনার
            প্রয়োজন অনুযায়ী প্যাকেজ বেছে নিন।
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COUNSELING_PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} onBook={handleBook} />
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10 px-4 py-4 rounded-2xl mx-auto max-w-xl"
          style={{
            background: "rgba(0,212,255,0.04)",
            border: "1px solid rgba(0,212,255,0.1)",
          }}
        >
          <p
            style={{
              fontFamily: "'Anek Bangla', sans-serif",
              fontSize: 13,
              color: "rgba(180,240,255,0.4)",
              lineHeight: 1.8,
            }}
          >
            📌 পরামর্শ সেশন নিশ্চিত করতে আবেদন করুন। নির্বাচিত প্রার্থীদের সাথে
            যোগাযোগ করা হবে ইন-শা-আল্লাহ।
          </p>
        </motion.div>
      </div>
    </section>
  );
}
