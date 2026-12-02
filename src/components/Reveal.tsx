import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_OUT = [0.2, 0.8, 0.2, 1] as const;
export const EASE_CUT = [0.7, 0, 0.2, 1] as const;

/**
 * a line of text that rises out of its own mask when it scrolls into view
 * (the mask watches the viewport: the line itself starts clipped, so it would never count as seen)
 */
export function Rise({ children, delay = 0, className = "", as = "span" }: { children: ReactNode; delay?: number; className?: string; as?: "span" | "div" }) {
  const Tag = as === "div" ? motion.div : motion.span;
  return (
    <motion.span className={`block overflow-hidden ${className}`} initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }}>
      <Tag className="block" variants={{ hide: { y: "105%" }, show: { y: "0%" } }} transition={{ duration: 1, ease: EASE_OUT, delay }}>
        {children}
      </Tag>
    </motion.span>
  );
}

/** fades up a little when it scrolls into view */
export function Up({ children, delay = 0, ...rest }: { delay?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** a picture that opens from the bottom when it scrolls into view */
export function Unveil({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.2, ease: EASE_CUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** a word set letter by letter, each one rising after the last */
export function Letters({ text, delay = 0, step = 0.05, inView = false, className = "" }: { text: string; delay?: number; step?: number; inView?: boolean; className?: string }) {
  const show = { y: "0%", rotate: 0, opacity: 1 };
  return (
    <span className={`inline-block whitespace-nowrap ${className}`} aria-label={text} role="text">
      {[...text].map((c, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: "70%", rotate: 7, opacity: 0 }}
          {...(inView ? { whileInView: show, viewport: { once: true } } : { animate: show })}
          transition={{ duration: 1.1, ease: EASE_OUT, delay: delay + i * step }}
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </span>
  );
}
