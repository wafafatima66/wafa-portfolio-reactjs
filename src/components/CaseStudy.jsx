import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { FaArrowLeft, FaArrowRight, FaGithub, FaRocket } from "react-icons/fa6";
import projectsData from "../constants/work_projects.json";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const pad2 = (n) => String(n).padStart(2, "0");

const Section = ({ index, heading, text, image, code, alt }) => (
  <motion.section {...reveal} className="gap-6 py-12 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:py-16">
    <p className="f-mono mb-4 text-xs text-[var(--h-muted)] md:mb-0 md:pt-3">{pad2(index + 1)}</p>
    <div>
      {heading && <h2 className="f-thin text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.05]">{heading}</h2>}
      {text && <p className="mt-5 max-w-[62ch] text-[1.05rem] leading-relaxed text-[var(--h-muted)]">{text}</p>}
      {image && (
        <div className="mt-8 overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(31,33,33,0.1),0_24px_60px_-34px_rgba(31,33,33,0.4)]">
          <img src={`/project-images/${image}`} alt={alt} loading="lazy" className="h-auto w-full" />
        </div>
      )}
      {code && (
        <div className="mt-8 overflow-hidden rounded-[24px] bg-[#1f2121] shadow-[0_24px_60px_-34px_rgba(31,33,33,0.6)]">
          <div className="flex gap-2 border-b border-white/10 px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <pre className="f-mono overflow-x-auto p-6 text-[0.8rem] leading-relaxed text-white/80">{code}</pre>
        </div>
      )}
    </div>
  </motion.section>
);

const CaseStudy = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="py-24 text-center">
        <h1 className="f-thin text-4xl">Project not found</h1>
        <Link to="/projects" className="pill-glass mt-8 text-sm font-medium">
          <FaArrowLeft className="text-[11px]" /> Back to projects
        </Link>
      </div>
    );
  }

  const sections = project.story_sections || [];
  const href = project.live_url || project.link;

  return (
    <article>
      <Link to="/projects" className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--h-muted)] transition-colors hover:text-[var(--h-ink)]">
        <FaArrowLeft className="text-xs" /> All projects
      </Link>

      <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
        <p className="label mb-4 md:mb-3">Case study</p>
        <h1 className="f-thin text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98]">{project.company}</h1>
      </div>

      <div className="mt-12 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
        <div />
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="text-[1.1rem] leading-relaxed text-[var(--h-ink)]/85 [&_p]:mb-4">
            <ReactMarkdown>{project.long_description || project.description}</ReactMarkdown>
          </div>
          <aside className="h-fit rounded-[28px] bg-[#f4f3f0] p-6 shadow-[0_0_0_1px_rgba(31,33,33,0.08)]">
            <p className="f-mono text-xs uppercase tracking-widest text-[var(--h-muted)]">Role</p>
            <p className="mt-1 font-medium">{project.role}</p>
            {project.basic_info && (
              <div className="mt-5 text-sm leading-loose text-[var(--h-muted)] [&_p]:m-0">
                <ReactMarkdown>{project.basic_info}</ReactMarkdown>
              </div>
            )}
            <p className="f-mono mt-5 text-xs uppercase tracking-widest text-[var(--h-muted)]">Stack</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {(project.technologies || []).map((t) => (
                <li key={t} className="rounded-full bg-white px-2.5 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.1)]">
                  {t}
                </li>
              ))}
            </ul>
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn-coral mt-6 w-full justify-center text-sm font-medium">
                {project.live_url ? <FaRocket /> : <FaGithub />}
                {project.live_url ? "View live demo" : "View source code"}
              </a>
            )}
          </aside>
        </div>
      </div>

      {project.image && sections.length === 0 && (
        <motion.div {...reveal} className="mt-16 overflow-hidden rounded-[28px] shadow-[0_0_0_1px_rgba(31,33,33,0.1)]">
          <img src={`/project-images/${project.image}`} alt={project.company} className="h-auto w-full" />
        </motion.div>
      )}

      <div className="mt-20 divide-y divide-black/10 border-t border-black/10">
        {sections.map((s, i) => (
          <Section key={i} index={i} heading={s.heading} text={s.text} image={s.image} code={s.code} alt={s.heading || project.company} />
        ))}
      </div>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-[#f4f3f0] p-8 shadow-[0_0_0_1px_rgba(31,33,33,0.08)]">
        <p className="f-thin text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">See more of my work</p>
        <Link to="/projects" className="pill-glass text-sm font-medium">
          All projects <FaArrowRight className="text-[11px]" />
        </Link>
      </div>
    </article>
  );
};

export default CaseStudy;
