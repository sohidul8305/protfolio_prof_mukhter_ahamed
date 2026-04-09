import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function EventSection() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch(`${API}/events`)
      .then((r) => r.json())
      .then(setEvents);
    console.log("working");
  }, []);

  const upcoming = events.filter((e) => new Date(e.eventDate) > new Date());
  const ended = events.filter((e) => new Date(e.eventDate) <= new Date());

  return (
    <section className="bg-black py-20 px-4 md:px-12" id="events">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-white mb-2"
        >
          Upcoming <span className="text-blue-500">Events</span>
        </motion.h2>
        <p className="text-gray-500 mb-12">
          Join us for these upcoming programs
        </p>

        {/* Upcoming */}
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
              <div className="p-6 flex flex-col justify-center">
                <span className="bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3">
                  Upcoming
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {ev.title}
                </h3>
                {ev.description && (
                  <p className="text-gray-400 text-sm mb-4">{ev.description}</p>
                )}
                {ev.location && (
                  <p className="text-blue-400 text-sm mb-4">📍 {ev.location}</p>
                )}
                <p className="text-gray-500 text-sm mb-4">
                  {new Date(ev.eventDate).toLocaleString()}
                </p>
                <CountdownTimer targetDate={ev.eventDate} />
              </div>
            </motion.div>
          ))}
          {!upcoming.length && (
            <p className="text-gray-600">No upcoming events at the moment.</p>
          )}
        </div>

        {/* Ended */}
        {ended.length > 0 && (
          <>
            <h3 className="text-2xl font-semibold text-gray-500 mb-6">
              Past Events
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    <h4 className="font-semibold text-gray-400">{ev.title}</h4>
                    <p className="text-gray-600 text-xs mt-1">
                      {new Date(ev.eventDate).toLocaleDateString()}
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
