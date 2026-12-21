import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "All projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

const FloatingMenu = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // Follow the section under the menu so it stays readable on light and dark backgrounds.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.innerHeight - 56;
      const hit = [...document.querySelectorAll("[data-theme]")].find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });
      setDark(hit?.dataset.theme === "dark");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const shell = dark
    ? "bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)]"
    : "bg-white/80 text-[#1f2121] shadow-[0_0_0_1px_rgba(169,139,242,0.3),0_10px_30px_-12px_rgba(31,33,33,0.25)]";
  const knob = dark ? "bg-white text-[#1f2121]" : "bg-[#1f2121] text-white";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <motion.nav
        layout
        aria-label="Site menu"
        style={{ borderRadius: 28 }}
        className={`pointer-events-auto flex max-w-full items-center gap-2 p-1 pl-6 backdrop-blur-xl transition-colors duration-300 ${shell}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.ul
              key="links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-1 py-2 pr-2 text-sm font-medium"
            >
              {LINKS.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} className="opacity-80 transition-opacity hover:opacity-100" onClick={() => setOpen(false)}>
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className="opacity-80 transition-opacity hover:opacity-100" onClick={() => setOpen(false)}>
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.span key="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pr-3 text-sm font-medium">
              Menu
            </motion.span>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg transition-colors duration-300 ${knob}`}
        >
          {open ? "\u00d7" : "="}
        </button>
      </motion.nav>
    </div>
  );
};

export default FloatingMenu;
