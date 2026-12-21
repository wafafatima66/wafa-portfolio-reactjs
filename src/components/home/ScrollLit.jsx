import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const parse = (text) =>
  text.split(" ").map((word) => {
    const m = word.match(/^\*(.+?)\*(.*)$/);
    return m ? { text: m[1], tail: m[2], italic: true } : { text: word, tail: "", italic: false };
  });

const Word = ({ token, progress, from, to, still }) => {
  const opacity = useTransform(progress, [from, to], [0.16, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="inline-block">
      {token.italic ? <span className="f-serif text-[1.08em]">{token.text}</span> : token.text}
      {token.tail}
      &nbsp;
    </motion.span>
  );
};

// Words brighten one by one as the sentence scrolls through the viewport. Wrap a word in *asterisks* for the italic serif.
const ScrollLit = ({ text, className = "" }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const tokens = parse(text);

  return (
    <p ref={ref} className={className}>
      {tokens.map((token, i) => (
        <Word
          key={i}
          token={token}
          progress={scrollYProgress}
          from={i / tokens.length}
          to={(i + 1) / tokens.length}
          still={still}
        />
      ))}
    </p>
  );
};

export default ScrollLit;
