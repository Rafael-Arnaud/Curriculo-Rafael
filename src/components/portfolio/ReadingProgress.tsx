import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Fixed top reading progress indicator driven by page scroll position.
 */
export const ReadingProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none print:hidden"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400"
      />
    </div>
  );
};
