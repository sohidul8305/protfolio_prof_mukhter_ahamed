import { useState, useEffect, useRef } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([^&?\s]{11})/);
  return match ? match[1] : null;
};

export default function Videos() {
  const [grouped, setGrouped] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const playerRef = useRef(null);

  useEffect(() => {
    fetchGrouped();
  }, []);

  const fetchGrouped = async () => {
    try {
      const res = await fetch(`${API}/videos/grouped`);
      const data = await res.json();
      setGrouped(data);
      // Set first video as active
      const firstCat = data.find((c) => c.videos?.length > 0);
      if (firstCat) {
        setActiveVideo(firstCat.videos[0]);
        setActiveCategory(firstCat);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectVideo = (video, category) => {
    setActiveVideo(video);
    setActiveCategory(category);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activePlaylist = activeCategory?.videos || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-blue-400 text-lg animate-pulse">
          Loading videos...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white md:pt-20">
      {/* Player Section */}
      {/* <h1 className="bg-black pt-20 pb-10 text-white text-6xl text-bold text-center">
        Videos
      </h1> */}
      <div ref={playerRef} className="max-w-[1200px] mx-auto px-4 pt-6 pb-4">
        {activeVideo ? (
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Main Player */}
            <div className="flex-1">
              <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                <iframe
                  key={activeVideo._id}
                  className="absolute inset-0 w-full h-full rounded-lg"
                  src={`https://www.youtube.com/embed/${getYouTubeId(activeVideo.youtubeUrl)}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {activeVideo.description && (
                <p className="mt-3 text-gray-400 text-sm leading-relaxed">
                  {activeVideo.description}
                </p>
              )}
            </div>

            {/* Playlist Sidebar */}
            <div className="lg:w-[340px] flex-shrink-0">
              <div className="bg-[#111] border border-[#1a2a40] rounded-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-[#1a2a40]">
                  <h3 className="text-[#4da6ff] font-semibold text-base">
                    {activeCategory?.name || "Playlist"}
                  </h3>
                </div>
                <div className="overflow-y-auto max-h-[420px] playlist-scroll">
                  {activePlaylist.map((video, index) => {
                    const ytId = getYouTubeId(video.youtubeUrl);
                    const isActive = activeVideo._id === video._id;
                    return (
                      <button
                        key={video._id}
                        onClick={() => selectVideo(video, activeCategory)}
                        className={`w-full flex items-start gap-3 px-3 py-2.5 text-left transition-colors border-b border-[#1a2a40] last:border-b-0 ${
                          isActive ? "bg-[#0d2040]" : "hover:bg-[#161f2e]"
                        }`}
                      >
                        <span className="text-gray-500 text-sm w-5 flex-shrink-0 pt-1">
                          {index + 1}
                        </span>
                        {ytId && (
                          <img
                            src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                            alt=""
                            className="w-20 h-14 object-cover rounded flex-shrink-0"
                          />
                        )}
                        <span
                          className={`text-sm leading-snug ${
                            isActive ? "text-[#4da6ff]" : "text-gray-300"
                          }`}
                        >
                          {video.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            No videos available yet.
          </div>
        )}
      </div>

      {/* Category Sections */}
      <div className="max-w-[1200px] mx-auto px-4 pb-16 mt-4">
        {grouped.map((cat) => {
          if (!cat.videos?.length) return null;
          return (
            <div key={cat._id || "general"} className="mb-12">
              {/* Category Header */}
              <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-[#1a2a40]">
                {cat.name}
              </h2>

              {/* Video Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.videos.map((video) => {
                  const ytId = getYouTubeId(video.youtubeUrl);
                  return (
                    <button
                      key={video._id}
                      onClick={() => selectVideo(video, cat)}
                      className="group text-left bg-[#0f0f0f] border border-[#1a2a40] rounded-xl overflow-hidden hover:border-blue-700 transition-all duration-200 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                    >
                      <div className="relative overflow-hidden">
                        {ytId ? (
                          <img
                            src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-53 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-44 bg-gray-800 flex items-center justify-center">
                            <span className="text-gray-600">No thumbnail</span>
                          </div>
                        )}
                        {/* Play overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                          <div className="w-12 h-12 rounded-full bg-blue-600/90 flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-white ml-1"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="p-3">
                        <p className="font-medium text-sm text-gray-200 line-clamp-2 leading-snug">
                          {video.title}
                        </p>
                        {video.description && (
                          <p className="text-gray-500 text-xs mt-1 line-clamp-1">
                            {video.description}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .playlist-scroll::-webkit-scrollbar { width: 4px; }
        .playlist-scroll::-webkit-scrollbar-track { background: #111; }
        .playlist-scroll::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 2px; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  );
}
