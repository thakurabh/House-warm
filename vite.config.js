import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { event } from "./src/event.js";

// Optional: set SITE_URL (e.g. https://our-party.vercel.app) when building so
// link previews (WhatsApp, iMessage, Facebook...) get an absolute og:image URL.
const siteUrl = (process.env.SITE_URL || "").replace(/\/$/, "");

const utc = (d) =>
  d
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
const esc = (s) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");

function ics() {
  const start = new Date(event.start);
  const end = new Date(start.getTime() + event.durationHours * 36e5);
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Topiary Lane//Christmas//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:christmas2026-6topiary@invitation.local",
      `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(start)}`,
      `DTEND:${utc(end)}`,
      `SUMMARY:${esc(event.name)}`,
      `DESCRIPTION:${esc(event.description)}`,
      `LOCATION:${esc(event.address)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n") + "\r\n"
  );
}

function eventFiles() {
  const tokens = {
    "{{EVENT_NAME}}": event.name,
    "{{EVENT_DATE}}": event.dateLabel,
    "{{EVENT_DESCRIPTION}}": event.description,
    "{{OG_IMAGE}}": `${siteUrl}/og-image.jpg`,
    "{{SITE_URL}}": siteUrl ? siteUrl + "/" : "",
  };
  return {
    name: "event-files",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        Object.entries(tokens).reduce(
          (out, [k, v]) =>
            out.replaceAll(k, v.replace(/&/g, "&amp;").replace(/"/g, "&quot;")),
          html,
        ),
    },
    configureServer(server) {
      server.middlewares.use("/party.ics", (_req, res) => {
        res.setHeader("Content-Type", "text/calendar; charset=utf-8");
        res.end(ics());
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "party.ics", source: ics() });
    },
  };
}

export default defineConfig({ plugins: [react(), eventFiles()], base: "./" });
