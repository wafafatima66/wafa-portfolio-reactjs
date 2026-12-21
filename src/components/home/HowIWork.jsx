import { AnimatePresence, motion } from "framer-motion";
import CountUp from "./CountUp";
import { useSequence } from "./useSequence";

const STEPS = [
  {
    word: "look",
    note: "Flag unclear requirements before they turn into tasks.",
    example: "At Loud Spectrum, an underspecified request is raised for discussion before it is ever assigned.",
  },
  {
    word: "model",
    note: "Compare options on evidence, like five salary models scored on MAE and R\u00b2.",
    example: "Linear Regression, Decision Tree, Random Forest, Gradient Boosting and XGBoost, scored before one was chosen.",
  },
  {
    word: "build",
    note: "Write the code myself, across PHP, Laravel, React and Python.",
    example: "A seven-module HR system written in raw PHP and MySQL, from the schema to the screens.",
  },
  {
    word: "review",
    note: "Log every release and trace each bug to the pull request that fixed it.",
    example: "One release log entry per deployment: branch, changes, PR link, deploy type and outcome.",
  },
];

const pad2 = (n) => String(n).padStart(2, "0");

// On wide screens the four panels stay pinned and open one after another as you scroll. Elsewhere, tap a panel.
const HowIWork = ({ counts }) => {
  const { ref, index, goTo, sticky, progress } = useSequence(STEPS.length);

  return (
    <div className="mt-16">
      <div ref={ref} style={sticky ? { height: `${100 + 55 * STEPS.length}vh` } : undefined}>
        <div className={sticky ? "sticky top-0 flex h-screen flex-col justify-center pt-24" : ""}>
          <div className="mb-4 flex items-center justify-between">
            <p className="f-mono text-xs text-white/50">{sticky ? "Scroll to continue" : "Tap a panel"}</p>
            <p className="f-mono text-xs text-white/50">
              {pad2(index + 1)} / {pad2(STEPS.length)}
            </p>
          </div>
          <div className="relative flex flex-col gap-px overflow-hidden rounded-[28px] bg-white/15 lg:h-[min(480px,64vh)] lg:flex-row">
            {STEPS.map((s, i) => {
              const open = index === i;
              return (
                <button
                  key={s.word}
                  type="button"
                  aria-expanded={open}
                  onClick={() => goTo(i)}
                  style={{ flexGrow: open ? 3 : 1 }}
                  className={`group relative flex min-w-0 flex-col justify-between overflow-hidden p-7 text-left transition-[flex-grow,background-color] duration-500 lg:basis-0 lg:p-8 ${
                    open ? "bg-[#2a2c2c]" : "bg-[#1f2121] hover:bg-[#242626]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="f-mono text-xs text-white/50">
                      {pad2(i + 1)} / {pad2(STEPS.length)}
                    </span>
                    <span className={`h-2 w-2 rounded-full transition-all duration-300 ${open ? "scale-100 bg-[#ff5a1f]" : "scale-75 bg-white/25"}`} />
                  </div>

                  <div className="mt-10 lg:mt-0">
                    <p className="f-serif text-[clamp(2.6rem,4.4vw,4.2rem)] leading-none">{s.word}</p>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-6 max-w-[34ch] text-[1.05rem] leading-relaxed text-white/80">{s.note}</p>
                          <div className="mt-6 border-t border-white/15 pt-5">
                            <p className="f-mono text-[0.7rem] uppercase tracking-widest text-[#ff8a5c]">Example</p>
                            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/55">{s.example}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#ff5a1f] transition-transform duration-500 ${
                      open ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          {sticky && (
            <div className="mt-4 h-px overflow-hidden rounded-full bg-white/10">
              <motion.span style={{ scaleX: progress }} className="block h-full origin-left bg-[#ff5a1f]" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-[28px] bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
        {counts.map((c) => (
          <div key={c.label} className="bg-[#1f2121] p-7 transition-colors duration-300 hover:bg-[#242626] lg:p-8">
            <p className="f-serif text-[clamp(3.4rem,6vw,5.4rem)] leading-none">
              <CountUp to={c.value} />
            </p>
            <p className="f-mono mt-4 text-[0.72rem] uppercase tracking-widest text-white/50">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowIWork;
