import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.8,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    let rafId

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return children;
}