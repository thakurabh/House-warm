import { useRef, useEffect, useState } from "react";
import Snow from "./Snow";
import { motion, sparkle } from "./effects";
import { fly } from "./sleigh";
import { event, eventNameParts } from "./event";
const lights = [
  [0.47, 0.59],
  [0.703, 0.163],
  [0.735, 0.409],
  [0.816, 0.56],
  [0.568, 0.635],
  [0.76, 0.6],
  [0.865, 0.49],
];
const stars = [
  [0.704, 0.16],
  [0.487, 0.52],
  [0.817, 0.559],
  [0.891, 0.49],
  [0.735, 0.405],
  [0.47, 0.578],
  [0.85, 0.684],
];
export default function Hero() {
  const [opened, setOpened] = useState(false);
  const scene = useRef(null),
    header = useRef(null);
  useEffect(() => {
    const id = setTimeout(() => {
      if (scrollY < 80) fly(header.current);
    }, 2300);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!opened) return;
    const escape = (e) => {
      if (e.key === "Escape") setOpened(false);
    };
    const timer = setTimeout(() => setOpened(false), 3200);
    document.addEventListener("keydown", escape);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", escape);
    };
  }, [opened]);
  function move(e) {
    if (!motion.matches && e.pointerType === "mouse")
      scene.current.style.translate =
        (e.clientX / innerWidth - 0.5) * 1.6 + "% 0";
  }
  function open(e) {
    sparkle(e.currentTarget, 26);
    if (!motion.matches && !e.ctrlKey && !e.metaKey && !e.shiftKey)
      setOpened(true);
  }
  return (
    <>
      <header
        ref={header}
        onPointerMove={move}
        onPointerLeave={() => (scene.current.style.translate = "")}
        id="home"
      >
        <div ref={scene} className="scene">
          <img src="home.webp" fetchPriority="high" alt="" />
          {lights.map(([x, y], i) => (
            <i
              key={i}
              className="light"
              style={{
                right: 96 - x * 100 + "%",
                top: y * 100 + "%",
                animationDelay: -i * 0.63 + "s",
              }}
            />
          ))}
          {stars.map(([x, y], i) => (
            <span
              aria-hidden="true"
              className="glimmer"
              key={i}
              style={{
                "--x": x * 100 + "%",
                "--y": y * 100 + "%",
                "--lag": -i * 0.71 + "s",
              }}
            >
              ✦
            </span>
          ))}
        </div>
        <div className="hero">
          <div className="star" aria-hidden="true">
            ✦
          </div>
          <div className="label">You're invited</div>
          <h1>
            {eventNameParts[0]}
            {eventNameParts.length > 1 && (
              <em>&amp; {eventNameParts.slice(1).join(" & ")}</em>
            )}
          </h1>
          <div className="date">
            {event.dateLabel} <b>✦</b> {event.timeLabel}
          </div>
          <a href="#invitation" onClick={open} className="action">
            <svg viewBox="0 0 24 24">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M3 6l9 7 9-7" />
            </svg>
            Open invitation
          </a>
        </div>
        <Snow />
        <span aria-hidden="true" className="comet" />
      </header>
      <div
        className={opened ? "delivery unseal" : "delivery"}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setOpened(false);
        }}
        aria-hidden="true"
      >
        <div className="envelope">
          <div className="lid"></div>
          <div className="letter">
            <span className="event-name">
              {eventNameParts[0]}{" "}
              {eventNameParts.length > 1 && (
                <i>&amp; {eventNameParts.slice(1).join(" & ")}</i>
              )}
            </span>
            <span className="event-day">25 December</span>
          </div>
          <div className="pocket"></div>
          <b>✦</b>
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className="gilt"
              style={{
                left: i % 2 ? "96%" : "4%",
                "--reach": (i % 2 ? 1 : -1) * (4 + ((i * 7) % 13)) + "%",
                "--height": -15 - (i % 8) * 12 + "%",
                "--delay": 0.64 + i * 0.092 + "s",
                fontSize: 12 + (i % 4) * 4,
              }}
            >
              ✦
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
