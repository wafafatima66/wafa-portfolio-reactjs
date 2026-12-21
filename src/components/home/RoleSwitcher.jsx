import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";

const ROLES = [
  {
    id: "dev",
    label: "Developer",
    line: "From the database schema to the interface.",
    chips: ["PHP", "Laravel", "WordPress", "React", "Next.js", "MySQL"],
    steps: [
      { title: "Model the data", note: "A 42-table MySQL schema behind the HR system.", cta: "HR system case study", to: "/casestudy/8" },
      { title: "Build the product", note: "PHP, Laravel, WordPress, React and Next.js across five roles.", cta: "See all projects", to: "/projects" },
      { title: "Ship it", note: "Every release logged with its branch, PR link and outcome.", cta: "The Loud Spectrum role", to: "/work/1" },
    ],
  },
  {
    id: "ml",
    label: "ML researcher",
    line: "From raw survey data to a published paper.",
    chips: ["Python", "scikit-learn", "XGBoost", "Optuna", "Streamlit"],
    steps: [
      { title: "Compare the options", note: "Five regression models scored on MAE, MSE and R\u00b2.", cta: "Salary prediction case study", to: "/casestudy/6" },
      { title: "Tune and select", note: "XGBoost with Optuna tuning and threshold-based feature selection.", cta: "See the publications", href: "#research" },
      { title: "Publish", note: "Two IEEE conference papers, in 2025 and 2026.", cta: "Read the papers", href: "#research" },
    ],
  },
  {
    id: "pm",
    label: "Project manager",
    line: "From a vague request to a tracked release.",
    chips: ["ClickUp", "GitHub", "Figma", "Search Console", "Brevo"],
    steps: [
      { title: "Capture the request", note: "Underspecified requirements are flagged before they are assigned.", cta: "The Loud Spectrum role", to: "/work/1" },
      { title: "Plan the sprint", note: "Monthly ClickUp sprint folders, split by workstream.", cta: "The Loud Spectrum role", to: "/work/1" },
      { title: "Track it to done", note: "Bugs ranked P1 or P2 and linked to the PR that fixed them.", cta: "The Loud Spectrum role", to: "/work/1" },
    ],
  },
];

const STEP_MS = 2600;

const Status = ({ state, playing }) => {
  if (state === "done")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f6ee] px-2.5 py-1 text-[0.7rem] font-medium text-[#1f7a4a]">
        <span aria-hidden="true">&#10003;</span> Done
      </span>
    );
  if (state === "active")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e8] px-2.5 py-1 text-[0.7rem] font-medium text-[#d9480f]">
        <span className={`h-1.5 w-1.5 rounded-full bg-[#ff5a1f] ${playing ? "animate-pulse" : ""}`} />
        {playing ? "Executing" : "Selected"}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-1 text-[0.7rem] font-medium text-[var(--h-muted)]">
      <span className="h-1.5 w-1.5 rounded-full bg-black/25" /> Waiting
    </span>
  );
};

// Click a tab to switch roles and a step to open it. Steps run on their own until you take over; the card follows the pointer.
const RoleSwitcher = () => {
  const still = useReducedMotion();
  const [role, setRole] = useState(0);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(!still);
  const [hovering, setHovering] = useState(false);
  const cardRef = useRef(null);
  const current = ROLES[role];
  const playing = auto && !hovering;
  const steps = current.steps.length;

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % (steps + 1)), STEP_MS);
    return () => clearInterval(id);
  }, [playing, steps, role]);

  const pickRole = useCallback((i) => {
    setRole(i);
    setActive(0);
  }, []);

  const onTabKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (role + (e.key === "ArrowRight" ? 1 : ROLES.length - 1)) % ROLES.length;
    pickRole(next);
    document.getElementById(`role-tab-${ROLES[next].id}`)?.focus();
  };

  const onMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    cardRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const select = (i) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{ "--mx": "50%", "--my": "0px" }}
      className="relative overflow-hidden rounded-[32px] bg-[#f4f3f0] p-3 shadow-[0_0_0_1px_rgba(31,33,33,0.1)] md:p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,90,31,0.09), transparent 65%)" }}
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Roles" onKeyDown={onTabKey} className="flex flex-wrap gap-1 rounded-full bg-white/70 p-1">
          {ROLES.map((r, i) => (
            <button
              key={r.id}
              id={`role-tab-${r.id}`}
              role="tab"
              type="button"
              tabIndex={role === i ? 0 : -1}
              aria-selected={role === i}
              onClick={() => pickRole(i)}
              className="relative rounded-full px-4 py-2 text-sm"
            >
              {role === i && (
                <motion.span
                  layoutId="role-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-3px_rgba(31,33,33,0.25)]"
                />
              )}
              <span className={`relative ${role === i ? "font-medium" : "text-[var(--h-muted)]"}`}>{r.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            if (auto) setAuto(false);
            else {
              setActive(0);
              setAuto(true);
            }
          }}
          className="f-mono rounded-full px-4 py-2 text-xs text-[var(--h-muted)] shadow-[0_0_0_1px_rgba(31,33,33,0.12)] transition-colors hover:text-[var(--h-ink)]"
        >
          {auto ? "Pause" : "Play"}
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="relative mt-6 grid gap-8 md:grid-cols-[minmax(220px,0.85fr)_1.4fr] md:gap-10 md:p-3"
        >
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="f-mono text-xs text-[var(--h-muted)]">
                {String(role + 1).padStart(2, "0")} / {String(ROLES.length).padStart(2, "0")}
              </p>
              <p className="f-thin mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08]">{current.line}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {current.chips.map((c) => (
                <li key={c} className="rounded-full bg-white px-3 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.08)]">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <ol className="space-y-3">
            {current.steps.map((s, i) => {
              const state = active > i ? "done" : active === i ? "active" : "waiting";
              const open = state === "active";
              return (
                <li
                  key={s.title}
                  className={`overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_rgba(31,33,33,0.07)] transition-all duration-300 ${
                    open ? "shadow-[0_0_0_1.5px_rgba(255,90,31,0.55),0_16px_34px_-22px_rgba(255,90,31,0.55)]" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => select(i)}
                    className="block w-full p-4 text-left"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="f-mono text-[0.7rem] text-[var(--h-muted)]">
                        {String(i + 1).padStart(2, "0")} / {String(steps).padStart(2, "0")}
                      </span>
                      <Status state={state} playing={playing} />
                    </span>
                    <span className="mt-2 block text-[1.05rem] font-medium">{s.title}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4">
                          <p className="text-sm leading-relaxed text-[var(--h-muted)]">{s.note}</p>
                          {s.to ? (
                            <Link to={s.to} className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#d9480f] hover:underline">
                              {s.cta} <FaArrowRight className="text-[10px]" />
                            </Link>
                          ) : (
                            <a href={s.href} className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#d9480f] hover:underline">
                              {s.cta} <FaArrowRight className="text-[10px]" />
                            </a>
                          )}
                          {playing && (
                            <motion.span
                              key={`${role}-${active}`}
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                              className="mt-4 block h-0.5 rounded-full bg-[#ff5a1f]"
                            />
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RoleSwitcher;
