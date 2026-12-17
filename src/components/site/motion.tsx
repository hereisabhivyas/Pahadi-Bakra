import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import { useRouterState } from "@tanstack/react-router";

const ease = [0.22, 1, 0.36, 1] as const;

// Remains false for SSR and the initial hydration pass so above-the-fold content paints
// immediately without waiting for JS hydration, then enables route transition motion afterward.
let hasHydratedClient = false;

/** Lenis inertial scrolling on pointer devices only; disabled for reduced motion and touch. */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    let frame = 0;
    let cancelled = false;
    let destroy = () => {};
    const start = () => {
      if (cancelled) return;
      void import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ duration: 0.9, smoothWheel: true });
        const raf = (t: number) => {
          lenis.raf(t);
          frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);
        destroy = () => {
          cancelAnimationFrame(frame);
          lenis.destroy();
        };
      });
    };
    const timer = window.setTimeout(start, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      destroy();
    };
  }, [reduce]);
  return null;
}

/** Thin progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** Scrolls to top and moves focus to main content on every route change. */
export function RouteChangeEffects() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [path]);
  return null;
}

/** Fade/slide wrapper for each page. Instant on initial SSR paint; animated on route changes. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [animateEntry] = useState(() => hasHydratedClient);
  useEffect(() => {
    hasHydratedClient = true;
  }, []);
  if (!animateEntry || reduce) {
    return <div>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Fades content up once as it enters the viewport. `stagger` animates direct children in sequence. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  stagger = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
}) {
  const reduce = useReducedMotion();
  const y = reduce ? 0 : 20;
  if (stagger) {
    return (
      <motion.div
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: delay } },
        }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Child item for a staggered Reveal. */
export function RevealItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Headline lines: immediately visible in SSR/first paint; animates on client route navigation. */
export function LineReveal({ lines, as: Tag = "h1" }: { lines: string[]; as?: "h1" | "h2" }) {
  const reduce = useReducedMotion();
  const [animateEntry] = useState(() => hasHydratedClient);
  return (
    <Tag>
      {lines.map((line, i) => (
        <span className="line-mask" key={line}>
          {!animateEntry || reduce ? (
            <span className="line-inner">{line}</span>
          ) : (
            <motion.span
              className="line-inner"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.08 + i * 0.09 }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/** Very small parallax on hero imagery. */
export function Parallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 80]);
  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Counts up to a value such as "250+" once visible. */
export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(\+?)$/);
  const canAnimate = Boolean(match);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !canAnimate) return;
    if (reduce) {
      setN(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.4,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target, canAnimate]);
  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={value}>
      {n}
      {suffix}
    </span>
  );
}
