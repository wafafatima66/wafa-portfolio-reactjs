import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ROLES = [
  {
    id: "dev",
    label: "Developer",
    line: "From the database schema to the interface.",
    chips: ["PHP", "Laravel", "WordPress", "React", "Next.js", "MySQL"],
    steps: [
      { title: "Model the data", note: "A 42-table MySQL schema behind the HR system." },
      { title: "Build the product", note: "PHP, Laravel, WordPress, React and Next.js across five roles." },
      { title: "Ship it", note: "Every release logged with its branch, PR link and outcome." },
    ],
  },
  {
    id: "ml",
    label: "ML researcher",
    line: "From raw survey data to a published paper.",
    chips: ["Python", "scikit-learn", "XGBoost", "Optuna", "Streamlit"],
    steps: [
      { title: "Compare the options", note: "Five regression models scored on MAE, MSE and R\u00b2." },
      { title: "Tune and select", note: "XGBoost with Optuna tuning and threshold-based feature selection." },
      { title: "Publish", note: "Two IEEE conference papers, in 2025 and 2026." },
    ],
  },
  {
    id: "pm",
    label: "Project manager",
    line: "From a vague request to a tracked release.",
    chips: ["ClickUp", "GitHub", "Figma", "Search Console", "Brevo"],
    steps: [
      { title: "Capture the request", note: "Underspecified requirements are flagged before they are assigned." },
      { title: "Plan the sprint", note: "Monthly ClickUp sprint folders, split by workstream." },
      { title: "Track it to done", note: "Bugs ranked P1 or P2 and linked to the PR that fixed them." },
    ],
  },
];

const Status = ({ state }) => {
  if (state === "done")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f6ee] px-2.5 py-1 text-[0.7rem] font-medium text-[#1f7a4a]">
        <span aria-hidden="true">&#10003;</span> Done
      </span>
    );
  if (state === "executing")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e8] px-2.5 py-1 text-[0.7rem] font-medium text-[#d9480f]">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a1f]" /> Executing
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-1 text-[0.7rem] font-medium text-[var(--h-muted)]">
      <span className="h-1.5 w-1.5 rounded-full bg-black/25" /> Waiting
    </span>
  );
};

// Tabs swap the role; the three steps run through Waiting, Executing and Done on a loop.
const RoleSwitcher = () => {
  const [role, setRole] = useState(0);
  const [tick, setTick] = useState(0);
  const still = useReducedMotion();
  const current = ROLES[role];

  useEffect(() => {
    if (still) {
      setTick(3);
      return undefined;
    }
    setTick(0);
    const id = setInterval(() => setTick((t) => (t + 1) % 4), 1800);
    return () => clearInterval(id);
  }, [role, still]);

  return (
    <div className="rounded-[32px] bg-[linear-gradient(135deg,#f3eefe_0%,#fff3ec_100%)] p-3 shadow-[0_0_0_1px_rgba(169,139,242,0.22)] md:p-5">
      <div role="tablist" aria-label="Roles" className="flex flex-wrap gap-1 rounded-full bg-white/60 p-1 sm:inline-flex">
        {ROLES.map((r, i) => (
          <button
            key={r.id}
            role="tab"
            type="button"
            aria-selected={role === i}
            onClick={() => setRole(i)}
            className={`rounded-full px-4 py-2 text-sm transition-all ${
              role === i ? "bg-white font-medium shadow-[0_2px_10px_-3px_rgba(31,33,33,0.25)]" : "text-[var(--h-muted)] hover:text-[var(--h-ink)]"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(220px,0.85fr)_1.4fr] md:gap-10 md:p-3">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="f-mono text-xs text-[var(--h-muted)]">
              {String(role + 1).padStart(2, "0")} / {String(ROLES.length).padStart(2, "0")}
            </p>
            <p key={current.id} className="f-thin mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08]">
              {current.line}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {current.chips.map((c) => (
              <li key={c} className="rounded-full bg-white/80 px-3 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.07)]">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <ol className="space-y-3">
          {current.steps.map((s, i) => {
            const state = tick > i ? "done" : tick === i ? "executing" : "waiting";
            return (
              <li
                key={`${current.id}-${s.title}`}
                className={`overflow-hidden rounded-2xl bg-white p-4 shadow-[0_0_0_1px_rgba(31,33,33,0.06)] transition-opacity duration-500 ${
                  state === "waiting" ? "opacity-60" : "opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="f-mono text-[0.7rem] text-[var(--h-muted)]">
                    {String(i + 1).padStart(2, "0")} / {String(current.steps.length).padStart(2, "0")}
                  </p>
                  <Status state={state} />
                </div>
                <p className="mt-2 text-[1.05rem] font-medium">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--h-muted)]">{s.note}</p>
                {state === "executing" && (
                  <motion.span
                    key={tick}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.7, ease: "linear" }}
                    className="mt-4 block h-0.5 rounded-full bg-[#ff5a1f]"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default RoleSwitcher;
