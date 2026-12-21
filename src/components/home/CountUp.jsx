import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const CountUp = ({ to }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [n, setN] = useState(still ? to : 0);

  useEffect(() => {
    if (!inView || still) return undefined;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, still, to]);

  return <span ref={ref}>{n}</span>;
};

export default CountUp;
