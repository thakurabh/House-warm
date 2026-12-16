import { motion } from "./effects";
export const sleigh = `<svg aria-hidden="true" class="flight" viewBox="0 0 270 76">
<defs><g id="deer">
<path fill="currentColor" stroke="none" d="M5 28Q-3 24 0 19L9 23Q24 18 34 22L42 12Q43 6 50 7L60 11Q60 16 48 15L43 30Q40 37 13 34Z"/>
<path stroke-width="3" d="M45 10L38 5 36 0M39 6L32 5M44 9L42 1M10 30L3 40 -9 41M16 31L11 40 5 47M38 30L53 26 60 32M35 32L46 37 54 37"/>
<circle cx="60" cy="11" r="2.2" fill="#ff6752" stroke="none"/></g></defs>
<g class="sled"><path stroke-width="3" d="M9 68H74Q92 66 88 57Q85 52 81 57M22 59V68M64 59V68"/><path fill="currentColor" d="M5 33Q28 44 51 44Q72 47 78 36Q75 59 60 60H27Q14 60 5 33M21 39Q10 25 27 17L24 12 34 14 31 19Q43 27 37 42Z"/><path fill="#c43c39" d="M35 42Q38 20 49 23L60 34 68 32 69 37 54 40 50 45Z"/><circle cx="50" cy="20" r="7" fill="currentColor"/><path fill="#c43c39" d="M42 16L38 8Q54 3 57 16Z"/><circle cx="38" cy="8" r="3" fill="currentColor"/></g>
<path d="M64 34Q85 64 145 33Q177 55 223 24" stroke-width="1"/>
<use class="runner" href="#deer" x="110" y="13"/><use class="runner two" href="#deer" x="194" y="4"/>
</svg>`;
let flights = 0;
export function fly(parent) {
  if (motion.matches || parent.querySelector(".flight")) return;
  // Unique <symbol> id per flight so repeated SVGs never share an id.
  const id = "deer-" + ++flights;
  parent.insertAdjacentHTML(
    "beforeend",
    sleigh.replace('id="deer"', `id="${id}"`).replaceAll('#deer"', `#${id}"`),
  );
  const el = parent.querySelector(".flight");
  el.addEventListener("animationend", (e) => {
    if (e.target === el) el.remove();
  });
}
