import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

export const SCROLL_QUERY = "(min-width: 1024px) and (min-height: 700px)";

export const useMedia = (query) => {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
};

// Turns the scroll position inside a tall section into a step index. Attach `ref` to the tall wrapper.
// `sticky` is false on small screens and for reduced motion, where the steps are chosen by tapping instead.
export const useSequence = (count) => {
  const reduce = useReducedMotion();
  const wide = useMedia(SCROLL_QUERY);
  const sticky = wide && !reduce;
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!sticky) return;
    setIndex(Math.min(count - 1, Math.max(0, Math.floor(v * count))));
  });

  useEffect(() => {
    if (!sticky) setIndex((i) => Math.min(i, count - 1));
  }, [sticky, count]);

  const goTo = useCallback(
    (i) => {
      if (!sticky) {
        setIndex(i);
        return;
      }
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + scrollable * ((i + 0.5) / count), behavior: "smooth" });
    },
    [sticky, count]
  );

  return { ref, index, goTo, sticky, progress: scrollYProgress };
};
