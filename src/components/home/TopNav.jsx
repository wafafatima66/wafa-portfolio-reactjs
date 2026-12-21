import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

const TABS = [
  { id: "about", label: "About" },
  { id: "roles", label: "Roles" },
  { id: "how", label: "Process" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
];

const TopNav = () => {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);

  // Highlight the tab whose section has reached the upper part of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const current = [...TABS].reverse().find((t) => {
        const el = document.getElementById(t.id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive(current?.id ?? null);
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

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto relative">
        <nav
          aria-label="Site menu"
          className="flex items-center gap-2 rounded-full bg-[#232525]/85 p-1.5 pl-5 text-[var(--h-ink)] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_14px_34px_-14px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
          <a href="#top" className="mr-2 flex items-center text-[1.05rem] font-medium tracking-tight">
            fatima<span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" />
          </a>

          <ul className="hidden items-center gap-0.5 rounded-full bg-white/8 p-1 md:flex">
            {TABS.map((t) => (
              <li key={t.id} className="relative">
                {active === t.id && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-[#383b3b] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.5)]"
                  />
                )}
                <a
                  href={`#${t.id}`}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === t.id ? "text-[#ff8a5c]" : "text-white/70 hover:text-white"
                  }`}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full bg-white/8 px-4 py-2.5 text-sm md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>

          <Link to="/contact" className="btn-coral hidden text-sm font-medium sm:inline-flex">
            Get in touch <FaArrowRight className="text-[10px]" />
          </Link>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute left-0 right-0 top-full mt-2 rounded-3xl bg-[#232525]/95 p-3 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_18px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl md:hidden"
            >
              {TABS.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 text-sm ${active === t.id ? "bg-white/8 text-[#ff8a5c]" : ""}`}
                  >
                    {t.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-coral mt-2 w-full justify-center text-sm font-medium">
                  Get in touch <FaArrowRight className="text-[10px]" />
                </Link>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TopNav;
