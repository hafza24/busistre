/**
 * HeroSection.jsx — Apple-grade product launch hero
 * Features: SEO meta injection, GA4 events, magnetic cursor,
 *           scroll-parallax, staggered entrance, hover shimmer, image layers
 *
 * Drop-in replacement for your existing <motion.section> block.
 */
// @ts-nocheck
import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { Zap, ArrowRight, Play, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ─── GA4 helper ─────────────────────────────────────────────────────────── */
const gtag = (...args: any[]) => {
  if (typeof window !== "undefined" && window.gtag) window.gtag(...args);
};
const trackEvent = (eventName: string, params: any = {}) =>
  gtag("event", eventName, { event_category: "hero", ...params });

/* ─── Constants ──────────────────────────────────────────────────────────── */
const TRUST_ITEMS = [
  "No design skills needed",
  "48-hour delivery",
  "100% satisfaction guarantee",
  "Secure & scalable",
];

const STATS = [
  { value: "4,800+", label: "Stores launched" },
  { value: "48hrs", label: "Average delivery" },
  { value: "98%", label: "Client satisfaction" },
];

const TYPING_WORDS = ["ecommerce store", "business website", "portfolio", "online shop"];

const HERO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=1400&q=80",
    alt: "Modern ecommerce dashboard on a laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80",
    alt: "Professional online store product page",
  },
];

const FLOATING_BADGES = [
  { icon: "⚡", text: "Live in 48 hrs", color: "from-amber-400/20 to-orange-400/20", border: "border-amber-400/30", top: "18%", left: "4%" },
  { icon: "🛒", text: "Store ready", color: "from-emerald-400/20 to-teal-400/20", border: "border-emerald-400/30", top: "62%", right: "4%" },
  { icon: "⭐", text: "4.9 / 5 rating", color: "from-violet-400/20 to-purple-400/20", border: "border-violet-400/30", top: "28%", right: "5%" },
];

/* ─── Typing animation hook ──────────────────────────────────────────────── */
function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: any;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ─── Magnetic cursor ────────────────────────────────────────────────────── */
function MagneticCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 22, stiffness: 280, mass: 0.5 } as any;
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const dotX = useSpring(cursorX, { damping: 40, stiffness: 600 });
  const dotY = useSpring(cursorY, { damping: 40, stiffness: 600 });

  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setHidden(false);
      cursorX.set((e as any).clientX - 20);
      cursorY.set((e as any).clientY - 20);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("a, button, [data-cursor-hover]");
      setHovered(!!el);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [cursorX, cursorY]);

  if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: none)").matches) return null;

  return (
    <>
      <motion.div
        style={{ x, y, opacity: hidden ? 0 : 1 }}
        animate={{ scale: hovered ? 1.6 : 1 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-10 h-10 rounded-full border border-primary/50 mix-blend-difference"
      />
      <motion.div
        style={{ x: dotX, y: dotY, opacity: hidden ? 0 : 1 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] ml-[14px] mt-[14px] w-3 h-3 rounded-full bg-primary mix-blend-difference"
      />
    </>
  );
}

/* ─── Floating badge ─────────────────────────────────────────────────────── */
function FloatingBadge({ icon, text, color, border, style, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, type: "spring", bounce: 0.4 }}
      style={style}
      className={`absolute hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl
        bg-gradient-to-r ${color} border ${border} backdrop-blur-md
        text-sm font-medium text-foreground shadow-xl z-20`}
    >
      <span>{icon}</span>
      <span>{text}</span>
    </motion.div>
  );
}

/* ─── Parallax image card ───────────────────────────────────────────────── */
function ParallaxImageCard({ src, alt, delay, offset = 0 }: any) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10"
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
    >
      <img src={src} alt={alt} loading="eager" decoding="async" className="w-full h-full object-cover" style={{ aspectRatio: "16/10" }} />
      <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full" whileHover={{ x: ["-100%", "200%"] }} transition={{ duration: 0.7, ease: "easeInOut" }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
    </motion.div>
  );
}

