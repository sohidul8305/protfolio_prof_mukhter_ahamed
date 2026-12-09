import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function GallerySection() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetch(`${API}/gallery`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("no api"))))
      .then((d) => {
        if (!cancelled && Array.isArray(d)) {
          setItems(d);
        }
      })
      .catch((err) => {
        console.error("API Error:", err);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // ✅ categories items থেকে অটো ডিরাইভ হবে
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
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative group cursor-pointer rounded-xl overflow-hidden"
                onClick={() => setLightbox(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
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
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={lightbox.imageUrl}
              alt={lightbox.title}
              className="max-w-3xl max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
