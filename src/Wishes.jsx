import { useRef, useState } from "react";
import { motion, sparkle } from "./effects";
const wishes = [
  "May you find a quiet morning this winter, with nowhere to rush off to and time to finish your tea while it’s hot.",
  "May someone make you laugh so hard this Christmas that you both forget what started it.",
  "May you always have a door you can knock on without calling first, and someone inside who’s glad it’s you.",
];

export default function Wishes() {
  const [selected, select] = useState(null);
  const gift = useRef(null);
  function choose(i, e) {
    select(i);
    if (!motion.matches) {
      gift.current.animate(
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 650, easing: "ease-out" },
      );
      sparkle(e.currentTarget.querySelector("span"), 16);
    }
  }
  return (
    <section id="wishes" aria-labelledby="wish-title">
      <div className="label">A little gift from us</div>
      <h2 id="wish-title">A Christmas wish for you</h2>
      <p>Pick an ornament to unwrap a wish.</p>
      <div className="baubles" role="group" aria-label="Christmas wishes">
        {["Peace", "Joy", "Love"].map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={selected === i}
            aria-controls="gift"
            onClick={(e) => choose(i, e)}
          >
            <span aria-hidden="true">{["❄", "✦", "♡"][i]}</span>
            {name}
          </button>
        ))}
      </div>
      <p id="gift" ref={gift} aria-live="polite" aria-atomic="true">
        {wishes[selected]}
      </p>
    </section>
  );
}
