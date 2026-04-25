import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const CursorRadiant = () => {
  const cursorRef = useRef(null);
  const trail1Ref = useRef(null); // inner trail
  const trail2Ref = useRef(null); // middle trail
  const trail3Ref = useRef(null); // outer trail

  useEffect(() => {
    const cursor = cursorRef.current;
    const trail1 = trail1Ref.current;
    const trail2 = trail2Ref.current;
    const trail3 = trail3Ref.current;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };

    const moveCursor = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    document.addEventListener("mousemove", moveCursor);

    // GSAP smooth follow
    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.2;
      pos.y += (mouse.y - pos.y) * 0.2;

      // Small sharp cursor follows instantly
      gsap.set(cursor, { x: mouse.x, y: mouse.y });

      // Trails lag behind for comet effect
      gsap.set(trail1, { x: pos.x, y: pos.y });
      gsap.set(trail2, { x: pos.x, y: pos.y });
      gsap.set(trail3, { x: pos.x, y: pos.y });
    };

    gsap.ticker.add(tick);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <>
      {/* Small sharp cursor */}
      <div
        ref={cursorRef}
        className="fixed hidden md:block w-3 h-3 rounded-full pointer-events-none bg-cyan-400 shadow-[0_0_8px_#0ff,0_0_16px_#0ff,0_0_32px_#0ff] z-[9999] -translate-x-1/2 -translate-y-1/2"
      ></div>

      {/* Inner glow */}
      <div
        ref={trail1Ref}
        className="fixed w-20 h-20 rounded-full pointer-events-none bg-gradient-radial from-cyan-400/40 to-transparent z-[9998] blur-2xl -translate-x-1/2 -translate-y-1/2"
      ></div>

      {/* Middle glow */}
      <div
        ref={trail2Ref}
        className="fixed w-28 h-28 rounded-full pointer-events-none bg-gradient-radial from-cyan-400/20 to-transparent z-[9997] blur-3xl -translate-x-1/2 -translate-y-1/2"
      ></div>

      {/* Outer glow */}
      <div
        ref={trail3Ref}
        className="fixed w-36 h-36 rounded-full pointer-events-none bg-gradient-radial from-cyan-400/10 to-transparent z-[9996] blur-4xl -translate-x-1/2 -translate-y-1/2"
      ></div>
    </>
  );
};

export default CursorRadiant;
