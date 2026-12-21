import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { useSequence } from "./useSequence";

const ROLES = [
  {
    id: "dev",
    label: "Developer",
    line: "From the database schema to the interface.",
    desc: "Design the schema, write the back end and the screens, and release with a log of what shipped.",
    outcome: "A 42-table HR system and a Laravel notes app, each built end to end.",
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
    desc: "Compare models on evidence, tune the best one and write up the result.",
    outcome: "Two IEEE conference papers and a salary prediction app.",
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
    desc: "Turn requests into sprint tasks, track every release and bug, and keep the client informed.",
    outcome: "A tracked release flow for the Loud Spectrum store.",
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
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f6ee] px-2.5 py-1 text-[0.7rem] font-medium text-[#1f7a4a]">
        <span aria-hidden="true">&#10003;</span> Done
      </span>
    );
  if (state === "active")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e8] px-2.5 py-1 text-[0.7rem] font-medium text-[#d9480f]">
        <span className={`h-1.5 w-1.5 rounded-full bg-[#ff5a1f] ${live ? "animate-pulse" : ""}`} />
        {live ? "Now" : "Selected"}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-1 text-[0.7rem] font-medium text-[var(--h-muted)]">
      <span className="h-1.5 w-1.5 rounded-full bg-black/25" /> Waiting
    </span>
  );
};

// On wide screens the section stays pinned and scrolling moves through each role and its three steps.
// Elsewhere, tap a tab or a step. Tabs and steps also scroll to their spot on wide screens.
const CARD_STEP = 400;

const RoleSwitcher = () => {
  const { ref, index, goTo, sticky, progress } = useSequence(TOTAL);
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

  const cta = "mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#d9480f] hover:underline";

  return (
    <div ref={ref} style={sticky ? { height: `${100 + 32 * TOTAL}vh` } : undefined}>
      <div className={sticky ? "sticky top-0 flex h-screen flex-col justify-center pt-24" : ""}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-7vw] inset-y-0 opacity-70"
          style={{
            backgroundImage: "radial-gradient(rgba(31,33,33,0.16) 1.4px, transparent 1.6px)",
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(ellipse at 60% 40%, black 10%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 60% 40%, black 10%, transparent 70%)",
          }}
        />

        <div className="relative mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-5">
            <p className="label">Three hats</p>
            <h2 className="f-thin text-[clamp(1.8rem,3vw,2.6rem)] leading-none">One person, three roles.</h2>
          </div>
          <div role="tablist" aria-label="Roles" onKeyDown={onTabKey} className="flex flex-wrap gap-1 rounded-full bg-white/80 p-1 shadow-[0_0_0_1px_rgba(31,33,33,0.08)]">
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
                  <motion.span layoutId="role-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-full bg-[#1f2121]" />
                )}
                <span className={`relative ${role === i ? "font-medium text-white" : "text-[var(--h-muted)]"}`}>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative grid gap-5 lg:grid-cols-[minmax(320px,34%)_1fr]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex min-h-[500px] flex-col rounded-[32px] bg-white/85 p-7 shadow-[0_0_0_1px_rgba(31,33,33,0.07),0_24px_60px_-34px_rgba(31,33,33,0.35)] backdrop-blur"
            >
              <div className="flex items-baseline justify-between">
                <p className="text-[1.7rem] font-semibold tracking-tight">{current.label}</p>
                <p className="f-mono text-xs text-[var(--h-muted)]">
                  {String(role + 1).padStart(2, "0")} / {String(ROLES.length).padStart(2, "0")}
                </p>
              </div>
              <p className="f-thin mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.08]">{current.line}</p>
              <ul className="my-7 flex flex-wrap content-center gap-2 rounded-2xl bg-[#f4f3f0] p-4">
                {current.chips.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.08)]">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="text-[0.95rem] leading-relaxed text-[var(--h-ink)]/80">{current.desc}</p>
              <span className="mt-5 block h-8 w-px bg-black/30" />
              <p className="f-mono mt-3 text-xs uppercase tracking-widest">Outcome</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--h-muted)]">{current.outcome}</p>
            </motion.article>
          </AnimatePresence>

          <div className="min-w-0 lg:overflow-hidden lg:py-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ol
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, x: sticky ? -Math.min(step, 1) * CARD_STEP : 0 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.25 }, x: { type: "spring", stiffness: 140, damping: 24 } }}
                className="flex flex-col gap-4 lg:flex-row lg:gap-5"
              >
                {current.steps.map((s, i) => {
                  const state = step > i ? "done" : step === i ? "active" : "waiting";
                  const open = state === "active";
                  return (
                    <li
                      key={s.title}
                      className={`flex shrink-0 flex-col overflow-hidden rounded-[28px] bg-white/90 transition-shadow duration-300 lg:w-[380px] ${
                        open ? "shadow-[0_0_0_1.5px_rgba(255,90,31,0.6),0_20px_44px_-26px_rgba(255,90,31,0.6)]" : "shadow-[0_0_0_1px_rgba(31,33,33,0.08)]"
                      }`}
                    >
                      <button type="button" onClick={() => goTo(role * PER_ROLE + i)} aria-expanded={open} className="flex min-h-[250px] flex-col justify-between p-6 text-left">
                        <span className="flex items-center justify-between gap-3">
                          <span className="f-mono text-xs text-[var(--h-muted)]">
                            {String(i + 1).padStart(2, "0")} / {String(PER_ROLE).padStart(2, "0")}
                          </span>
                          <Status state={state} live={sticky} />
                        </span>
                        <span className="f-thin block text-[clamp(1.7rem,2.4vw,2.2rem)] leading-[1.05]">{s.title}</span>
                      </button>
                      <div className="border-t border-black/8 p-6">
                        <p className="text-[0.95rem] leading-relaxed">
                          <span className="font-medium">{s.title}. </span>
                          <span className="text-[var(--h-muted)]">{s.note}</span>
                        </p>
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
                    </li>
                  );
                })}
              </motion.ol>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mt-5 flex items-center justify-between gap-4">
          <p className="f-mono text-xs text-[var(--h-muted)]">{sticky ? "Scroll to continue" : "Tap a step"}</p>
          <p className="f-mono text-xs text-[var(--h-muted)]">
            {String(index + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
          </p>
        </div>
        {sticky && (
          <div className="relative mt-2 h-px overflow-hidden rounded-full bg-black/10">
            <motion.span style={{ scaleX: progress }} className="block h-full origin-left bg-[#ff5a1f]" />
          </div>
        )}
      </div>
    </div>
  );
};

export default RoleSwitcher;
