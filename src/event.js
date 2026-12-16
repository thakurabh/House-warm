// Single source of truth for the party details.
// Used by the React components and by the Vite plugin (vite.config.js),
// which generates party.ics and the <title>/meta tags in index.html.
export const event = {
  name: "Housewarming & Christmas Party",
  start: "2026-12-25T16:00:00-05:00",
  durationHours: 4, // used only for the calendar file's end time
  dateLabel: "December 25, 2026",
  weekdayDateLabel: "Friday, December 25, 2026",
  timeLabel: "4:00 PM",
  address: "6 Topiary Lane, Brampton, Ontario, Canada",
  street: "6 Topiary Lane",
  city: "Brampton, Ontario",
  description:
    "You're invited to our first Christmas in our new home. Come make it feel like home.",
};

export const eventNameParts = event.name.split(" & ");
