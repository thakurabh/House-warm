import { useRef, useEffect } from "react";
import { motion } from "./effects";
export default function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d"),
      flakes = Array.from({ length: 135 }, () => [
        Math.random(),
        Math.random(),
        Math.random(),
      ]);
    let flakeCount;
    function resize() {
      c.width = c.offsetWidth;
      c.height = c.offsetHeight;
      flakeCount = Math.min(
        135,
        Math.max(46, Math.round((c.width * c.height) / 5400)),
      );
    }
    resize();
    window.addEventListener("resize", resize);
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    let last = 0;
    let snowFrame;
    function snow(t) {
      if (motion.matches || document.hidden || scrollY > c.height) {
        snowFrame = null;
        return;
      }
      snowFrame = requestAnimationFrame(snow);
      if (t - last < 30) return;
      let dt = Math.min(t - last, 60);
      last = t;
      ctx.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < flakeCount; i++) {
        let f = flakes[i],
          r = f[2];
        f[1] = (f[1] + (dt * (0.012 + 0.05 * r)) / c.height) % 1;
        ctx.fillStyle = "rgba(255,249,226," + (0.26 + 0.55 * r) + ")";
        ctx.beginPath();
        ctx.arc(
          c.width * f[0] + 15 * Math.sin(t / 1600 + i),
          f[1] * c.height,
          0.4 + 1.7 * r,
          0,
          7,
        );
        ctx.fill();
      }
    }
    function wakeSnow() {
      if (motion.matches) ctx.clearRect(0, 0, c.width, c.height);
      if (
        !snowFrame &&
        !motion.matches &&
        scrollY <= c.height &&
        !document.hidden
      )
        snowFrame = requestAnimationFrame(snow);
    }
    addEventListener("scroll", wakeSnow, { passive: true });
    document.addEventListener("visibilitychange", wakeSnow);
    motion.addEventListener("change", wakeSnow);
    wakeSnow();

    return () => {
      cancelAnimationFrame(snowFrame);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", wakeSnow);
      document.removeEventListener("visibilitychange", wakeSnow);
      motion.removeEventListener("change", wakeSnow);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
