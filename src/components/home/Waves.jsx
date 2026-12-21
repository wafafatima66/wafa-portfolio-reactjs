import { motion } from "framer-motion";

const LINES = Array.from({ length: 14 }, (_, i) => {
  const y = 70 + i * 54;
  return {
    d: `M-20 ${y} C 260 ${y - 46}, 500 ${y + 54}, 760 ${y} S 1200 ${y - 52}, 1460 ${y + 12}`,
    duration: 9 + (i % 5) * 1.3,
  };
});

// Soft contour lines drifting behind a dark section.
const Waves = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 h-full w-full"
    viewBox="0 0 1440 800"
    preserveAspectRatio="none"
  >
    {LINES.map((l, i) => (
      <motion.path
        key={i}
        d={l.d}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: l.duration, repeat: Infinity, ease: "easeInOut" }}
      />
    ))}
  </svg>
);

export default Waves;