/* ─── Stat card ────────────────────────────────────────────────────────── */
function StatCard({ value, label, delay }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center gap-0.5">
      <span className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">{value}</span>
      <span className="text-xs text-muted-foreground uppercase tracking-widest">{label}</span>
    </motion.div>
  );
}

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const meshX = useSpring(useTransform(mouseX, [0, 1], [-24, 24]), { damping: 30, stiffness: 120 });
  const meshY = useSpring(useTransform(mouseY, [0, 1], [-16, 16]), { damping: 30, stiffness: 120 });

  const typedWord = useTypingEffect(TYPING_WORDS);

  const handleMouseMove = useCallback((e: any) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }, [mouseX, mouseY]);

  const handleCTAClick = (label: string) => {
    trackEvent("cta_click", { label, position: "hero" });
  };

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
  const item = { hidden: { opacity: 0, y: 28, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };

  return (
    <>
      <Helmet>
        <title>Launch Your Online Store in 48 Hours — No Skills Needed</title>
        <meta name="description" content="Choose a professionally designed template, submit your details, and our expert team builds your complete, ready-to-launch ecommerce store in 48 hours. Guaranteed." />
        <meta property="og:title" content="Launch Your Online Store in 48 Hours" />
        <meta property="og:description" content="Expert-built ecommerce stores, delivered in 48 hours. No design or coding skills required." />
        <meta property="og:image" content={HERO_IMAGES[0].src} />
        <link rel="preload" as="image" href={HERO_IMAGES[0].src} />
      </Helmet>

      <MagneticCursor />

      <motion.section ref={containerRef} style={{ scale: heroScale, opacity: heroOpacity }} onMouseMove={handleMouseMove} className="relative isolate overflow-hidden pt-24 pb-40 md:pt-36 md:pb-56" aria-label="Hero section">
        <motion.div style={{ x: meshX, y: meshY, translateY: bgY }} className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute top-[-20%] left-[10%] w-[680px] h-[680px] rounded-full bg-gradient-to-br from-primary/20 via-cyan-500/10 to-transparent blur-3xl" />
          <div className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-violet-500/15 via-primary/10 to-transparent blur-3xl" />
          <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-cyan-400/10 to-transparent blur-2xl" />
          <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(to right,currentColor 1px,transparent 1px),linear-gradient(to bottom,currentColor 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
        </motion.div>

        {FLOATING_BADGES.map((b, i) => (
          <FloatingBadge key={b.text} {...b} style={{ top: b.top, left: b.left, right: b.right }} delay={0.9 + i * 0.15} />
        ))}

        <div className="container relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 xl:gap-8 items-center max-w-7xl mx-auto">
            <motion.div variants={container} initial="hidden" animate="show" style={{ y: textY }} className="text-center xl:text-left">
              <motion.div variants={item}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/10 via-cyan-500/10 to-violet-500/10 border border-primary/20 backdrop-blur-sm mb-8">
                  <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">Launch in 48 hours — Guaranteed</span>
                </div>
              </motion.div>

              <motion.h1 variants={item} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06]">
                Launch your <span className="relative inline-block bg-gradient-to-r from-primary via-cyan-400 to-violet-400 bg-clip-text text-transparent" aria-label="online store">online store
                  <motion.span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-primary via-cyan-400 to-violet-400" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8, duration: 0.7 }} style={{ transformOrigin: "left" }} aria-hidden="true" />
                </span>
                <br />
                <span className="text-foreground">in 48 hours.</span>
              </motion.h1>

              <motion.div variants={item} className="mt-5 h-8">
                <p className="text-lg md:text-xl text-muted-foreground font-medium">We build your <span className="text-foreground font-semibold">{typedWord}<span className="inline-block w-0.5 h-5 bg-primary ml-0.5 animate-pulse align-middle" aria-hidden="true" /></span></p>
              </motion.div>

              <motion.p variants={item} className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl mx-auto xl:mx-0 leading-relaxed">Choose a professionally designed template, submit your details, and our expert team builds your complete, ready-to-launch store — no design or coding skills required.</motion.p>

              <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center xl:justify-start">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="h-13 px-8 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow duration-300 group relative overflow-hidden" onClick={() => handleCTAClick("hero_browse_templates")} asChild data-cursor-hover>
                    <Link to="/templates">
                      <motion.span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.5 }} aria-hidden="true" />
                      Browse Templates
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" variant="outline" className="h-13 px-8 text-base font-semibold backdrop-blur-sm group border-border/60 hover:border-primary/40 transition-colors duration-300" onClick={() => { trackEvent("watch_demo_click", { position: "hero" }); }} asChild data-cursor-hover>
                    <Link to="/how-it-works">Watch Demo<Play className="ml-2 h-4 w-4 transition-transform group-hover:scale-110 fill-current" aria-hidden="true" /></Link>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.ul variants={item} className="mt-10 flex flex-wrap items-center justify-center xl:justify-start gap-x-6 gap-y-2" aria-label="Key benefits">
                {TRUST_ITEMS.map((t) => (
                  <li key={t} className="flex items-center gap-1.5 text-sm text-muted-foreground"><Check className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />{t}</li>
                ))}
              </motion.ul>

              <motion.div variants={item} className="mt-12 grid grid-cols-3 gap-6 max-w-sm mx-auto xl:mx-0" aria-label="Social proof statistics">
                {STATS.map((s, i) => (<StatCard key={s.label} {...s} delay={1.1 + i * 0.12} />))}
              </motion.div>
            </motion.div>

            <div className="relative hidden xl:block">
              <ParallaxImageCard src={HERO_IMAGES[0].src} alt={HERO_IMAGES[0].alt} delay={0.45} offset={30} />

              <motion.div initial={{ opacity: 0, x: -30, y: 30 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="absolute -bottom-10 -left-12 w-[52%] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 z-10" whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}>
                <img src={HERO_IMAGES[1].src} alt={HERO_IMAGES[1].alt} loading="eager" className="w-full object-cover" style={{ aspectRatio: "4/3" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>

              <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, type: "spring", bounce: 0.5 }} className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-sm font-medium z-20">
                <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" /></span>
                Stores going live now
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 px-4 py-3 rounded-2xl bg-background/90 backdrop-blur-md border border-border/60 shadow-xl z-20">
                <div className="flex gap-0.5" aria-label="4.9 out of 5 stars">{[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />))}</div>
                <p className="text-xs font-semibold text-foreground">4.9 / 5</p>
                <p className="text-[10px] text-muted-foreground">from 1,200+ reviews</p>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" aria-hidden="true" />
      </motion.section>
    </>
  );
}
