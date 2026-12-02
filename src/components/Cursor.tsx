import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useMedia } from "@/hooks/useMedia";

/**
 * Desktop only: a small dot that follows the mouse and, over anything with data-cursor,
 * opens into a yellow circle saying what a click does there ("Ver", "Arrastra", "Agregar").
 */
export default function Cursor() {
  const fine = useMedia("(pointer: fine)");
  const calm = useMedia("(prefers-reduced-motion: reduce)");
  const on = fine && !calm;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.6 });
  const [label, setLabel] = useState("");
  const [hot, setHot] = useState(false);
  const [inside, setInside] = useState(false);

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setInside(true);
      const t = e.target as Element | null;
      const zone = t?.closest<HTMLElement>("[data-cursor]");
      const control = t?.closest("a, button, input, label, summary");
      setLabel(zone && !(control && zone.contains(control) && control !== zone) ? zone.dataset.cursor ?? "" : "");
      setHot(!!control);
    };
    const leave = () => setInside(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [on, x, y]);

  if (!on) return null;
  const big = !!label;
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] ${big ? "" : "mix-blend-difference"}`}
      style={{ x: sx, y: sy, opacity: inside ? 1 : 0 }}
    >
      <motion.div
        className={`micro -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full ${big ? "bg-blood text-bone" : "bg-bone"}`}
        animate={{ width: big ? 92 : hot ? 34 : 12, height: big ? 92 : hot ? 34 : 12 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
      >
        {big && label}
      </motion.div>
    </motion.div>
  );
}
