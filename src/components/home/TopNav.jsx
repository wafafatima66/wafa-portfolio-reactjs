import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

const ITEMS = [
  { id: "home", label: "Home", to: "/" },
  { id: "projects", label: "Projects", to: "/projects" },
  { id: "experience", label: "Experience", to: "/#experience" },
  { id: "blog", label: "Blog", to: "/blog" },
  { id: "academic", label: "Academic", to: "/academic" },
];

const fromPath = (pathname) => {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/projects") || pathname.startsWith("/casestudy")) return "projects";
  if (pathname.startsWith("/work")) return "experience";
  if (pathname.startsWith("/blog")) return "blog";
  if (pathname.startsWith("/academic")) return "academic";
  return null;
};

// One menu for every page. On the homepage the highlight follows the section in view.
const TopNav = () => {
  const { pathname } = useLocation();
  const [spy, setSpy] = useState(null);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const active = isHome ? spy || "home" : fromPath(pathname);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setSpy(null);
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const top = (id) => document.getElementById(id)?.getBoundingClientRect().top;
      const research = top("research");
      const experience = top("experience");
      if (research !== undefined && research <= line) setSpy("academic");
      else if (experience !== undefined && experience <= line) setSpy("experience");
      else setSpy(null);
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
  }, [isHome]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto relative">
        <nav
          aria-label="Site menu"
          className="flex items-center gap-2 rounded-full bg-white/80 p-1.5 pl-5 shadow-[0_0_0_1px_rgba(31,33,33,0.06),0_12px_34px_-14px_rgba(31,33,33,0.3)] backdrop-blur-xl"
        >
          <Link to="/" className="mr-2 flex items-center text-[1.05rem] font-medium tracking-tight text-[#1f2121]">
            fatima<span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" />
          </Link>

          <ul className="hidden items-center gap-0.5 rounded-full bg-[#f1f1ef] p-1 md:flex">
            {ITEMS.map((t) => (
              <li key={t.id} className="relative">
                {active === t.id && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(31,33,33,0.18)]"
                  />
                )}
                <Link
                  to={t.to}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === t.id ? "text-[#ff5a1f]" : "text-[#1f2121]/75 hover:text-[#1f2121]"
                  }`}
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full bg-[#f1f1ef] px-4 py-2.5 text-sm text-[#1f2121] md:hidden"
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
              className="absolute left-0 right-0 top-full mt-2 rounded-3xl bg-white/95 p-3 text-[#1f2121] shadow-[0_0_0_1px_rgba(31,33,33,0.06),0_18px_40px_-16px_rgba(31,33,33,0.35)] backdrop-blur-xl md:hidden"
            >
              {ITEMS.map((t) => (
                <li key={t.id}>
                  <Link to={t.to} className={`block rounded-2xl px-4 py-3 text-sm ${active === t.id ? "bg-[#f1f1ef] text-[#ff5a1f]" : ""}`}>
                    {t.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className="btn-coral mt-2 w-full justify-center text-sm font-medium">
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
