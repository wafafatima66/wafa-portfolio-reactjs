import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MotionConfig, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import projectsData from "../../constants/work_projects.json";
import experienceData from "../../constants/work_experience.json";
import academicData from "../../constants/academic_projects.json";
import ScrollLit from "./ScrollLit";
import FloatingMenu from "./FloatingMenu";
import "./home.css";

const FEATURED_IDS = [6, 7, 8, 16];

const featuredProjects = FEATURED_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean);
const experience = [...experienceData].sort((a, b) => b.sequence_order - a.sequence_order);
const papers = academicData
  .filter((p) => p.published === true && p.link)
  .sort((a, b) => (b.publication?.year ?? 0) - (a.publication?.year ?? 0));

const STEPS = [
  { word: "look", note: "Flag unclear requirements before they turn into tasks." },
  { word: "model", note: "Compare options on evidence, like five salary models scored on MAE and R\u00b2." },
  { word: "build", note: "Write the code myself, across PHP, Laravel, React and Python." },
  { word: "review", note: "Log every release and trace each bug to the pull request that fixed it." },
];

const COUNTS = [
  { value: experience.length, label: "Roles held" },
  { value: projectsData.filter((p) => p.story_sections?.length).length, label: "Case studies" },
  { value: papers.length, label: "IEEE papers" },
  { value: 42, label: "Tables in the HR schema" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fatimaamir99/", Icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/wafafatima66/", Icon: FaGithub },
  { label: "X", href: "https://x.com/FatimaCraftSpac", Icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com/fatima_amir_dev/?hl=en", Icon: FaInstagram },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const CountUp = ({ to }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [n, setN] = useState(still ? to : 0);

  useEffect(() => {
    if (!inView || still) return;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, still, to]);

  return <span ref={ref}>{n}</span>;
};

const Label = ({ children, className = "" }) => <p className={`label ${className}`}>{children}</p>;

const Row = ({ label, children }) => (
  <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
    <Label className="mb-6 md:mb-0 md:pt-3">{label}</Label>
    <div>{children}</div>
  </div>
);

const Home = () => {
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, []);

  const pad = "px-6 md:px-[7vw]";

  return (
    <MotionConfig reducedMotion="user">
      <div className="home-root overflow-x-clip">
        {/* HERO */}
        <section data-theme="light" className={`relative flex min-h-screen flex-col justify-between ${pad} py-8`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[820px] max-w-[110vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(169,139,242,0.16),transparent)]"
          />
          <header className="relative flex items-center justify-between text-sm">
            <span className="font-medium tracking-tight">Fatima Amir</span>
            <Link to="/academic" className="text-[var(--h-muted)] transition-colors hover:text-[var(--h-ink)]">
              Academic portfolio <FaArrowRight className="ml-1 inline text-[10px]" />
            </Link>
          </header>

          <div className="relative text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="f-display mx-auto max-w-[16ch] text-[clamp(3rem,9.5vw,9rem)] leading-[0.92]"
            >
              Code, models and plans that ship.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10"
            >
              <a href="#work" className="pill-glass text-sm font-medium">
                See the work <FaArrowRight className="text-[11px]" />
              </a>
            </motion.div>
          </div>

          <div className="relative flex flex-col gap-4 pb-20 text-[0.78rem] uppercase leading-relaxed tracking-[0.12em] text-[var(--h-muted)] md:flex-row md:items-end md:justify-between md:gap-8 md:pb-0">
            <p className="max-w-[28ch]">Full-stack developer, ML researcher and technical project manager</p>
            <div aria-hidden="true" className="hidden flex-col items-center gap-3 md:flex">
              <span>Scroll</span>
              <span className="scroll-cue block h-10 w-px bg-[var(--h-ink)]" />
            </div>
            <p className="max-w-[28ch] md:text-right">Building the systems, models and plans that get products shipped</p>
          </div>
        </section>

        {/* WHAT I DO */}
        <section id="about" data-theme="light" className={`${pad} py-32 md:py-48`}>
          <Row label="What I do">
            <ScrollLit
              className="f-display text-[clamp(2rem,4.8vw,4.6rem)] leading-[1.04]"
              text="I build the *product*, train the *model* and run the *plan* that gets it shipped. One person across the whole *stack*."
            />
            <motion.div {...fadeUp} className="mt-12">
              <a href="#work" className="pill-glass text-sm font-medium">
                Browse the projects <FaArrowRight className="text-[11px]" />
              </a>
            </motion.div>
          </Row>
        </section>

        {/* HOW I WORK (dark) */}
        <section
          data-theme="dark"
          className={`relative z-10 -mt-14 rounded-t-[40px] bg-[#1f2121] py-32 pb-48 text-white md:rounded-t-[64px] md:py-44 md:pb-60 ${pad}`}
        >
          <Row label="How I work">
            <ScrollLit
              className="f-display text-[clamp(2rem,4.8vw,4.6rem)] leading-[1.04]"
              text="I *look* closely at the problem, *model* the data and the workflow, *build* the solution and *review* what it changed."
            />
          </Row>

          <div className="mt-28 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <motion.div key={s.word} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                <p className="f-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none">{s.word}</p>
                <motion.span
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease: "easeOut" }}
                  style={{ originY: 0, height: 56 + i * 22 }}
                  className="mt-5 block w-px bg-white/30"
                />
                <p className="mt-5 max-w-[26ch] text-sm leading-relaxed text-white/60">{s.note}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {COUNTS.map((c) => (
              <div key={c.label}>
                <p className="f-serif text-[clamp(4rem,8vw,7rem)] leading-none">
                  <CountUp to={c.value} />
                </p>
                <p className="label mt-4 !text-white/50 before:!hidden">{c.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK + EXPERIENCE + RESEARCH (light) */}
        <section
          data-theme="light"
          className={`relative z-20 -mt-14 rounded-t-[40px] bg-[var(--h-bg)] pt-28 md:rounded-t-[64px] md:pt-40 ${pad}`}
        >
          <div id="work" className="scroll-mt-10">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:w-full md:items-end">
                <Label className="mb-4 md:mb-3">Selected work</Label>
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <h2 className="f-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">Projects</h2>
                  <Link to="/projects" className="pill-glass text-sm font-medium">
                    View all projects <FaArrowRight className="text-[11px]" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {featuredProjects.map((p, i) => (
                <motion.div key={p.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.1 }}>
                  <Link
                    to={`/casestudy/${p.id}`}
                    className="group block rounded-[28px] bg-white p-3 shadow-[0_0_0_1px_rgba(169,139,242,0.25)] transition-shadow duration-300 hover:shadow-[0_0_0_1.5px_rgba(169,139,242,0.8),0_24px_50px_-28px_rgba(169,139,242,0.9)]"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-[var(--h-lilac-soft)]">
                      <img
                        src={`/projects/${p.image}`}
                        alt={`${p.company} screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="px-3 pb-3 pt-5">
                      <p className="text-[0.78rem] text-[var(--h-muted)]">{(p.technologies || []).slice(0, 3).join(" \u00b7 ")}</p>
                      <div className="mt-1 flex items-start justify-between gap-4">
                        <h3 className="f-display text-[1.7rem] leading-tight">{p.company}</h3>
                        <FaArrowRight className="mt-3 shrink-0 -translate-x-2 text-sm opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--h-muted)]">{p.description}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div id="experience" className="mt-40 scroll-mt-10">
            <Row label="Experience">
              <ul>
                {experience.map((e) => (
                  <motion.li key={e.id} {...fadeUp} className="border-t border-black/10 last:border-b">
                    <Link
                      to={`/work/${e.id}`}
                      className="group grid items-baseline gap-x-8 gap-y-1 py-7 transition-[padding] duration-300 hover:pl-3 md:grid-cols-[minmax(150px,26%)_1fr_auto]"
                    >
                      <span className="text-sm text-[var(--h-muted)]">{e.date}</span>
                      <span>
                        <span className="f-display block text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">{e.title}</span>
                        <span className="mt-1 block text-sm text-[var(--h-muted)]">{e.location}</span>
                      </span>
                      <FaArrowRight className="hidden text-sm text-[var(--h-lilac)] opacity-0 transition-opacity group-hover:opacity-100 md:block" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </Row>
          </div>

          <div id="research" className="mt-40 scroll-mt-10 pb-48 md:pb-56">
            <div className="mb-14 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
              <Label className="mb-4 md:mb-3">Behind the research</Label>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="f-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">Publications</h2>
                <Link to="/academic" className="pill-glass text-sm font-medium">
                  All research <FaArrowRight className="text-[11px]" />
                </Link>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {papers.map((p, i) => (
                <motion.a
                  key={p.id}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[260px] flex-col justify-between rounded-[28px] bg-white p-8 shadow-[0_0_0_1px_rgba(169,139,242,0.25)] transition-shadow duration-300 hover:shadow-[0_0_0_1.5px_rgba(169,139,242,0.8),0_24px_50px_-28px_rgba(169,139,242,0.9)]"
                >
                  <p className="text-[0.78rem] text-[var(--h-muted)]">
                    {p.publication?.publisher} &middot; {p.publication?.type} &middot; {p.publication?.year}
                  </p>
                  <h3 className="f-display my-6 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight">{p.title}</h3>
                  <p className="flex items-center gap-2 text-sm">
                    Read on IEEE Xplore <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT (dark) */}
        <section
          id="contact"
          data-theme="dark"
          className={`relative z-30 -mt-14 rounded-t-[40px] bg-[#1f2121] pb-36 pt-32 text-white md:rounded-t-[64px] md:pt-44 ${pad}`}
        >
          <Row label="Contact">
            <ScrollLit
              className="f-display text-[clamp(2.2rem,5.6vw,5.4rem)] leading-[1.02]"
              text="Have something to *build*? Let's make it *work*."
            />
            <motion.div {...fadeUp} className="mt-12">
              <Link to="/contact" className="pill-glass pill-dark text-sm font-medium">
                Get in touch <FaArrowRight className="text-[11px]" />
              </Link>
            </motion.div>
          </Row>

          <div className="mt-32 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-white/50">
            <p>&copy; {new Date().getFullYear()} Fatima Amir</p>
            <ul className="flex flex-wrap gap-5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Icon /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FloatingMenu />
      </div>
    </MotionConfig>
  );
};

export default Home;
