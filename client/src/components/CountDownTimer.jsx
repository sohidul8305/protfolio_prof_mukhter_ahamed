import { useState, useEffect } from "react";

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate) - new Date();
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div className="flex gap-3">
      {Object.entries(timeLeft).map(([unit, val]) => (
        <div
          key={unit}
          className="bg-blue-950 border border-blue-800 rounded-xl px-3 py-2 text-center min-w-[56px]"
        >
          <p className="text-2xl font-bold text-blue-300 tabular-nums">
            {String(val).padStart(2, "0")}
          </p>
          <p className="text-xs text-gray-500 capitalize">{unit}</p>
        </div>
      ))}
    </div>
  );
}
