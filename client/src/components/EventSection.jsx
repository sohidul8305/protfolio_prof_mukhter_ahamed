import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountdownTimer from "./CountDownTimer";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function EventSection() {
  const [events, setEvents] = useState([]);

  // 🔁 Fetch with auto refresh
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API}/events`);
        const data = await res.json();

        // ✅ Normalize data (handles both old + new schema)
        const normalized = data.map((e) => {
          const startRaw = e.startTime || e.eventDate;
          const endRaw = e.endTime || e.eventDate;

          const start = new Date(startRaw);
          const end = new Date(endRaw);

          return {
            ...e,
            start,
            end,
          };
        });

        setEvents(normalized);
        console.log("EVENTS:", normalized);
      } catch (err) {
        console.error("Failed to fetch events:", err);
      }
    };

    fetchEvents();

    // 🔁 Auto refresh every 10s
    const interval = setInterval(fetchEvents, 10000);
    return () => clearInterval(interval);
  }, []);

  const now = new Date();

  // ✅ Safe filtering
  const upcoming = events.filter((e) => e.start > now);
  const live = events.filter((e) => e.start <= now && e.end >= now);
  const ended = events.filter((e) => e.end < now);

  return (
    <section className="bg-black pb-5 px-4 md:px-12" id="events">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-2"
        >
          Events <span className="text-blue-500">Timeline</span>
        </motion.h2>

        <p className="text-gray-500 mb-12">Live, upcoming and past programs</p>

        {/* 🔴 LIVE EVENTS */}
        {live.length > 0 && (
          <div className="space-y-8 mb-16">
            {live.map((ev, i) => (
              <motion.div
                key={ev._id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row gap-6 bg-gray-900 border border-green-700 rounded-2xl overflow-hidden"
              >
                <img
                  src={ev.imageUrl}
                  alt={ev.title}
                  className="md:w-72 w-full h-52 md:h-auto object-cover"
                />

                <div className="p-6">
                  <span className="bg-green-700 text-white text-xs px-3 py-1 rounded-full">
                    🔴 Live Now
                  </span>

                  <h3 className="text-2xl font-bold text-white mt-3">
                    {ev.title}
                  </h3>

                  {ev.description && (
                    <p className="text-gray-400 mt-2">{ev.description}</p>
                  )}

                  {ev.location && (
                    <p className="text-blue-400 mt-2">📍 {ev.location}</p>
                  )}

                  <p className="text-gray-500 mt-2 text-sm">
                    ▶ {ev.start.toLocaleString()}
                  </p>
                  <p className="text-gray-500 text-sm">
                    ■ {ev.end.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* 🔵 UPCOMING */}
        <div className="space-y-8 mb-16">
          {upcoming.map((ev, i) => (
            <motion.div
              key={ev._id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row gap-6 bg-gray-900 border border-blue-900 rounded-2xl overflow-hidden"
            >
              <img
                src={ev.imageUrl}
                alt={ev.title}
                className="md:w-72 w-full h-52 md:h-auto object-cover"
              />

              <div className="p-6">
                <span className="bg-blue-700 text-white text-xs px-3 py-1 rounded-full">
                  Upcoming
                </span>

                <h3 className="text-2xl font-bold text-white mt-3">
                  {ev.title}
                </h3>

                {ev.description && (
                  <p className="text-gray-400 mt-2">{ev.description}</p>
                )}

                {ev.location && (
                  <p className="text-blue-400 mt-2">📍 {ev.location}</p>
                )}

                <p className="text-gray-500 mt-2 text-sm">
                  ▶ {ev.start.toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm mb-3">
                  ■ {ev.end.toLocaleString()}
                </p>

                <CountdownTimer targetDate={ev.start} />
              </div>
            </motion.div>
          ))}

          {!upcoming.length && !live.length && (
            <p className="text-gray-600">No upcoming events.</p>
          )}
        </div>

        {/* ⚫ ENDED */}
        {ended.length > 0 && (
          <>
            <h3 className="text-2xl text-gray-500 mb-6">Past Events</h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ended.map((ev) => (
                <div
                  key={ev._id}
                  className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden opacity-70"
                >
                  <div className="relative">
                    <img
                      src={ev.imageUrl}
                      alt={ev.title}
                      className="w-full h-44 object-cover grayscale"
                    />
                    <span className="absolute top-2 right-2 bg-gray-700 text-gray-300 text-xs px-3 py-1 rounded-full">
                      Ended
                    </span>
                  </div>

                  <div className="p-4">
                    <h4 className="text-gray-400">{ev.title}</h4>
                    <p className="text-gray-600 text-xs mt-1">
                      {ev.start.toLocaleDateString()}
                    </p>

                    {ev.location && (
                      <p className="text-gray-600 text-xs">📍 {ev.location}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
