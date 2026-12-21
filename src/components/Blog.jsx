import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { apiGet, unwrap } from "../utils/api";

export const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

const Blog = () => {
  const [posts, setPosts] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    apiGet("/posts", { signal: controller.signal })
      .then((json) => setPosts(unwrap(json) || []))
      .catch((e) => {
        if (e.name !== "AbortError") setError(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <div>
      <div className="mb-12 gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr] md:items-end">
        <p className="label mb-4 md:mb-3">Learning in public</p>
        <h1 className="f-thin text-[clamp(3rem,7vw,6rem)] leading-none">
          What I&apos;m <span className="f-serif">learning.</span>
        </h1>
      </div>

      <div className="gap-6 md:grid md:grid-cols-[minmax(140px,20%)_1fr]">
        <div />
        <p className="mb-14 max-w-[56ch] text-[1.1rem] leading-relaxed text-[var(--h-muted)]">
          Notes from the things I study and build, written down so I remember them and so others can use them.
        </p>
      </div>

      {posts === null && !error && <p className="py-16 text-[var(--h-muted)]">Loading posts...</p>}

      {error && (
        <p className="rounded-[24px] bg-[#f4f3f0] p-8 text-[var(--h-muted)]">
          The posts could not be loaded right now. Please try again in a moment.
        </p>
      )}

      {posts && posts.length === 0 && (
        <p className="rounded-[24px] bg-[#f4f3f0] p-8 text-[var(--h-muted)]">No posts yet. The first one is coming soon.</p>
      )}

      {posts && posts.length > 0 && (
        <ul className="divide-y divide-black/10 border-y border-black/10">
          {posts.map((p, i) => (
            <motion.li
              key={p.slug || p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.05 }}
            >
              <Link
                to={`/blog/${p.slug || p.id}`}
                className="group gap-6 py-9 transition-colors hover:bg-[#faf9f7] md:grid md:grid-cols-[minmax(140px,20%)_1fr_auto] md:items-baseline"
              >
                <p className="f-mono mb-3 text-xs text-[var(--h-muted)] md:mb-0">{formatDate(p.published_at || p.created_at)}</p>
                <div>
                  <h2 className="f-thin text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.05]">{p.title}</h2>
                  {p.excerpt && <p className="mt-3 max-w-[60ch] text-[1rem] leading-relaxed text-[var(--h-muted)]">{p.excerpt}</p>}
                  {Array.isArray(p.tags) && p.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => {
                        const label = typeof t === "string" ? t : t?.name;
                        return (
                          <li key={label} className="rounded-full bg-[#f4f3f0] px-2.5 py-1 text-[0.7rem]">
                            {label}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                <FaArrowRight className="mt-4 text-sm transition-transform duration-300 group-hover:translate-x-1 md:mt-0" />
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Blog;
