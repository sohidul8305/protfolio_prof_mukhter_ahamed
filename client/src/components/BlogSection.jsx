import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Strip HTML tags to get plain text for the card preview
function stripHtml(html) {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
}

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`${API}/blogs`)
      .then((r) => r.json())
      .then(setBlogs);
  }, []);

  if (!blogs.length) return null;

  return (
    <section className="bg-black pb-5 px-4 md:px-12" id="blogs">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-2"
        >
          Latest <span className="text-blue-500">Blogs</span>
        </motion.h2>
        <p className="text-gray-500 mb-10">
          Reflections, insights and Islamic knowledge
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, i) => (
            <motion.div
              key={blog._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(blog)}
              className="cursor-pointer group bg-gray-900 border border-gray-800 hover:border-blue-700 rounded-2xl overflow-hidden transition"
            >
              <div className="overflow-hidden">
                <img
                  src={blog.imageUrl}
                  alt={blog.title}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <p className="text-blue-400 text-xs mb-2">
                  {new Date(blog.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">
                  {blog.title}
                </h3>
                {/* Strip HTML so the card shows plain text */}
                <p className="text-gray-500 text-sm line-clamp-3">
                  {stripHtml(blog.content)}
                </p>
                <p className="text-blue-500 text-sm mt-4 font-medium">
                  Read more →
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Blog Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 overflow-y-auto flex items-start justify-center p-4 pt-16"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-2xl w-full bg-gray-900 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selected.imageUrl}
              alt={selected.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                {selected.title}
              </h2>
              <p className="text-blue-400 text-sm mb-6">
                {selected.author} ·{" "}
                {new Date(selected.createdAt).toLocaleDateString()}
              </p>

              {/* Render HTML content from the rich-text editor */}
              <div
                className="text-gray-300 leading-relaxed prose prose-invert prose-img:rounded-xl prose-img:my-4 max-w-none"
                dangerouslySetInnerHTML={{ __html: selected.content }}
              />

              <button
                onClick={() => setSelected(null)}
                className="mt-8 text-gray-500 hover:text-white transition text-sm"
              >
                ✕ Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
