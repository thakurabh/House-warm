import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
export default function Music() {
  const ref = useRef(null),
    toggleRef = useRef(null);
  const [label, setLabel] = useState(null);
  useEffect(() => {
    const song = ref.current,
      controller = new AbortController();
    let unlocked = false;
    function listen(node, name, handler, options) {
      node.addEventListener(name, handler, {
        ...(options === true ? { capture: true } : options),
        signal: controller.signal,
      });
    }
    const key = "topiary:andy-williams:hook-v1";
    let saved = 0,
      restored = false,
      pausedHere = false,
      attempt = 0,
      lastWrite = -1;
    try {
      saved = Number(localStorage.getItem(key));
    } catch {
      /* storage unavailable (private mode) */
    }
    if (!Number.isFinite(saved) || saved < 0) saved = 0;
    function save() {
      if (!restored || song.seeking || !Number.isFinite(song.currentTime))
        return;
      try {
        localStorage.setItem(key, String(song.currentTime));
      } catch {
        /* storage unavailable (private mode) */
      }
    }
    function restore() {
      if (restored || !song.readyState) return;
      if (saved > 0 && saved < song.duration) song.currentTime = saved;
      restored = true;
    }
    function render() {
      const playing = !song.paused && !song.ended;
      document.body.classList.toggle("playing", playing);
      setLabel(
        !unlocked
          ? null
          : playing
            ? "Pause music"
            : song.currentTime > 0 || saved > 0
              ? "Resume music"
              : "Play music",
      );
    }
    async function start() {
      const id = ++attempt;
      restore();
      try {
        await song.play();
      } catch {
        if (id === attempt) render();
      }
    }
    song.volume = 0.55;
    listen(song, "loadedmetadata", restore);
    listen(song, "playing", () => {
      pausedHere = false;
      unlocked = true;
      render();
    });
    listen(song, "pause", () => {
      pausedHere = true;
      save();
      render();
    });
    listen(song, "timeupdate", () => {
      const second = Math.floor(song.currentTime);
      if (second !== lastWrite) {
        lastWrite = second;
        save();
      }
    });
    listen(song, "seeked", save);
    listen(window, "pagehide", save);
    listen(window, "pageshow", (e) => {
      if (e.persisted && song.paused) start();
    });
    listen(document, "visibilitychange", () => {
      if (document.hidden) save();
    });
    toggleRef.current = () => {
      if (song.paused) start();
      else {
        pausedHere = true;
        song.pause();
      }
    };
    function unlock(event) {
      if (
        unlocked ||
        pausedHere ||
        !song.paused ||
        event.composedPath().includes(song)
      )
        return;
      start();
    }
    listen(document, "click", unlock, true);
    listen(
      document,
      "pointerup",
      (event) => {
        if (event.pointerType === "touch" && event.isPrimary) unlock(event);
      },
      { capture: true, passive: true },
    );

    render();
    start();
    return () => {
      attempt++;
      save();
      controller.abort();
      song.pause();
      document.body.classList.remove("playing");
    };
  }, []);
  return (
    <>
      {createPortal(
        <button
          type="button"
          hidden={!label}
          onClick={() => toggleRef.current?.()}
          id="music"
          aria-controls="song"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18V5l12-3v14M9 9l12-3" />
            <ellipse cx="6" cy="18" rx="3" ry="2.5" />
            <ellipse cx="18" cy="16" rx="3" ry="2.5" />
          </svg>
          <span>{label}</span>
        </button>,
        document.body,
      )}
      <section id="playlist" aria-labelledby="playlist-heading">
        <div className="label">Our Christmas song</div>
        <div className="vinyl" aria-hidden="true">
          ✦
        </div>
        <h2 id="playlist-heading">It’s the Most Wonderful Time of the Year</h2>
        <p>Andy Williams</p>
        <audio
          ref={ref}
          id="song"
          controls
          loop
          preload="metadata"
          aria-label="It’s the Most Wonderful Time of the Year by Andy Williams"
          src="holiday.mp3"
        ></audio>
      </section>
    </>
  );
}
