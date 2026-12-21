import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { FaArrowRight, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import projectsData from "../../constants/work_projects.json";
import experienceData from "../../constants/work_experience.json";
import academicData from "../../constants/academic_projects.json";
import ScrollLit from "./ScrollLit";
import TopNav from "./TopNav";
import RoleSwitcher from "./RoleSwitcher";
import HowIWork from "./HowIWork";
import "./home.css";

// Short, verified facts per project, taken from each case study.
const FEATURED = [
  {
    id: 6,
    kind: "Machine learning",
    facts: [
      "Five regression models compared on MAE, MSE and R\u00b2",
      "Streamlit app with yearly and before/after trend reports",
      "Built on four years of Stack Overflow survey data",
    ],
  },
  {
    id: 7,
    kind: "Laravel",
    facts: [
      "Nested folders through a self-referencing Folder model",
      "Rich-text editor with tables, links and media",
      "Comments and a notification bell",
    ],
  },
  {
    id: 8,
    kind: "PHP & MySQL",
    facts: [
      "Seven modules, 42 tables and four user roles",
      "Leave credits, performance reviews, hiring and training",
      "Around twenty Excel report exports",
    ],
  },
  {
    id: 16,
    kind: "Next.js",
    facts: [
      "Next.js 15 with React 19 and TypeScript",
      "Framer Motion animation and smooth hash scrolling",
      "Contact form sent through the Resend API",
    ],
  },
]
  .map((f) => ({ ...f, project: projectsData.find((p) => p.id === f.id) }))
  .filter((f) => f.project);

const experience = [...experienceData].sort((a, b) => b.sequence_order - a.sequence_order);
const papers = academicData
  .filter((p) => p.published === true && p.link)
  .sort((a, b) => (b.publication?.year ?? 0) - (a.publication?.year ?? 0));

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

const pad2 = (n) => String(n).padStart(2, "0");

const Label = ({ children, className = "" }) => <p className={`label ${className}`}>{children}</p>;

const Row = ({ label, children }) => (
  <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
    <Label className="mb-6 md:mb-0 md:pt-3">{label}</Label>
    <div>{children}</div>
  </div>
);

const Check = () => (
  <span
    aria-hidden="true"
    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#fff0e8] text-[0.65rem] text-[#d9480f]"
  >
    &#10003;
  </span>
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
      <div id="top" className="home-root overflow-x-clip">
        <TopNav />

        {/* HERO */}
        <section className={`relative flex min-h-screen flex-col justify-between ${pad} pb-8 pt-28`}>
          <div className="relative text-center">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="f-display mx-auto max-w-[16ch] text-[clamp(3rem,9.5vw,9rem)] font-normal leading-[0.92]"
            >
              Code, models and plans that <span className="f-serif">ship.</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <a href="#work" className="btn-coral text-sm font-medium">
                See the work <FaArrowRight className="text-[11px]" />
              </a>
              <a href="#roles" className="pill-glass text-sm font-medium">
                How I work
              </a>
            </motion.div>
          </div>

          <div className="relative flex flex-col gap-4 pb-4 text-[0.78rem] uppercase leading-relaxed tracking-[0.12em] text-[var(--h-muted)] md:flex-row md:items-end md:justify-between md:gap-8 md:pb-0">
            <p className="max-w-[28ch]">Full-stack developer, ML researcher and technical project manager</p>
            <div aria-hidden="true" className="hidden flex-col items-center gap-3 md:flex">
              <span>Scroll</span>
              <span className="scroll-cue block h-10 w-px bg-[var(--h-ink)]" />
            </div>
            <p className="max-w-[28ch] md:text-right">Building the systems, models and plans that get products shipped</p>
          </div>
        </section>

        {/* WHAT I DO */}
        <section id="about" className={`scroll-mt-20 ${pad} py-32 md:py-48`}>
          <Row label="What I do">
            <ScrollLit
              className="f-display text-[clamp(2rem,4.8vw,4.6rem)] leading-[1.04]"
              text="I build the *product*, train the *model* and run the *plan* that gets it shipped. One person across the whole *stack*."
            />
          </Row>
        </section>

        {/* ROLES */}
        <section id="roles" className={`scroll-mt-20 ${pad} pb-44 md:pb-56`}>
          <div className="mb-12 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
            <Label className="mb-4 md:mb-3">Three hats</Label>
            <h2 className="f-thin text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1]">One person, three roles.</h2>
          </div>
          <motion.div {...fadeUp}>
            <RoleSwitcher />
          </motion.div>
        </section>

        {/* HOW I WORK (dark) */}
        <section
          id="how"
          className={`relative z-10 -mt-14 rounded-t-[40px] bg-[#1f2121] py-32 pb-48 text-white md:rounded-t-[64px] md:py-44 md:pb-60 ${pad}`}
        >
          <Row label="How I work">
            <ScrollLit
              className="f-display text-[clamp(2rem,4.8vw,4.6rem)] leading-[1.04]"
              text="I *look* closely at the problem, *model* the data and the workflow, *build* the solution and *review* what it changed."
            />
          </Row>
          <HowIWork counts={COUNTS} />
        </section>

        {/* WORK + EXPERIENCE + RESEARCH (light) */}
        <section className={`relative z-20 -mt-14 rounded-t-[40px] bg-[var(--h-bg)] pt-28 md:rounded-t-[64px] md:pt-40 ${pad}`}>
          <div id="work" className="scroll-mt-24">
            <div className="mb-14 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
              <Label className="mb-4 md:mb-3">Selected work</Label>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="f-thin text-[clamp(2.6rem,6vw,5.5rem)] leading-none">Projects</h2>
                <Link to="/projects" className="pill-glass text-sm font-medium">
                  View all projects <FaArrowRight className="text-[11px]" />
                </Link>
              </div>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[28px] bg-black/10 shadow-[0_0_0_1px_rgba(31,33,33,0.1)] md:grid-cols-2">
              {FEATURED.map((f, i) => (
                <motion.div key={f.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 2) * 0.1 }} className="bg-white">
                  <Link
                    to={`/casestudy/${f.id}`}
                    className="group relative flex h-full min-h-[400px] flex-col justify-between overflow-hidden p-8 transition-colors duration-300 hover:bg-[#faf9f7] md:p-10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="f-mono text-xs text-[var(--h-muted)]">
                          {pad2(i + 1)} / {pad2(FEATURED.length)}
                        </span>
                        <span className="rounded-full px-3 py-1 text-xs shadow-[0_0_0_1px_rgba(31,33,33,0.18)]">{f.kind}</span>
                      </div>
                      <h3 className="f-thin mt-8 text-[clamp(1.9rem,3vw,2.7rem)] leading-[1.05]">{f.project.company}</h3>
                      <ul className="mt-8 space-y-3">
                        {f.facts.map((fact) => (
                          <li key={fact} className="flex gap-3 text-[0.95rem] leading-snug text-[var(--h-ink)]/80">
                            <Check />
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-10 flex items-center gap-2 text-sm font-medium">
                      Open case study
                      <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                    </p>
                    <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#ff5a1f] transition-transform duration-500 group-hover:scale-x-100" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div id="experience" className="mt-40 scroll-mt-24">
            <Row label="Experience">
              <ul>
                {experience.map((e, i) => (
                  <motion.li key={e.id} {...fadeUp} className="border-t border-black/10 last:border-b">
                    <Link
                      to={`/work/${e.id}`}
                      className="group grid items-center gap-x-8 gap-y-2 py-7 transition-[padding] duration-300 hover:pl-3 md:grid-cols-[48px_minmax(150px,24%)_1fr_auto]"
                    >
                      <span className="f-mono hidden text-xs text-[var(--h-muted)] md:block">{pad2(i + 1)}</span>
                      <span className="text-sm text-[var(--h-muted)]">{e.date}</span>
                      <span>
                        <span className="f-display block text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight">{e.title}</span>
                        <span className="mt-1 block text-sm text-[var(--h-muted)]">{e.location}</span>
                      </span>
                      <span className="flex items-center gap-4">
                        {/present/i.test(e.date) && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0e8] px-2.5 py-1 text-[0.7rem] font-medium text-[#d9480f]">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff5a1f]" /> Current
                          </span>
                        )}
                        <FaArrowRight className="hidden text-sm text-[#ff5a1f] opacity-0 transition-opacity group-hover:opacity-100 md:block" />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </Row>
          </div>

          <div id="research" className="mt-40 scroll-mt-24 pb-48 md:pb-56">
            <div className="mb-14 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
              <Label className="mb-4 md:mb-3">Behind the research</Label>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 className="f-thin text-[clamp(2.6rem,6vw,5.5rem)] leading-none">Publications</h2>
                <Link to="/academic" className="pill-glass text-sm font-medium">
                  All research <FaArrowRight className="text-[11px]" />
                </Link>
              </div>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[28px] bg-black/10 shadow-[0_0_0_1px_rgba(31,33,33,0.1)] md:grid-cols-2">
              {papers.map((p, i) => (
                <motion.a
                  key={p.id}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-white p-8 transition-colors duration-300 hover:bg-[#faf9f7] md:p-10"
                >
                  <p className="f-mono text-xs text-[var(--h-muted)]">
                    {p.publication?.publisher} &middot; {p.publication?.type} &middot; {p.publication?.year}
                  </p>
                  <h3 className="f-display my-6 text-[clamp(1.35rem,2.1vw,1.8rem)] leading-tight">{p.title}</h3>
                  <p className="flex items-center gap-2 text-sm font-medium">
                    Read on IEEE Xplore <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </p>
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#ff5a1f] transition-transform duration-500 group-hover:scale-x-100" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT (dark) */}
        <section
          id="contact"
          className={`relative z-30 -mt-14 rounded-t-[40px] bg-[#1f2121] pb-24 pt-32 text-white md:rounded-t-[64px] md:pt-44 ${pad}`}
        >
          <div className="relative">
            <Row label="Contact">
              <ScrollLit
                className="f-display text-[clamp(2.2rem,5.6vw,5.4rem)] leading-[1.02]"
                text="Have something to *build*? Let's make it *work*."
              />
              <motion.div {...fadeUp} className="mt-12">
                <Link to="/contact" className="btn-coral text-sm font-medium">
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
          </div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default Home;
