import { useRef, useEffect, useState } from "react";
import { motion, sparkle } from "./effects";
import { event } from "./event";
const eventTime = Date.parse(event.start);
const secondsLeft = () => Math.floor((eventTime - Date.now()) / 1000);
const calendarTimestamp = (date) =>
  date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
const calendarEnd = new Date(eventTime + event.durationHours * 60 * 60 * 1000);
const googleCalendarUrl =
  "https://calendar.google.com/calendar/render?" +
  new URLSearchParams({
    action: "TEMPLATE",
    text: event.name,
    dates: `${calendarTimestamp(new Date(eventTime))}/${calendarTimestamp(calendarEnd)}`,
    details: event.description,
    location: event.address,
  });
function Digit({ value, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (motion.matches) return;
    const animation = ref.current.animate(
      [{ transform: "rotateX(55deg)", opacity: 0.45 }, {}],
      350,
    );
    return () => animation.cancel();
  }, [value]);
  return (
    <div>
      <strong ref={ref}>{String(value).padStart(2, "0")}</strong>
      <span>{label}</span>
    </div>
  );
}
function Countdown() {
  const [t, setT] = useState(secondsLeft);
  useEffect(() => {
    const id = setInterval(() => setT(secondsLeft()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className="clock"
      role="timer"
      aria-label={t > 0 ? `Time until ${event.name}` : event.name}
    >
      {t <= 0
        ? t > -event.durationHours * 60 * 60
          ? "Merry Christmas!"
          : "Thank you for celebrating with us!"
        : ["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
            <Digit
              key={label}
              label={label}
              value={
                Math.floor(t / [86400, 3600, 60, 1][i]) %
                [Infinity, 24, 60, 60][i]
              }
            />
          ))}
    </div>
  );
}
export default function Invitation() {
  return (
    <section id="invitation" tabIndex="-1">
      <svg className="bow" viewBox="0 0 110 74" aria-hidden="true">
        <path d="M55 33Q8 -15 4 25T55 35L16 61l15 -1 4 12Z" />
        <path d="M55 33Q102 -15 106 25T55 35L94 61l-15 -1 -4 12Z" />
        <rect
          fill="#bc2936"
          stroke="#781324"
          x="46"
          y="24"
          width="18"
          height="20"
          rx="6"
        />
      </svg>
      <div className="paper">
        <div className="label">Christmas Day</div>
        <h2>Christmas at our place</h2>
        <p>
          <span className="welcome">
            We keep picturing the first Christmas in our new home. Coats piled
            on the bed. Someone laughing in the kitchen. And you, ringing the
            doorbell.
          </span>
          <span className="signoff">Come make it feel like home.</span>
        </p>
        <Countdown />
        <p style={{ marginTop: 32 }}>
          {event.weekdayDateLabel}
          <br />
          {event.timeLabel} · Brampton local time
        </p>
        <a
          className="action"
          onClick={(e) => {
            sparkle(e.currentTarget, 26);
            if (/Android/i.test(navigator.userAgent)) {
              e.preventDefault();
              window.location.assign(googleCalendarUrl);
            }
          }}
          href="party.ics"
          download
        >
          <svg viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
          </svg>
          Add to calendar
        </a>
        <nav aria-label="Invitation shortcuts">
          <a href="#lake">Our story</a>
          <a href="#playlist">Music</a>
          <a href="#wishes">Wishes</a>
          <a href="#location">Directions</a>
        </nav>
      </div>
    </section>
  );
}
