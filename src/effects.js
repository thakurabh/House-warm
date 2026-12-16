import { useEffect } from "react";
export const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
function ornament(name, parent) {
  const item = document.createElement("span");
  item.setAttribute("aria-hidden", "true");
  item.className = name;
  parent.append(item);
  return item;
}
export function sparkle(el, count) {
  const box = el.getBoundingClientRect();
  sparkleAt(box.x + box.width / 2, box.y + box.height / 2, count);
}

// Burst of sparkles centred on viewport coordinates (x, y).
export function sparkleAt(x, y, count) {
  if (motion.matches) return;
  for (let i = 0; i < count; i++) {
    const point = ornament("burst", document.body),
      a = (i * 2 * Math.PI) / count,
      r = 55 + Math.random() * 125;
    point.textContent = "✦";
    point.style.cssText =
      "font-size:" +
      (10 + Math.random() * 17) +
      "px;left:" +
      x +
      "px;top:" +
      y +
      "px";
    const anim = point.animate(
      [
        { transform: "scale(.2)", opacity: 0 },
        { opacity: 1, offset: 0.18 },
        {
          transform:
            "translate(" +
            Math.cos(a) * r +
            "px," +
            (Math.sin(a) * r - 50) +
            "px) rotate(165deg)",
          opacity: 0,
        },
      ],
      { duration: 720 + Math.random() * 450, easing: "ease-out" },
    );
    anim.onfinish = () => point.remove();
  }
}

export function useReveals() {
  useEffect(() => {
    const watched = [];
    const delays = [];
    function observe(
      selector,
      threshold,
      apply,
      once = false,
      minimum = threshold,
    ) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const item of entries) {
            const active =
              item.isIntersecting && item.intersectionRatio >= minimum;
            if (!once || active) apply(item.target, active);
            if (once && active) observer.unobserve(item.target);
          }
        },
        { threshold },
      );
      document.querySelectorAll(selector).forEach((n) => observer.observe(n));
      watched.push(observer);
    }
    document.querySelectorAll(".paper, footer > div").forEach((box) => {
      Array.from(box.children)
        .filter((n) => !n.classList.contains("holiday"))
        .forEach((el, i) => {
          el.classList.add("enter");
          el.style.setProperty("--d", i * 0.105 + "s");
        });
    });
    observe(
      "#invitation,footer",
      0.12,
      (n) => n.classList.add("show"),
      true,
      0,
    );
    observe(
      ".memory figure,.memory .caption",
      0.12,
      (n) => n.classList.add("reveal"),
      true,
    );
    observe(".memory figure,#wishes", 0, (n, v) =>
      n.classList.toggle("in-view", v),
    );
    observe("#playlist", 0, (n, v) => n.classList.toggle("in-view", v));
    observe(
      "#invitation",
      0.35,
      (n, v) => {
        if (v)
          delays.push(
            setTimeout(() => sparkle(n.querySelector(".bow"), 18), 750),
          );
      },
      false,
      0,
    );

    const clear = () =>
      document.querySelectorAll(".burst,.flight").forEach((n) => n.remove());
    motion.addEventListener("change", clear);
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    return () => {
      watched.forEach((o) => o.disconnect());
      delays.forEach(clearTimeout);
      motion.removeEventListener("change", clear);
      clear();
    };
  }, []);
}
