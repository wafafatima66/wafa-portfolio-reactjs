import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaArrowUpRightFromSquare, FaPlay } from "react-icons/fa6";
import workExperienceData from "../constants/work_experience.json";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const pad2 = (n) => String(n).padStart(2, "0");

const WorkExperienceDetail = () => {
  const { id } = useParams();
  const experience = workExperienceData.find((e) => e.id === Number(id));
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(false);
  }, [id]);

  if (!experience) {
    return (
      <div className="py-24 text-center">
        <h1 className="f-thin text-4xl">Role not found</h1>
        <Link to="/#experience" className="pill-glass mt-8 text-sm font-medium">
          <FaArrowLeft className="text-[11px]" /> Back to experience
        </Link>
      </div>
    );
  }

  const sections = Array.isArray(experience.story_sections) ? experience.story_sections : [];
  const hasLink = experience.link && experience.link !== "#";

  return (
    <article>
      <Link to="/#experience" className="mb-10 inline-flex items-center gap-2 text-sm text-[var(--h-muted)] transition-colors hover:text-[var(--h-ink)]">
        <FaArrowLeft className="text-xs" /> Experience
      </Link>

      <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
        <p className="label mb-4 md:mb-3">{experience.date}</p>
        <h1 className="f-thin text-[clamp(2.4rem,5.6vw,4.8rem)] leading-[1]">{experience.title}</h1>
      </div>

      <div className="mt-10 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
        <div />
        <div>
          <p className="f-mono text-sm text-[var(--h-muted)]">{experience.location}</p>
          <p className="mt-5 max-w-[60ch] text-[1.15rem] leading-relaxed text-[var(--h-ink)]/85">{experience.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {hasLink && (
              <a href={experience.link} target="_blank" rel="noopener noreferrer" className="btn-coral text-sm font-medium">
                Visit company <FaArrowUpRightFromSquare className="text-[11px]" />
              </a>
            )}
            {experience.related_case_study && (
              <Link to={`/casestudy/${experience.related_case_study}`} className="pill-glass text-sm font-medium">
                View the platform <FaArrowRight className="text-[11px]" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {experience.video && (
        <motion.div {...reveal} className="mt-16">
          <div
            className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#1f2121] shadow-[0_0_0_1px_rgba(31,33,33,0.1),0_30px_70px_-40px_rgba(31,33,33,0.5)]"
            onClick={() => !playing && setPlaying(true)}
          >
            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${experience.video}?autoplay=1`}
                title={`${experience.title} video walkthrough`}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={`https://img.youtube.com/vi/${experience.video}/maxresdefault.jpg`}
                  alt={`${experience.title} video walkthrough`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors duration-300 group-hover:bg-black/20">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-[#ff5a1f] text-white shadow-[0_0_40px_rgba(255,90,31,0.6)] transition-transform duration-300 group-hover:scale-110">
                    <FaPlay className="ml-1 text-xl" />
                  </span>
                </div>
                <span className="f-mono absolute bottom-5 left-6 text-xs uppercase tracking-widest text-white">Watch the walkthrough</span>
              </>
            )}
          </div>
        </motion.div>
      )}

      <div className="mt-20 divide-y divide-black/10 border-t border-black/10">
        {sections.map((s, i) => (
          <motion.section key={i} {...reveal} className="gap-6 py-12 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:py-16">
            <p className="f-mono mb-4 text-xs text-[var(--h-muted)] md:mb-0 md:pt-3">{pad2(i + 1)}</p>
            <div>
              {s.heading && <h2 className="f-thin text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.05]">{s.heading}</h2>}
              {s.text && <p className="mt-5 max-w-[62ch] text-[1.05rem] leading-relaxed text-[var(--h-muted)]">{s.text}</p>}
              {s.tags?.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white px-3.5 py-1.5 text-sm shadow-[0_0_0_1px_rgba(31,33,33,0.12)]">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
              {s.image && (
                <div className="mt-8 overflow-hidden rounded-[24px] bg-white shadow-[0_0_0_1px_rgba(31,33,33,0.1),0_24px_60px_-34px_rgba(31,33,33,0.4)]">
                  <img src={`/project-images/${s.image}`} alt={s.heading || experience.title} loading="lazy" className="h-auto w-full" />
                </div>
              )}
            </div>
          </motion.section>
        ))}
      </div>
    </article>
  );
};

export default WorkExperienceDetail;
