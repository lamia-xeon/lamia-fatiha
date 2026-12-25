// Decorative hand-drawn sketches on software themes. Hidden from screen readers.
const art = {
  code: <path d="M20 18 6 32l15 13M44 18l15 13-14 15M37 10 27 54" />,
  braces: <path d="M25 9c-11 0-6 9-8 17-1 4-4 5-8 6 5 1 7 3 8 7 2 8-3 17 9 16M39 9c11 0 6 9 8 17 1 4 4 5 8 6-5 1-7 3-8 7-2 8 3 17-9 16" />,
  branch: <path d="M18 16a6 6 0 1 0 0-.1M18 53a6 6 0 1 0 0-.1M47 22a6 6 0 1 0 0-.1M18 22v24M47 28c0 13-15 10-29 17" />,
  terminal: <path d="M7 13c17-2 34-1 50 0 1 13 1 25 0 38-17 1-34 2-50 0-1-13-1-25 0-38ZM16 24l9 8-9 8M32 42h15" />,
  phone: <path d="M20 6c8-1 16-1 24 0 2 17 2 35 0 52-8 1-16 1-24 0-2-17-2-35 0-52ZM28 12h8M29 51h6" />,
  database: <path d="M12 15c0-10 40-10 40 0s-40 10-40 0v34c0 10 40 10 40 0V15M12 32c0 10 40 10 40 0" />,
  bug: <path d="M22 28c0-13 20-13 20 0v12c0 17-20 17-20 0ZM22 30h20M32 30v22M22 36H9M42 36h13M23 46l-11 8M41 46l11 8M25 20l-8-10M39 20l8-10" />,
  graph: <path d="M9 8v47h48M15 46l11-13 10 7 18-24M44 16h10v10M26 33a2 2 0 1 0 .1 0M36 40a2 2 0 1 0 .1 0" />,
};

// [sketch, top, side, offset, size, tilt]
const places: [keyof typeof art, string, "left" | "right", string, number, number][] = [
  ["code", "1.5%", "right", "44%", 72, -10],
  ["braces", "9%", "left", "43%", 56, 12],
  ["phone", "2.5%", "right", "3%", 64, 14],
  ["terminal", "13%", "right", "5%", 80, 6],
  ["branch", "21%", "right", "3%", 76, -8],
  ["graph", "29%", "right", "4%", 88, 5],
  ["database", "38%", "left", "1%", 64, 9],
  ["bug", "47%", "right", "3%", 68, -14],
  ["code", "56%", "left", "3%", 72, 8],
  ["terminal", "65%", "right", "4%", 72, -7],
  ["braces", "74%", "left", "0.5%", 60, -12],
  ["graph", "83%", "right", "5%", 76, -5],
  ["branch", "92%", "left", "5%", 64, 10],
];

export default function Doodles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-accent opacity-35">
      {places.map(([name, top, side, offset, size, tilt], i) => (
        <svg
          key={i}
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`doodle absolute max-sm:scale-60 ${i < 3 ? "max-lg:hidden" : i < 5 ? "max-sm:hidden" : ""}`}
          style={{ top, [side]: offset, width: size, height: size, rotate: `${tilt}deg`, animationDelay: `${i * -0.7}s` }}
        >
          {art[name]}
        </svg>
      ))}
    </div>
  );
}
