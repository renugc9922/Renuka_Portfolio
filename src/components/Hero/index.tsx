import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
import profileImage from "../../assets/renuka-profile.png";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const ease = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const pointerX = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 22,
    mass: 0.6,
  });
  const pointerY = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 22,
    mass: 0.6,
  });
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 0.65], [0, -18]);
  const portraitScale = useTransform(scrollYProgress, [0, 0.65], [1, 0.97]);
  const annotationOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    pointerX.set(x * 8);
    pointerY.set(y * 8);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const motionMode = reducedMotion ? false : "hidden";

  return (
    <motion.section
      ref={heroRef}
      initial={motionMode}
      animate="visible"
      className="relative px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Hero Content */}
        <div>
          <motion.p
            variants={reveal}
            transition={{ duration: 0.55, delay: 0.15, ease }}
            className="mb-5 text-sm tracking-[0.18em] text-muted uppercase"
          >
            01 / HELLO
          </motion.p>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            className="mb-4 font-display text-2xl text-charcoal md:text-3xl"
          >
            Hello, I&apos;m Renuka Chavan<span className="text-blush">♡</span>
          </motion.p>

          <motion.h1
            className="max-w-3xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal sm:text-6xl lg:text-7xl"
          >
            {[
              "Building thoughtful",
              "digital experiences",
              "with code & curiosity.",
            ].map((line, index) => (
              <motion.span
                key={line}
                variants={reveal}
                transition={{
                  duration: 0.65,
                  delay: 1.3 + index * 0.12,
                  ease,
                }}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            variants={reveal}
            transition={{ duration: 0.6, delay: 1.8, ease }}
            className="mt-7 max-w-xl text-base leading-7 text-muted md:text-lg"
          >
            I'm a final-year B.Tech student specializing in AI & Data Science,
            currently growing as a Full Stack Developer. I enjoy turning ideas
            into practical solutions and learning whatever the problem
            requires.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={reveal}
            transition={{ duration: 0.55, delay: 2.1, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              View my work <span>↗</span>
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              Resume <span>↓</span>
            </a>
          </motion.div>

          {/* Availability */}
          <motion.p
            variants={reveal}
            transition={{ duration: 0.55, delay: 2.35, ease }}
            className="mt-8 text-sm text-muted"
          >
            Open to opportunities in{" "}
            <span className="text-charcoal">development & analysis</span>.
          </motion.p>
        </div>

        {/* Visual */}
        <motion.div
          variants={reveal}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          style={{ y: scrollY, scale: portraitScale }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="group relative mx-auto flex h-[360px] w-full max-w-md items-center justify-center"
        >
          <motion.div
            style={{ x: pointerX, y: pointerY }}
            whileHover={reducedMotion ? undefined : { scale: 1.015 }}
            transition={{ duration: 0.45, ease }}
            className="relative flex h-72 w-full max-w-sm items-center justify-center overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream/70 p-8 shadow-sm backdrop-blur-sm md:h-80"
          >
            <img
              src={profileImage}
              alt="Renuka Chavan"
              className="h-full w-full object-contain"
            />

            <motion.span
              style={{
                x: useTransform(pointerX, (value) => value * 0.6),
                opacity: annotationOpacity,
              }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 1, ease }}
              className="absolute left-6 top-6 text-2xl text-blush"
              aria-hidden="true"
            >
              ✦
            </motion.span>

            <motion.span
              style={{
                x: useTransform(pointerX, (value) => value * -0.45),
                opacity: annotationOpacity,
              }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 1.12, ease }}
              className="absolute bottom-8 right-8 text-lg text-muted"
              aria-hidden="true"
            >
              {"{ }"}
            </motion.span>

            <motion.span
              style={{
                x: useTransform(pointerX, (value) => value * 0.35),
                opacity: annotationOpacity,
              }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 1.22, ease }}
              className="absolute right-4 top-12 rounded-full border border-charcoal/10 bg-ivory px-3 py-2 text-xs text-muted"
            >
              coffee ☕
            </motion.span>

            <motion.span
              style={{
                x: useTransform(pointerX, (value) => value * -0.3),
                opacity: annotationOpacity,
              }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 1.32, ease }}
              className="absolute bottom-5 left-4 rounded-full border border-charcoal/10 bg-ivory px-3 py-2 text-xs text-muted"
            >
              learning ♡
            </motion.span>

            <motion.span
              style={{ opacity: annotationOpacity }}
              variants={reveal}
              transition={{ duration: 0.5, delay: 1.42, ease }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] text-muted uppercase"
            >
              Full Stack · AI · Curious
            </motion.span>

            <span className="pointer-events-none absolute right-5 top-5 text-[10px] tracking-[0.16em] text-muted uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              currently building →
            </span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;