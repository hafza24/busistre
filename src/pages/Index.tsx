import SEO from "@/components/SEO";
import TrustBadges from "@/components/TrustBadges";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useCallback } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShoppingBag,
  Briefcase,
  Calendar,
  Globe,
  LayoutDashboard,
  MousePointerClick,
  ClipboardList,
  Wand2,
  Rocket,
  Smartphone,
  CreditCard,
  MessageCircle,
  Settings2,
  Check,
  X,
  Star,
  Zap,
  ExternalLink,
  Play,
  Shield,
  Award,
  Clock,
  TrendingUp,
  Users,
  Coffee,
  Crown,
  Gift,
} from "lucide-react";

// ==================== GOOGLE ANALYTICS ====================
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  }
};

const trackPageView = (path: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", "G-F8RNFREFHB", {
      page_path: path,
    });
  }
};

// ==================== PREMIUM CURSOR ====================
const PremiumCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useSpring(0, { stiffness: 800, damping: 40, mass: 0.5 });
  const cursorY = useSpring(0, { stiffness: 800, damping: 40, mass: 0.5 });
  const cursorScale = useSpring(1, { stiffness: 500, damping: 30 });
  const cursorOpacity = useSpring(0, { stiffness: 300, damping: 20 });

  const dotX = useSpring(0, { stiffness: 1500, damping: 60, mass: 0.2 });
  const dotY = useSpring(0, { stiffness: 1500, damping: 60, mass: 0.2 });
  const dotScale = useSpring(1, { stiffness: 500, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!isVisible) {
        setIsVisible(true);
        cursorOpacity.set(1);
      }
    };

    const handleMouseDown = () => {
      cursorScale.set(0.8);
      dotScale.set(0.6);
    };

    const handleMouseUp = () => {
      cursorScale.set(1);
      dotScale.set(1);
    };

    const handleLinkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [role="button"], input');
      setIsHovering(!!isInteractive);
      cursorScale.set(isInteractive ? 1.5 : 1);
      dotScale.set(isInteractive ? 0 : 1);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleLinkHover);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleLinkHover);
    };
  }, [cursorX, cursorY, dotX, dotY, cursorScale, dotScale, cursorOpacity, isVisible]);

  if (typeof window !== "undefined" && window.matchMedia?.("(hover: none)").matches) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[100] hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          scale: cursorScale,
          opacity: cursorOpacity,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="relative h-10 w-10">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 40 40" fill="none">
            <motion.circle
              cx="20"
              cy="20"
              r="18"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-primary"
              fill="none"
              animate={{
                strokeDasharray: ["0 120", "120 120"],
                strokeDashoffset: [0, -20],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              cx="20"
              cy="20"
              r="14"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary/40"
              fill="none"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </svg>
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-sm" />
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none fixed z-[101] hidden lg:block"
        style={{
          x: dotX,
          y: dotY,
          scale: dotScale,
          opacity: cursorOpacity,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-lg shadow-primary/50" />
      </motion.div>

      <AnimatePresence>
        {isHovering && (
          <motion.div
            className="pointer-events-none fixed z-[99] hidden lg:block"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
          >
            <div className="h-20 w-20 rounded-full border border-primary/30 bg-primary/5 blur-md" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// ==================== TYPING EFFECT HOOK ====================
const useTypingEffect = (words: string[], speed = 80, pause = 1800) => {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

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
};

// ==================== PARALLAX SECTION ====================
const ParallaxSection = ({ children, speed = 0.5, className = "" }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

// ==================== OPTIMIZED IMAGE ====================
const OptimizedImage = ({ src, alt, className, width, height, priority = false }: any) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    className={className}
    onError={(e) => {
      (e.target as HTMLImageElement).style.display = "none";
    }}
  />
);

// ==================== PARALLAX IMAGE CARD ====================
const ParallaxImageCard = ({ src, alt, delay, offset = 0 }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10"
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />
      <motion.div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
        whileHover={{ x: ["-100%", "200%"] }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
    </motion.div>
  );
};

// ==================== FLOATING BADGE ====================
const FloatingBadge = ({ icon: Icon, text, color, border, style, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, duration: 0.6, type: "spring", bounce: 0.4 }}
    style={style}
    className={`absolute hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r ${color} border ${border} backdrop-blur-md text-sm font-medium text-foreground shadow-xl z-20`}
  >
    <Icon className="h-4 w-4" />
    <span>{text}</span>
  </motion.div>
);

// ==================== STAT CARD ====================
const StatCard = ({ value, label, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="flex flex-col items-center gap-0.5 xl:items-start"
  >
    <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-2xl font-bold tracking-tight text-transparent md:text-3xl">
      {value}
    </span>
    <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
  </motion.div>
);

// ==================== DATA ====================
const trust = ["No coding required", "48-hour delivery", "Lifetime ownership", "Free support"];

const fallbackTemplates = [
  { name: "Fashion Store", niche: "Fashion", icon: ShoppingBag, color: "from-pink-500/20 to-rose-500/20" },
  { name: "Electronics Hub", niche: "Electronics", icon: ShoppingBag, color: "from-blue-500/20 to-cyan-500/20" },
  { name: "Beauty Brand", niche: "Beauty", icon: Sparkles, color: "from-purple-500/20 to-violet-500/20" },
  { name: "Agency Pro", niche: "Agency", icon: Briefcase, color: "from-emerald-500/20 to-teal-500/20" },
  { name: "Booking System", niche: "Booking", icon: Calendar, color: "from-amber-500/20 to-orange-500/20" },
  { name: "Restaurant", niche: "Food", icon: Coffee, color: "from-red-500/20 to-orange-500/20" },
];

const steps = [
  { num: "01", icon: MousePointerClick, title: "Choose Your Template", desc: "Browse our collection of professionally designed templates for any industry.", color: "from-blue-500 to-cyan-500" },
  { num: "02", icon: ClipboardList, title: "Complete Smart Form", desc: "Answer a few simple questions about your brand, products, and preferences.", color: "from-cyan-500 to-teal-500" },
  { num: "03", icon: Wand2, title: "We Build & Customize", desc: "Our expert team transforms your template into a unique, fully-functional store.", color: "from-teal-500 to-emerald-500" },
  { num: "04", icon: Rocket, title: "Launch & Grow", desc: "Review your store, request changes, and launch with confidence.", color: "from-emerald-500 to-green-500" },
];

const includes = [
  { icon: Globe, title: "Fully designed website / store", description: "Complete layout with all essential pages" },
  { icon: Smartphone, title: "Mobile responsive", description: "Looks perfect on all devices" },
  { icon: LayoutDashboard, title: "WordPress dashboard access", description: "Full control to manage your content" },
  { icon: CreditCard, title: "Payment integration", description: "JazzCash, Easypaisa, bank transfers" },
  { icon: ShoppingBag, title: "Product setup", description: "Up to 50 products configured for you" },
  { icon: MessageCircle, title: "WhatsApp integration", description: "Direct customer communication" },
  { icon: Settings2, title: "SEO optimized", description: "Built to rank on search engines" },
  { icon: Shield, title: "SSL security", description: "Secure checkout for customers" },
];

const tiers = [
  {
    name: "Essential",
    blurb: "Perfect for startups & small businesses",
    price: "PKR 9,999",
    delivery: "5–7 days",
    features: ["Up to 10 products / 5 pages", "Basic customization", "Mobile responsive design", "Contact form integration", "1 round of revisions", "7-day support"],
    highlighted: false,
    icon: Rocket,
    color: "from-slate-500 to-gray-500",
  },
  {
    name: "Growth",
    blurb: "Most popular for growing brands",
    price: "PKR 24,999",
    delivery: "3–5 days",
    features: ["Up to 50 products / 10 pages", "Advanced customization", "Payment gateway setup", "WhatsApp integration", "SEO basics", "3 rounds of revisions", "14-day support"],
    highlighted: true,
    icon: TrendingUp,
    color: "from-primary to-cyan-500",
  },
  {
    name: "Premium",
    blurb: "Full-feature, priority build",
    price: "PKR 49,999",
    delivery: "24–48 hours",
    features: ["Unlimited products / pages", "Premium customization", "All integrations", "Priority delivery", "30 days support", "Unlimited revisions", "Strategy consultation"],
    highlighted: false,
    icon: Crown,
    color: "from-violet-500 to-purple-500",
  },
];

const testimonials = [
  { name: "Ayesha Khan", role: "Founder, Lume Atelier", quote: "I had a fully working store in two days. I didn't touch a single line of code.", rating: 5, image: "https://randomuser.me/api/portraits/women/1.jpg" },
  { name: "Hamza Riaz", role: "Owner, Northwind Co.", quote: "The form made it feel like onboarding to a real product, not commissioning a website.", rating: 5, image: "https://randomuser.me/api/portraits/men/2.jpg" },
  { name: "Sana Mirza", role: "Director, Helix Studio", quote: "Clean, fast, and exactly what we asked for. Worth every rupee.", rating: 5, image: "https://randomuser.me/api/portraits/women/3.jpg" },
  { name: "Bilal Ahmed", role: "CEO, TechSolve", quote: "They delivered ahead of schedule and the quality exceeded our expectations.", rating: 5, image: "https://randomuser.me/api/portraits/men/4.jpg" },
  { name: "Fatima Zafar", role: "Creative Director", quote: "Finally, a service that understands Pakistani businesses.", rating: 5, image: "https://randomuser.me/api/portraits/women/5.jpg" },
  { name: "Omar Hassan", role: "Business Owner", quote: "The results speak for themselves. Best investment I've made.", rating: 5, image: "https://randomuser.me/api/portraits/men/6.jpg" },
];

const comparison = [
  { feature: "Done-for-you build", busistree: true, shopify: false, dev: true },
  { feature: "Launch in 24–48 hours", busistree: true, shopify: false, dev: false },
  { feature: "No technical skills needed", busistree: true, shopify: false, dev: true },
  { feature: "Fixed upfront price", busistree: true, shopify: true, dev: false },
  { feature: "Full WordPress ownership", busistree: true, shopify: false, dev: true },
  { feature: "Local payment integration", busistree: true, shopify: false, dev: true },
  { feature: "Ongoing support included", busistree: true, shopify: false, dev: false },
];

const faqs = [
  { q: "How fast will my store be delivered?", a: "Most stores are delivered within 24–48 hours. Larger custom builds take 3–7 days depending on the plan." },
  { q: "Can I edit the website myself later?", a: "Absolutely! You get full WordPress dashboard access — edit content, add products, change images, and manage orders any time." },
  { q: "Do I need any technical experience?", a: "Not at all. You pick a template, answer a short form, and we handle everything from design to launch." },
  { q: "Is it built on WordPress?", a: "Yes. Every store is built on WordPress so you fully own it — no platform lock-in, no monthly subscription traps." },
  { q: "What about ongoing maintenance?", a: "We offer affordable maintenance plans starting at PKR 2,999/month. This includes security updates, backups, and minor content changes." },
  { q: "Can I see examples before purchasing?", a: "Yes! Browse our template gallery for live demos of each design." },
];

const heroTrustItems = [
  "No design skills needed",
  "48-hour delivery",
  "100% satisfaction guarantee",
  "Secure & scalable",
];

const heroStats = [
  { value: "4,800+", label: "Stores launched" },
  { value: "48hrs", label: "Average delivery" },
  { value: "98%", label: "Client satisfaction" },
];

const heroTypingWords = ["ecommerce store", "business website", "portfolio", "online shop"];

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=1400&q=80",
    alt: "Modern ecommerce dashboard on a laptop",
  },
  {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80",
    alt: "Professional online store product page",
  },
];

const floatingBadges = [
  { icon: Zap, text: "Live in 48 hrs", color: "from-amber-400/20 to-orange-400/20", border: "border-amber-400/30", top: "18%", left: "4%" },
  { icon: ShoppingBag, text: "Store ready", color: "from-emerald-400/20 to-teal-400/20", border: "border-emerald-400/30", top: "62%", right: "4%" },
  { icon: Star, text: "4.9 / 5 rating", color: "from-violet-400/20 to-purple-400/20", border: "border-violet-400/30", top: "28%", right: "5%" },
];

// ==================== MAIN COMPONENT ====================
const Index = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const meshX = useSpring(useTransform(mouseX, [0, 1], [-24, 24]), { damping: 30, stiffness: 120 });
  const meshY = useSpring(useTransform(mouseY, [0, 1], [-16, 16]), { damping: 30, stiffness: 120 });
  const typedWord = useTypingEffect(heroTypingWords);

  useEffect(() => {
    trackPageView(window.location.pathname);
  }, []);

  const handleCTAClick = useCallback((ctaName: string) => {
    trackEvent("click_cta", "engagement", ctaName);
    navigate("/templates");
  }, [navigate]);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    },
    [mouseX, mouseY]
  );

  const { data: templates } = useQuery({
    queryKey: ["home_templates"],
    queryFn: async () => {
      const { data } = await supabase
        .from("templates")
        .select("id, name, niche, preview_image_url, demo_url")
        .eq("is_active", true)
        .limit(6);
      return data ?? [];
    },
  });

  const showcase = (templates && templates.length > 0) ? templates : fallbackTemplates;

  const heroContainerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const heroItemVariants = {
    hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <>
      <SEO
        title="Busistree — Launch Your Online Store in 48 Hours | Pakistan's #1 Website Builder"
        description="Done-for-you WordPress websites and ecommerce stores for Pakistani businesses. Pick a template, fill a smart form, go live in 24–48 hours. No coding needed."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Busistree",
          "url": "https://busistree.com",
          "logo": "https://busistree.com/logo.png",
          "sameAs": [
            "https://facebook.com/busistree",
            "https://instagram.com/busistree",
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+92-337-0428337",
            "contactType": "customer service",
            "availableLanguage": ["English", "Urdu"],
          },
        }}
      />

      <PremiumCursor />
      
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-20 bg-gradient-to-b from-background via-background to-secondary/30">
          <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl animate-pulse delay-2000" />
        </div>

        {/* Hero Section */}
        <motion.section
          ref={heroRef}
          style={{ scale: heroScale, opacity: heroOpacity }}
          onMouseMove={handleHeroMouseMove}
          className="relative isolate overflow-hidden pt-24 pb-40 md:pt-36 md:pb-56"
          aria-label="Hero section"
        >
          <motion.div
            style={{ x: meshX, y: meshY, translateY: bgY }}
            className="absolute inset-0 -z-10"
            aria-hidden="true"
          >
            <div className="absolute top-[-20%] left-[10%] h-[680px] w-[680px] rounded-full bg-gradient-to-br from-primary/20 via-cyan-500/10 to-transparent blur-3xl" />
            <div className="absolute bottom-[-10%] right-[5%] h-[500px] w-[500px] rounded-full bg-gradient-to-tl from-violet-500/15 via-primary/10 to-transparent blur-3xl" />
            <div className="absolute top-[40%] left-[50%] h-[400px] w-[400px] rounded-full bg-gradient-to-br from-cyan-400/10 to-transparent blur-2xl" />
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "linear-gradient(to right,currentColor 1px,transparent 1px),linear-gradient(to bottom,currentColor 1px,transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />
          </motion.div>

          {floatingBadges.map((badge, i) => (
            <FloatingBadge key={badge.text} icon={badge.icon} text={badge.text} color={badge.color} border={badge.border} style={{ top: badge.top, left: badge.left, right: badge.right }} delay={0.9 + i * 0.15} />
          ))}
          
          <div className="container relative z-10">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 xl:grid-cols-2 xl:gap-8">
              <motion.div
                variants={heroContainerVariants}
                initial="hidden"
                animate="show"
                style={{ y: textY }}
                className="text-center xl:text-left"
              >
                <motion.div
                  variants={heroItemVariants}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 via-cyan-500/10 to-violet-500/10 border border-primary/20 backdrop-blur-sm mb-8"
                >
                  <Zap className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Launch in 48 hours — Guaranteed</span>
                </motion.div>
                
                <motion.h1
                  variants={heroItemVariants}
                  className="text-5xl font-extrabold tracking-tight leading-[1.06] md:text-6xl lg:text-7xl"
                >
                  Launch your online store in{" "}
                  <span className="bg-gradient-to-r from-primary via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                    48 hours
                  </span>
                  <br />
                  <span className="text-foreground">— no skills needed.</span>
                </motion.h1>
                
                <motion.div variants={heroItemVariants} className="mt-5 h-8">
                  <p className="text-lg font-medium text-muted-foreground md:text-xl">
                    We build your{" "}
                    <span className="font-semibold text-foreground">
                      {typedWord}
                      <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-primary align-middle" aria-hidden="true" />
                    </span>
                  </p>
                </motion.div>
                
                <motion.p
                  variants={heroItemVariants}
                  className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg xl:mx-0"
                >
                  Choose a professionally designed template, submit your details,
                  and our expert team builds your complete, ready-to-launch store - no
                  design or coding skills required.
                </motion.p>
                
                <motion.div
                  variants={heroItemVariants}
                  className="mt-10 flex flex-col justify-center gap-4 sm:flex-row xl:justify-start"
                >
                  <Button 
                    size="lg" 
                    className="h-13 px-8 text-base font-semibold shadow-lg shadow-primary/20 transition-shadow duration-300 hover:shadow-primary/40 group relative overflow-hidden"
                    onClick={() => handleCTAClick("hero_browse_templates")}
                    asChild
                  >
                    <Link to="/templates">
                      <motion.span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.5 }} aria-hidden="true" />
                      Browse Templates
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-13 px-8 text-base font-semibold backdrop-blur-sm group border-border/60 hover:border-primary/40 transition-colors duration-300"
                    onClick={() => trackEvent("watch_demo_click", "hero", "hero_watch_demo")}
                    asChild
                  >
                    <Link to="/how-it-works">
                      Watch Demo
                      <Play className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    </Link>
                  </Button>
                </motion.div>
                
                <motion.ul
                  variants={heroItemVariants}
                  className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 xl:justify-start"
                  aria-label="Key benefits"
                >
                  {heroTrustItems.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </motion.ul>

                <motion.div
                  variants={heroItemVariants}
                  className="mx-auto mt-12 grid max-w-sm grid-cols-3 gap-6 xl:mx-0"
                  aria-label="Social proof statistics"
                >
                  {heroStats.map((stat, i) => (
                    <StatCard key={stat.label} {...stat} delay={1.1 + i * 0.12} />
                  ))}
                </motion.div>
              </motion.div>

              <div className="relative hidden xl:block">
                <ParallaxImageCard
                  src={heroImages[0].src}
                  alt={heroImages[0].alt}
                  delay={0.45}
                  offset={30}
                />

                <motion.div
                  initial={{ opacity: 0, x: -30, y: 30 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -bottom-10 -left-12 z-10 w-[52%] overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/10"
                  whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
                >
                  <img
                    src={heroImages[1].src}
                    alt={heroImages[1].alt}
                    loading="eager"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1, type: "spring", bounce: 0.5 }}
                  className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Stores going live now
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -right-8 top-1/2 z-20 flex -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border border-border/60 bg-background/90 px-4 py-3 shadow-xl backdrop-blur-md"
                >
                  <div className="flex gap-0.5" aria-label="4.9 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-foreground">4.9 / 5</p>
                  <p className="text-[10px] text-muted-foreground">from 1,200+ reviews</p>
                </motion.div>
              </div>
            </div>
          </div>

          <div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent"
            aria-hidden="true"
          />
        </motion.section>

        <TrustBadges />

        {/* Template Showcase */}
        <ParallaxSection speed={0.2}>
          <section className="py-24 md:py-32 bg-gradient-to-b from-transparent to-secondary/20">
            <div className="container">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto mb-16"
              >
                <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">TEMPLATES</Badge>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                  Choose your starting point.
                  <br />
                  <span className="text-muted-foreground">We'll make it yours.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">Professionally designed, fully customizable, and optimized for conversions.</p>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {showcase.slice(0, 6).map((t: any, i: number) => {
                  const Icon = t.icon ?? ShoppingBag;
                  return (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, type: "spring", bounce: 0.3 }}
                      whileHover={{ y: -8 }}
                      className="group"
                    >
                      <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                        <div className="aspect-[4/3] bg-gradient-to-br from-primary/5 via-secondary to-accent/5 relative overflow-hidden">
                          {t.preview_image_url ? (
                            <OptimizedImage 
                              src={t.preview_image_url} 
                              alt={t.name} 
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
                              width={400}
                              height={300}
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Icon className="h-20 w-20 text-foreground/10 transition-transform duration-300 group-hover:scale-110" />
                            </div>
                          )}
                          <Badge className="absolute top-4 left-4 backdrop-blur-md bg-background/80 border border-white/20">
                            {t.niche}
                          </Badge>
                        </div>
                        
                        <div className="p-6">
                          <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{t.name}</h3>
                          <div className="flex gap-3">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1 group/btn"
                              onClick={() => trackEvent("preview_template", "engagement", t.name)}
                              asChild
                            >
                              <a href={t.demo_url || "#"} target="_blank" rel="noopener noreferrer">
                                Preview
                                <ExternalLink className="h-3 w-3 ml-1.5 transition-transform group-hover/btn:translate-x-0.5" />
                              </a>
                            </Button>
                            <Button 
                              size="sm" 
                              className="flex-1 group/btn"
                              onClick={() => {
                                trackEvent("select_template", "conversion", t.name);
                                navigate("/templates");
                              }}
                            >
                              Select
                              <ArrowRight className="h-3 w-3 ml-1.5 transition-transform group-hover/btn:translate-x-0.5" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mt-12"
              >
                <Button 
                  variant="ghost" 
                  size="lg" 
                  className="group"
                  onClick={() => {
                    trackEvent("click_view_all_templates", "engagement", "templates_section");
                    navigate("/templates");
                  }}
                  asChild
                >
                  <Link to="/templates">
                    View all templates
                    <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </section>
        </ParallaxSection>

        {/* How It Works */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-secondary/20 to-transparent">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">SIMPLE PROCESS</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                From template to launch in
                <br />
                <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">4 simple steps</span>
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative group"
                >
                  <div className="bg-card border border-border rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                    <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-lg`}>
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mb-2">{step.num}</div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 w-6 h-px bg-gradient-to-r from-primary/20 to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What You Get */}
        <section className="py-24 md:py-32">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">EVERYTHING INCLUDED</Badge>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
                  A complete, ready-to-run
                  <br />
                  <span className="text-primary">business website.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every plan includes everything you need to operate. No surprise add-ons,
                  no hidden fees, no monthly subscriptions.
                </p>
                <div className="mt-8 flex gap-4">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    <span className="text-sm">1-year warranty</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="text-sm">Lifetime updates</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4"
              >
                {includes.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-secondary/20 to-transparent">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">TRANSPARENT PRICING</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                Simple plans.
                <br />
                <span className="text-muted-foreground">No surprises.</span>
              </h2>
            </motion.div>
            
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {tiers.map((tier, idx) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`relative rounded-2xl transition-all duration-500 ${
                    tier.highlighted 
                      ? "scale-105 shadow-2xl shadow-primary/20 border-primary" 
                      : "shadow-lg hover:shadow-xl border-border"
                  } bg-card border overflow-hidden`}
                >
                  {tier.highlighted && (
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-cyan-400 to-violet-400" />
                  )}
                  <div className="p-8">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tier.color} mb-4`}>
                      <tier.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{tier.blurb}</p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold">{tier.price}</span>
                      <span className="text-muted-foreground text-sm ml-1">one-time</span>
                    </div>
                    <div className="text-xs text-muted-foreground mb-6">
                      <Clock className="h-3 w-3 inline mr-1" />
                      Delivered in {tier.delivery}
                    </div>
                    <Button 
                      className="w-full mb-6" 
                      variant={tier.highlighted ? "default" : "outline"}
                      onClick={() => {
                        trackEvent("select_plan", "conversion", tier.name);
                        navigate("/pricing");
                      }}
                      asChild
                    >
                      <Link to="/pricing">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <div className="space-y-3">
                      {tier.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 md:py-32">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">TRUSTED BY BUSINESSES</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                Loved by entrepreneurs
                <br />
                <span className="text-muted-foreground">across Pakistan</span>
              </h2>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-4xl mx-auto">
              {[
                { icon: ShoppingBag, value: "150+", label: "Stores delivered", color: "from-primary to-cyan-500" },
                { icon: Clock, value: "48h", label: "Avg. launch time", color: "from-cyan-500 to-teal-500" },
                { icon: Star, value: "4.9/5", label: "Client rating", color: "from-amber-500 to-orange-500" },
                { icon: Award, value: "100%", label: "On-time delivery", color: "from-violet-500 to-purple-500" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-10 mb-3`}>
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold tracking-tight">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-5">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center overflow-hidden">
                      {testimonial.image ? (
                        <OptimizedImage src={testimonial.image} alt={testimonial.name} className="h-full w-full object-cover" width={40} height={40} />
                      ) : (
                        <Users className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-24 md:py-32 bg-gradient-to-b from-secondary/20 to-transparent">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">WHY CHOOSE US</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                Faster than DIY.
                <br />
                <span className="text-primary">Cheaper than hiring.</span>
              </h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-5xl mx-auto overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="grid grid-cols-4 bg-secondary/30 border-b border-border">
                <div className="p-4 text-left font-semibold text-sm">Feature</div>
                <div className="p-4 text-center font-semibold text-sm text-primary">Busistree</div>
                <div className="p-4 text-center font-semibold text-sm text-muted-foreground">DIY (Shopify)</div>
                <div className="p-4 text-center font-semibold text-sm text-muted-foreground">Freelance Dev</div>
              </div>
              {comparison.map((row, i) => (
                <div key={row.feature} className={`grid grid-cols-4 items-center ${i !== comparison.length - 1 ? "border-b border-border" : ""}`}>
                  <div className="p-4 text-sm font-medium">{row.feature}</div>
                  <div className="p-4 flex justify-center">
                    {row.busistree ? (
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/30" />
                    )}
                  </div>
                  <div className="p-4 flex justify-center">
                    {row.shopify ? (
                      <Check className="h-5 w-5 text-muted-foreground/50" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/30" />
                    )}
                  </div>
                  <div className="p-4 flex justify-center">
                    {row.dev ? (
                      <Check className="h-5 w-5 text-muted-foreground/50" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/30" />
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 md:py-32">
          <div className="container max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-semibold tracking-wider">COMMON QUESTIONS</Badge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">Everything you need to know</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Can't find what you're looking for?{" "}
                <Link to="/contact" className="text-primary hover:underline">Contact our team</Link>
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, i) => (
                  <AccordionItem 
                    key={faq.q} 
                    value={`faq-${i}`}
                    className="border border-border rounded-xl px-6 bg-card hover:border-primary/30 transition-colors duration-300"
                  >
                    <AccordionTrigger className="text-left text-base font-semibold py-4 hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-cyan-500/5 to-violet-500/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-3xl rounded-full" />
          
          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 mb-6">
                <Gift className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-4">
                Ready to launch your store?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Join hundreds of successful business owners who launched their dream store with Busistree.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="h-14 px-8 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
                  onClick={() => {
                    trackEvent("final_cta", "conversion", "start_journey");
                    navigate("/templates");
                  }}
                  asChild
                >
                  <Link to="/templates">
                    <motion.span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" initial={{ x: "-100%" }} whileHover={{ x: "200%" }} transition={{ duration: 0.5 }} aria-hidden="true" />
                    Start Your Journey
                    <Rocket className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-8 text-lg backdrop-blur-sm"
                  onClick={() => {
                    trackEvent("final_cta", "engagement", "view_pricing");
                    navigate("/pricing");
                  }}
                  asChild
                >
                  <Link to="/pricing">
                    View Pricing
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">No credit card required • Free consultation • Cancel anytime</p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Index;