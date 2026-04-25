import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getYouTubeId = (url) => {
  const match = url.match(/(?:v=|youtu\.be\/)([^&\s]+)/);
  return match ? match[1] : null;
};

export default function VideoSection() {
  const [videos, setVideos] = useState([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetch(`${API}/videos`)
      .then((r) => r.json())
      .then((d) => {
        setVideos(d);
        if (d[0]) setActive(d[0]);
      });
  }, []);

  if (!videos.length) return null;

  return (
    <section className="bg-black py-20 px-4 md:px-12" id="videos">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-2"
        >
          Video <span className="text-blue-500">Lectures</span>
        </motion.h2>
        <p className="text-gray-500 mb-10">
          Watch our latest Islamic lectures and talks
        </p>

        {active && (
          <div className="mb-8 rounded-2xl overflow-hidden aspect-video">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${getYouTubeId(active.youtubeUrl)}`}
              title={active.title}
              allowFullScreen
            />
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {videos.map((v) => (
            <motion.div
              key={v._id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActive(v)}
              className={`cursor-pointer rounded-xl overflow-hidden border-2 transition ${
                active?._id === v._id ? "border-blue-500" : "border-transparent"
              }`}
            >
              <img
                src={`https://img.youtube.com/vi/${getYouTubeId(v.youtubeUrl)}/hqdefault.jpg`}
                alt={v.title}
                className="w-full h-28 object-cover"
              />
              <p className="bg-gray-900 text-sm text-gray-300 px-3 py-2 truncate">
                {v.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
