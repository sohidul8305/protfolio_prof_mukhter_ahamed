import React, { useRef, useState } from "react";
import { useNavigate } from "react-router";

const VideosHome = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);

  const episodes = [
    { id: 1, title: "", videoId: "JFmVSM8WYhg" },
    { id: 2, title: "", videoId: "vFwT2yFDNWU" },
    { id: 3, title: "", videoId: "6PYcYgnX1o4" },
    { id: 4, title: "", videoId: "-9_UX_XFw4g" },
    { id: 5, title: "", videoId: "G0aA4uO6IWU" },
  ];

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    container.scrollBy({
      left: direction === "left" ? -444 : 444,
      behavior: "smooth",
    });
  };

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 1,
    );
  };

  return (
    <section className="py-5 md:mt-0 bg-black">
      <div className="md:mx-15 px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white">Latest Videos</h2>

          <button
            onClick={() => navigate("/videos")}
            className="text-sm font-semibold text-white border border-gray-500 px-4 py-2 rounded-full uppercase tracking-wide hover:bg-white hover:text-black transition-all duration-200 cursor-pointer"
          >
            View All →
          </button>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Left Button */}
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900 border border-gray-700 shadow text-white text-xl flex items-center justify-center hover:bg-white hover:text-black transition-all duration-200 disabled:opacity-30"
          >
            ‹
          </button>

          {/* Scroll Container */}
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-5 overflow-x-auto [scroll-snap-type:x_mandatory] pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {episodes.map((episode) => (
              <div
                key={episode.id}
                className="min-w-[calc(100vw-4rem)] md:min-w-[480px] flex-shrink-0 [scroll-snap-align:start] bg-gray-900 rounded-xl overflow-hidden border border-gray-800 shadow hover:shadow-lg transition"
              >
                {/* Video */}
                <div
                  className="relative w-full bg-black"
                  style={{ paddingBottom: "56.25%" }}
                >
                  {activeVideo === episode.id ? (
                    <iframe
                      className="absolute inset-0 w-full h-full border-0"
                      src={`https://www.youtube.com/embed/${episode.videoId}?autoplay=1&rel=0`}
                      title={episode.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      className="absolute inset-0 w-full h-full cursor-pointer"
                      onClick={() => setActiveVideo(episode.id)}
                    >
                      {/* Thumbnail */}
                      <img
                        src={`https://img.youtube.com/vi/${episode.videoId}/hqdefault.jpg`}
                        alt={episode.title}
                        className="w-full h-full object-cover"
                      />

                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-black/80 rounded-full flex items-center justify-center hover:scale-110 transition duration-200">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="white"
                            viewBox="0 0 24 24"
                            className="w-8 h-8 ml-1"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex items-center gap-3 px-4 md:py-3">
                  <span className="bg-white text-black text-[0.65rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    New
                  </span>
                  <span className="text-sm font-semibold text-gray-200">
                    {episode.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Button */}
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900 border border-gray-700 shadow text-white text-xl flex items-center justify-center hover:bg-white hover:text-black transition-all duration-200 disabled:opacity-30"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideosHome;
