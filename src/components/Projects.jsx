import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import projectsData from "../constants/work_projects.json";

const TABS = ["All", "React", "JavaScript", "Node.js", "Python", "PHP", "Laravel", "Tailwind", "WordPress"];

const pad2 = (n) => String(n).padStart(2, "0");

// Projects with a full case study come first.
const ordered = [...projectsData].sort((a, b) => {
  const rank = (p) => (p.story_sections?.length ? 0 : 1);
  return rank(a) - rank(b) || a.id - b.id;
});

const Projects = () => {
  const [tab, setTab] = useState("All");
  const shown = tab === "All" ? ordered : ordered.filter((p) => p.technologies?.some((t) => t.toLowerCase().includes(tab.toLowerCase())));

  return (
    <div>
      <div className="mb-12 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
        <p className="label mb-4 md:mb-3">All work</p>
        <h1 className="f-thin text-[clamp(3rem,7vw,6rem)] leading-none">Projects</h1>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by technology">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              tab === t ? "bg-[#1f2121] text-white" : "bg-white text-[var(--h-muted)] shadow-[0_0_0_1px_rgba(31,33,33,0.12)] hover:text-[var(--h-ink)]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-px overflow-hidden rounded-[28px] bg-black/10 shadow-[0_0_0_1px_rgba(31,33,33,0.1)] sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white"
            >
              <Link
                to={`/casestudy/${p.id}`}
                className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden p-8 transition-colors duration-300 hover:bg-[#faf9f7]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="f-mono text-xs text-[var(--h-muted)]">{pad2(i + 1)}</span>
                    <span className="rounded-full px-3 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.18)]">
                      {p.story_sections?.length ? "Case study" : p.role}
                    </span>
                  </div>
                  <h2 className="f-thin mt-7 text-[clamp(1.6rem,2.2vw,2.1rem)] leading-[1.08]">{p.company}</h2>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[var(--h-muted)]">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {(p.technologies || []).slice(0, 4).map((t) => (
                      <li key={t} className="rounded-full bg-[#f4f3f0] px-2.5 py-1 text-[0.7rem]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-8 flex items-center gap-2 text-sm font-medium">
                  Open project <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </p>
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#ff5a1f] transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {shown.length === 0 && <p className="py-20 text-center text-[var(--h-muted)]">No projects in this category yet.</p>}
    </div>
  );
};

export default Projects;
