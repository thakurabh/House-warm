import { useEffect, useRef, useState } from "react";
import { motion, sparkle, sparkleAt } from "./effects";
import { event } from "./event";
import { fly } from "./sleigh";
const bulbs = [];
let order = 0;
for (const [y, w, n] of [
  [145, 58, 10],
  [112, 46, 8],
  [83, 32, 6],
  [55, 18, 4],
]) {
  bulbs.push(
    <path
      key={"wire" + y}
      stroke="#bd9760"
      strokeWidth="1"
      d={"M" + (100 - w) + " " + (y - 7) + "q" + w + " 21 " + w * 2 + " 0"}
    />,
  );
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    bulbs.push(
      <circle
        key={order}
        cx={100 - w + 2 * w * u}
        cy={y - 7 + 42 * u * (1 - u)}
        r="3.6"
        style={{
          "--tone": ["#ffbe42", "#ff665c", "#fff2ab", "#f9eee1"][order % 4],
          "--i": order,
        }}
      />,
    );
    order++;
  }
}
function Tree() {
  const [lit, setLit] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!lit || motion.matches) return;
    const box = ref.current;
    fly(box.closest("footer"));
    sparkle(box.querySelector(".topper"), 24);
    const ids = [-1, 1].map((side) =>
      setTimeout(
        () => {
          const r = box.getBoundingClientRect();
          if (r.top > 0)
            sparkleAt(r.left + r.width * (0.5 + side * 0.3), r.top, 15);
        },
        side === 1 ? 1450 : 1050,
      ),
    );
    return () => ids.forEach(clearTimeout);
  }, [lit]);
  return (
    <div className="holiday" ref={ref}>
      <button
        type="button"
        className="tree"
        aria-pressed={lit}
        aria-label="Christmas tree lights"
        onClick={() => setLit((v) => !v)}
      >
        <svg viewBox="0 0 200 192" aria-hidden="true">
          <defs>
            <linearGradient id="fir" x2="0" y2="1">
              <stop stopColor="#36735b" />
              <stop offset="1" stopColor="#0b382b" />
            </linearGradient>
            <g id="bough">
              <path
                fill="url(#fir)"
                stroke="#609876"
                strokeWidth="1"
                d="M100 24Q86 62 33 93L51 91 23 112Q54 111 72 102L65 112Q85 111 100 105Q116 113 139 112L128 104Q151 112 177 112L149 91 167 93Q119 66 100 24Z"
              />
              <path
                stroke="#f1edda"
                strokeWidth="3"
                d="M28 111Q56 110 70 103M73 111Q85 111 99 105M136 106Q148 111 172 111"
              />
            </g>
          </defs>
          <ellipse
            cx="100"
            cy="178"
            rx="85"
            ry="6"
            fill="#e9f4ed"
            opacity=".38"
            stroke="none"
          />
          <path stroke="#ad7c42" strokeWidth="12" d="M100 147V176" />
          <use href="#bough" transform="translate(0 51)" />
          <use href="#bough" transform="translate(22 35) scale(.78)" />
          <use href="#bough" transform="translate(47 10) scale(.53)" />
          <g className="bulbs">{bulbs}</g>
          <path
            className="topper"
            d="M100 3L104 14 116 14 107 22 110 34 100 27 90 34 93 22 84 14 96 14Z"
          />
        </svg>
        <span>{lit ? "Turn off lights" : "Light the tree"}</span>
      </button>
    </div>
  );
}
export default function Location() {
  const [label, setLabel] = useState("Copy address");
  const timeout = useRef();
  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(event.address);
      setLabel("Address copied");
    } catch {
      const range = document.createRange();
      range.setStartBefore(document.querySelector("#location h2"));
      range.setEndAfter(document.querySelector("#location p"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setLabel("Address selected · Use Copy");
    }
    timeout.current = setTimeout(() => setLabel("Copy address"), 3500);
  }
  return (
    <footer id="location">
      <div>
        <svg className="trail" viewBox="0 0 200 46" aria-hidden="true">
          <path
            pathLength="1"
            d="M5 29 Q40 0 80 25 T126 15 Q126 2 112 13 T153 24 Q173 12 195 20"
          />
          <circle cx="195" cy="20" r="3" fill="currentColor" />
        </svg>
        <div className="label">Our new home</div>
        <h2>{event.street}</h2>
        <p>{event.city}</p>
        <a
          className="action"
          target="_blank"
          rel="noopener"
          onClick={(e) => sparkle(e.currentTarget, 26)}
          href={
            "https://www.google.com/maps/dir/?api=1&destination=" +
            encodeURIComponent(event.address)
          }
        >
          <svg viewBox="0 0 24 24">
            <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Get directions
        </a>
        <button id="copy" type="button" aria-live="polite" onClick={copy}>
          {label}
        </button>
        <Tree />
        <em>With love from Topiary Lane</em>
        <p className="farewell">
          Thank you for being part of our story. We can’t wait to open the door
          and say, “Come on in.”
        </p>
        <a className="back" href="#home">
          Back to the top
        </a>
      </div>
    </footer>
  );
}
