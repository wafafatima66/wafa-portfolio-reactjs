import { useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { useSequence } from "./useSequence";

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

const PER_ROLE = 3;
const TOTAL = ROLES.length * PER_ROLE;

const Status = ({ state, live }) => {
  if (state === "done")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(70,200,130,0.14)] px-2.5 py-1 text-[0.7rem] font-medium text-[#6fdca5]">
        <span aria-hidden="true">&#10003;</span> Done
      </span>
    );
  if (state === "active")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,90,31,0.16)] px-2.5 py-1 text-[0.7rem] font-medium text-[#ff9468]">
        <span className={`h-1.5 w-1.5 rounded-full bg-[#ff5a1f] ${live ? "animate-pulse" : ""}`} />
        {live ? "Now" : "Selected"}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 text-[0.7rem] font-medium text-[var(--h-muted)]">
      <span className="h-1.5 w-1.5 rounded-full bg-white/30" /> Waiting
    </span>
  );
};

// On wide screens the card stays pinned and scrolling moves through each role and its steps.
// Elsewhere, tap a tab or a step. Tabs and steps also work by click on wide screens: they scroll to that point.
const RoleSwitcher = () => {
  const { ref, index, goTo, sticky, progress } = useSequence(TOTAL);
  const cardRef = useRef(null);
  const role = Math.floor(index / PER_ROLE);
  const step = index % PER_ROLE;
  const current = ROLES[role];

  const onTabKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (role + (e.key === "ArrowRight" ? 1 : ROLES.length - 1)) % ROLES.length;
    goTo(next * PER_ROLE);
    document.getElementById(`role-tab-${ROLES[next].id}`)?.focus();
  };

  const onMove = (e) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    cardRef.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={ref} style={sticky ? { height: `${100 + 32 * TOTAL}vh` } : undefined}>
      <div className={sticky ? "sticky top-0 flex h-screen flex-col justify-center pt-24" : ""}>
        <div className="mb-10 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
          <p className="label mb-4 md:mb-3">Three hats</p>
          <h2 className="f-thin text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1]">One person, three roles.</h2>
        </div>

        <div
          ref={cardRef}
          onMouseMove={onMove}
          style={{ "--mx": "50%", "--my": "0px" }}
          className="relative overflow-hidden rounded-[32px] bg-[var(--h-surface)] p-3 shadow-[0_0_0_1px_var(--h-line)] md:p-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(420px circle at var(--mx) var(--my), rgba(255,90,31,0.1), transparent 65%)" }}
          />

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Roles" onKeyDown={onTabKey} className="flex flex-wrap gap-1 rounded-full bg-white/6 p-1">
              {ROLES.map((r, i) => (
                <button
                  key={r.id}
                  id={`role-tab-${r.id}`}
                  role="tab"
                  type="button"
                  tabIndex={role === i ? 0 : -1}
                  aria-selected={role === i}
                  onClick={() => goTo(i * PER_ROLE)}
                  className="relative rounded-full px-4 py-2 text-sm"
                >
                  {role === i && (
                    <motion.span
                      layoutId="role-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-[#383b3b] shadow-[0_2px_10px_-3px_rgba(0,0,0,0.5)]"
                    />
                  )}
                  <span className={`relative ${role === i ? "font-medium" : "text-[var(--h-muted)]"}`}>{r.label}</span>
                </button>
              ))}
            </div>
            <p className="f-mono text-xs text-[var(--h-muted)]">
              {sticky ? "Scroll to continue" : "Tap a step"} &middot; {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
            </p>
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
                    <li key={c} className="rounded-full bg-white/6 px-3 py-1 text-xs shadow-[0_0_0_1px_var(--h-line)]">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <ol className="space-y-3">
                {current.steps.map((s, i) => {
                  const state = step > i ? "done" : step === i ? "active" : "waiting";
                  const open = state === "active";
                  const cta = "mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#ff9468] hover:underline";
                  return (
                    <li
                      key={s.title}
                      className={`overflow-hidden rounded-2xl bg-[var(--h-surface-2)] transition-all duration-300 ${
                        open ? "shadow-[0_0_0_1.5px_rgba(255,90,31,0.6),0_16px_34px_-22px_rgba(255,90,31,0.6)]" : "opacity-70 shadow-[0_0_0_1px_var(--h-line)] hover:opacity-100"
                      }`}
                    >
                      <button type="button" aria-expanded={open} onClick={() => goTo(role * PER_ROLE + i)} className="block w-full p-4 text-left">
                        <span className="flex items-center justify-between gap-3">
                          <span className="f-mono text-[0.7rem] text-[var(--h-muted)]">
                            {String(i + 1).padStart(2, "0")} / {String(PER_ROLE).padStart(2, "0")}
                          </span>
                          <Status state={state} live={sticky} />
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
                                <Link to={s.to} className={cta}>
                                  {s.cta} <FaArrowRight className="text-[10px]" />
                                </Link>
                              ) : (
                                <a href={s.href} className={cta}>
                                  {s.cta} <FaArrowRight className="text-[10px]" />
                                </a>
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

          {sticky && <motion.span style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#ff5a1f]" />}
        </div>
      </div>
    </div>
  );
};

export default RoleSwitcher;
