import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/**
 * A yellow band of blackletter that drifts on its own, runs faster while the page scrolls
 * and turns around when the scroll does.
 */
export default function Marquee({ words, speed = 2.2 }: { words: string[]; speed?: number }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(vel, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * speed * (delta / 1000);
    const b = boost.get();
    if (b < 0) dir.current = 1;
    else if (b > 0) dir.current = -1;
    move += dir.current * Math.abs(move) * Math.abs(b);
    base.set(base.get() + move);
  });

  const run = words.map((w) => `${w} † `).join("");
  return (
    <div className="overflow-hidden bg-blood py-3 text-bone" aria-hidden="true">
      <motion.div className="gothic flex whitespace-nowrap text-[clamp(56px,9vw,148px)] leading-[1]" style={{ x }}>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="block pr-[0.3em]">{run}</span>
        ))}
      </motion.div>
    </div>
  );
}
