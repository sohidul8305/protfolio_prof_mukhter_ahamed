import { useEffect, useState } from "react";
import { useLocation } from "react-router";

export default function PageLoader() {
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setLoading(true);
    setWidth(0);

    // Quickly jump to 80% then wait
    const t1 = setTimeout(() => setWidth(80), 50);
    // Complete after a short delay
    const t2 = setTimeout(() => setWidth(100), 400);
    // Hide bar after fade
    const t3 = setTimeout(() => setLoading(false), 600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  if (!loading) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        height: 3,
        background: "rgba(0,212,255,0.12)",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: "linear-gradient(90deg, #00b4d8, #00d4ff)",
          boxShadow: "0 0 10px rgba(0,212,255,0.6)",
          transition: width === 80 ? "width 0.35s ease" : "width 0.2s ease",
          borderRadius: "0 2px 2px 0",
        }}
      />
    </div>
  );
}
