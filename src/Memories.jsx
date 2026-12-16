import { Fragment } from "react";
const stories = [
  {
    id: "lake",
    url: "lake.webp",
    width: "1086",
    height: "1448",
    alt: "A man beside a lake with a palace in the distance",
    title: "By the lake",
    lines: [
      "“Sometimes I leave my phone",
      "in my pocket just to watch",
      "the sky move across the water.”",
    ],
  },
  {
    id: "city",
    url: "city.webp",
    width: "1086",
    height: "1448",
    alt: "A woman in red walking past a scarlet bus",
    title: "The long way home",
    lines: [
      "“I could catch the bus,",
      "but the sun is out and I’ve got",
      "a whole song left.”",
    ],
  },
  {
    id: "tulips",
    url: "tulips.webp",
    width: "1086",
    height: "1448",
    alt: "A couple carrying tulips through a flower field",
    title: "Two pots of tulips",
    lines: [
      "“We went to pick one colour.",
      "You liked the red, I liked the pink,",
      "and now we need two windowsills.”",
    ],
  },
  {
    id: "evening",
    url: "evening.webp",
    width: "1536",
    height: "1024",
    alt: "A couple in black under warm lights",
    title: "All dressed up",
    lines: [
      "“My favourite part of a night out",
      "is the ride home, when we laugh",
      "about the same things",
      "all over again.”",
    ],
  },
  {
    id: "doorstep",
    url: "doorstep.webp",
    width: "1086",
    height: "1448",
    alt: "A couple standing together in a sunlit doorway",
    title: "At our door",
    lines: [
      "“Two pairs of shoes by the door,",
      "a light left on, and",
      "a little room for yours.”",
    ],
  },
];
const effects = {
  lake: [
    [15, 46],
    [26, 52],
    [33, 43],
    [39, 49],
    [12, 53],
    [30, 48],
  ],
  city: [
    [9, 22],
    [24, 9],
    [52, 13],
    [10, 35],
  ],
  tulips: [
    [10, 36],
    [19, 44],
    [85, 36],
    [73, 50],
    [91, 55],
    [12, 63],
  ],
  evening: [
    [16, 32],
    [18, 30],
    [18, 41],
    [97, 36],
    [97, 42],
    [44, 66],
  ],
  doorstep: [
    [86, 10],
    [78, 25],
    [75, 39],
    [17, 23],
    [12, 42],
  ],
};

export default function Memories() {
  return stories.map(({ id, url, width, height, alt, title, lines }) => (
    <section
      key={id}
      className="memory"
      id={id}
      aria-labelledby={id + "-heading"}
    >
      <div className="spread">
        <figure>
          <img
            src={url}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
          />
          <div className="artwork" aria-hidden="true">
            {effects[id].map(([x, y], i) => (
              <i key={i} style={{ left: x + "%", top: y + "%", "--n": i }} />
            ))}
          </div>
        </figure>
        <div className="caption">
          <h2 id={id + "-heading"}>{title}</h2>
          <blockquote>
            {lines.map((line, i) => (
              <Fragment key={line}>
                {i > 0 ? " " : null}
                <span className="verse">{line}</span>
              </Fragment>
            ))}
          </blockquote>
        </div>
      </div>
    </section>
  ));
}
