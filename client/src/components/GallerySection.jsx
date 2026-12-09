import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ✅ src/assets ফোল্ডার থেকে ইমপোর্ট (এক ধাপ পেছনে গিয়ে)
// খেয়াল রাখবেন: আপনার ফাইলের এক্সটেনশন .jpeg নাকি .jpg, সেটা মিলিয়ে নিবেন
import Img1 from "../assets/event1.jpeg";
import Img2 from "../assets/event2.jpeg";
import Img3 from "../assets/event3.jpeg";
import Img4 from "../assets/event4.jpeg";
import Img5 from "../assets/event5.jpeg";
import Img6 from "../assets/event6.jpeg";
import Img7 from "../assets/event7.jpeg";
import Img8 from "../assets/event8.jpeg";
import Img9 from "../assets/event9.jpeg";
import Img10 from "../assets/event10.jpeg";
import Img11 from "../assets/event11.jpeg";
import Img12 from "../assets/event12.jpeg";

// ✅ লোকাল ইমেজগুলো এক জায়গায়
const localImages = [
  { _id: "local-1", imageUrl: Img1, title: "Event 1", category: "events" },
  { _id: "local-2", imageUrl: Img2, title: "Event 2", category: "events" },
  { _id: "local-3", imageUrl: Img3, title: "Event 3", category: "events" },
  { _id: "local-4", imageUrl: Img4, title: "Event 4", category: "events" },
  { _id: "local-5", imageUrl: Img5, title: "Event 5", category: "events" },
  { _id: "local-6", imageUrl: Img6, title: "Event 6", category: "events" },
  { _id: "local-7", imageUrl: Img7, title: "Event 7", category: "events" },
  { _id: "local-8", imageUrl: Img8, title: "Event 8", category: "events" },
  { _id: "local-9", imageUrl: Img9, title: "Event 9", category: "events" },
  { _id: "local-10", imageUrl: Img10, title: "Event 10", category: "events" },
  { _id: "local-11", imageUrl: Img11, title: "Event 11", category: "events" },
  { _id: "local-12", imageUrl: Img12, title: "Event 12", category: "events" },
];

export default function GallerySection() {
  const [apiItems, setApiItems] = useState([]);
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/gallery`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("no api"))))
      .then((d) => {
        if (!cancelled && Array.isArray(d)) {
          setApiItems(d);
        }
      })
      .catch((err) => console.error("API Error:", err));

    return () => {
      cancelled = true;
    };
  }, []);

  const items = useMemo(() => [...apiItems, ...localImages], [apiItems]);

  const categories = useMemo(() => {
    return ["all", ...new Set(items.map((i) => i.category).filter(Boolean))];
  }, [items]);

  const filtered =
    active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <section className="bg-black pb-5 px-4 md:px-12" id="gallery">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-2"
        >
          Gallery <span className="text-blue-500">Collection</span>
        </motion.h2>
        <p className="text-gray-500 mb-8">
          Moments from our events and program
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition capitalize ${
                active === cat
                  ? "bg-blue-700 text-white"
                  : "bg-gray-900 text-gray-400 hover:bg-gray-800 border border-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square bg-gray-900"
                onClick={() => setLightbox(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                  <p className="text-white text-sm font-medium">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center z-10"
              aria-label="Close"
            >
              ×
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={lightbox.imageUrl}
              alt={lightbox.title}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full md:max-w-3xl max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
