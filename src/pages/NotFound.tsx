import { Link, useLocation } from "react-router-dom";
import { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, useAnimation } from "framer-motion";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Home,
  ArrowLeft,
  LifeBuoy,
  Search,
  Sparkles,
  Trees,
  Store,
  DollarSign,
  Compass,
  Rocket,
  ArrowUpRight,
  HelpCircle,
  ScrollText,
  Eye,
  Navigation,
} from "lucide-react";

const ROUTES = [
  {
    title: "Home",
    path: "/",
    icon: Home,
    description: "Return to the main Busistree experience",
    color: "from-emerald-500/20 to-teal-500/20",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Templates",
    path: "/templates",
    icon: Store,
    description: "Browse ready-made website templates",
    color: "from-blue-500/20 to-cyan-500/20",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Pricing",
    path: "/pricing",
    icon: DollarSign,
    description: "Explore plans and pricing",
    color: "from-amber-500/20 to-orange-500/20",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Marketplace",
    path: "/marketplace",
    icon: Compass,
    description: "Discover stores and opportunities",
    color: "from-purple-500/20 to-pink-500/20",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "How It Works",
    path: "/how-it-works",
    icon: Rocket,
    description: "Learn how Busistree builds your success",
    color: "from-indigo-500/20 to-violet-500/20",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    title: "Contact",
    path: "/contact",
    icon: LifeBuoy,
    description: "Get support from our team",
    color: "from-rose-500/20 to-red-500/20",
    gradient: "from-rose-500 to-red-500",
  },
];

const FORTUNES = [
  "Every successful business started with a small step. Your next one is waiting.",
  "The best opportunities often hide behind the unexpected.",
  "Growth begins where comfort ends. You're exactly where you need to be.",
  "Sometimes getting lost leads to the greatest discoveries.",
  "Your next big idea is just around the corner.",
  "In the forest of possibilities, every path leads somewhere valuable.",
  "The most successful entrepreneurs embraced the unknown.",
  "This isn't a dead end—it's a detour to something greater.",
  "Your next breakthrough is hiding in plain sight.",
"The only way to fail is to stop trying. Keep going.",
"Every master was once a beginner. Your journey starts now.",
"Small steps taken daily lead to extraordinary destinations.",
"The comfort zone is a beautiful place, but nothing grows there.",
"Your potential is like a seed - it needs uncertainty to sprout.",
"What looks like a detour might actually be a shortcut.",
"Success is not final, failure is not fatal. It's the courage to continue that counts.",
"The darkest hour has only sixty minutes. Better days are coming.",
"You haven't come this far to only come this far.",
"Sometimes the wrong train takes you to the right station.",
"The map you're following might be outdated. Time to chart your own course.",
"Every 'no' brings you closer to a life-changing 'yes'.",
"The best views come after the hardest climbs.",
"Your next big client is one conversation away.",
"Problems are just opportunities in work clothes.",
"The gem cannot be polished without friction.",
"Hidden paths often lead to the most beautiful destinations.",
"Today's confusion is tomorrow's clarity.",
"The universe has a strange way of rerouting you to something better.",
"Fall seven times, stand up eight. Your next try could be the one.",
"Pressure doesn't break you - it reveals what you're made of.",
"Every expert was once a beginner who never gave up.",
"The only limit is the one you set for yourself.",
"Your current situation is not your final destination.",
"Rock bottom became the solid foundation on which I rebuilt my life.",
"The comeback is always stronger than the setback.",
"You're closer than you think. Don't stop now.",
"Sometimes you have to get lost to find yourself.",
"Obstacles are those frightful things you see when you take your eyes off your goal.",
"The fortune is in the follow-up. Don't give up too soon.",
"Your most unhappy customers are your greatest source of learning.",
"The competitor to fear most is the one you never see coming.",
"Growth and comfort never ride the same horse.",
"The best time to plant a tree was 20 years ago. The second best time is now.",
"Your network is your net worth. One connection changes everything.",
"Price is what you pay. Value is what you get. Focus on delivering value.",
"The secret of getting ahead is getting started.",
"Don't wait for the perfect moment. Take the moment and make it perfect.",
"Your business will grow exactly as much as you do.",
"Not all who wander are lost. Some are exploring new territory.",
"The detour might be the destination you never knew you needed.",
"Sometimes you have to get lost to find your true path.",
"What if this wrong turn is actually a right turn in disguise?",
"The universe works in mysterious ways. Trust the journey.",
"Today's confusion becomes tomorrow's success story.",
"Every master was once a disaster. Keep practicing.",
"The pages you're not finding are redirecting you to better content.",
"Getting lost is the first step to finding something new.",
"Maybe this 404 is the sign you needed to change direction.",
"Don't count the days. Make the days count. Start now.",
"The secret to success is to start before you're ready.",
"Your future self is counting on you. Take the next step.",
"Done is better than perfect. Ship it.",
"The only mistake is the one you don't learn from.",
"Action cures fear. Take one small step today.",
"You don't have to see the whole staircase. Just take the first step.",
"Success doesn't come from what you do occasionally. It comes from what you do consistently.",
"The harder you work for something, the greater you'll feel when you achieve it.",
"Start where you are. Use what you have. Do what you can.",
];

// Premium Cursor Component
const PremiumCursor = () => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Smooth spring values for cursor
  const cursorX = useSpring(0, { stiffness: 800, damping: 40, mass: 0.5 });
  const cursorY = useSpring(0, { stiffness: 800, damping: 40, mass: 0.5 });
  const cursorScale = useSpring(1, { stiffness: 500, damping: 30 });
  const cursorOpacity = useSpring(0, { stiffness: 300, damping: 20 });
  
  // Dot cursor (inner)
  const dotX = useSpring(0, { stiffness: 1500, damping: 60, mass: 0.2 });
  const dotY = useSpring(0, { stiffness: 1500, damping: 60, mass: 0.2 });
  const dotScale = useSpring(1, { stiffness: 500, damping: 30 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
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
      setIsClicking(true);
      cursorScale.set(0.8);
      dotScale.set(0.6);
    };
    
    const handleMouseUp = () => {
      setIsClicking(false);
      cursorScale.set(1);
      dotScale.set(1);
    };
    
    const handleLinkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [role="button"], input, [onclick]');
      setIsHovering(!!isInteractive);
      
      if (isInteractive) {
        cursorScale.set(1.5);
        dotScale.set(0);
      } else {
        cursorScale.set(1);
        dotScale.set(1);
      }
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
  
  return (
    <>
      {/* Outer ring cursor */}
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
          {/* Outer ring */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 40 40"
            fill="none"
          >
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
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <motion.circle
              cx="20"
              cy="20"
              r="14"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-primary/40"
              fill="none"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </svg>
          {/* Inner glow */}
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-sm" />
        </div>
      </motion.div>
      
      {/* Inner dot cursor */}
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
      
      {/* Hover effect ring */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            className="pointer-events-none fixed z-[99] hidden lg:block"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            style={{
              x: cursorX,
              y: cursorY,
              translateX: "-50%",
              translateY: "-50%",
            }}
          >
            <div className="h-20 w-20 rounded-full border border-primary/30 bg-primary/5 blur-md" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Magnetic button with enhanced effects
const MagneticButton = ({ children, className, ...props }: any) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useSpring(1, { stiffness: 400, damping: 30 });
  
  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      const maxDistance = 15;
      const moveX = (distanceX / (rect.width / 2)) * maxDistance;
      const moveY = (distanceY / (rect.height / 2)) * maxDistance;
      x.set(moveX);
      y.set(moveY);
      scale.set(1.02);
    }
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    scale.set(1);
  };
  
  return (
    <motion.button
      ref={ref}
      style={{ 
        x: mouseXSpring, 
        y: mouseYSpring,
        scale,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// 3D Parallax Card
const ParallaxCard = ({ children, className, intensity = 10, ...props }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateXValue = ((e.clientY - centerY) / (rect.height / 2)) * intensity;
      const rotateYValue = ((e.clientX - centerX) / (rect.width / 2)) * -intensity;
      setRotateX(rotateXValue);
      setRotateY(rotateYValue);
      
      const glowX = ((e.clientX - rect.left) / rect.width) * 100;
      const glowY = ((e.clientY - rect.top) / rect.height) * 100;
      setGlowPosition({ x: glowX, y: glowY });
    }
  };
  
  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlowPosition({ x: 50, y: 50 });
  };
  
  return (
    <motion.div
      ref={ref}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformStyle: "preserve-3d",
        transition: "transform 0.2s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...props}
    >
      <div
        style={{
          background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, rgba(255,255,255,0.1) 0%, transparent 70%)`,
        }}
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
      />
      {children}
    </motion.div>
  );
};

// Floating Particle
const FloatingParticle = ({ delay, duration, size, left, color, initialY = "100vh" }: any) => (
  <motion.div
    className={`absolute rounded-full bg-gradient-to-br ${color}`}
    style={{
      width: size,
      height: size,
      left: `${left}%`,
      filter: "blur(2px)",
    }}
    animate={{
      y: [initialY, "-20vh"],
      opacity: [0, 0.4, 0],
      scale: [0, 1, 0.3],
      rotate: [0, 360],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "linear",
    }}
  />
);

// Entrance Animation Wrapper
const EntranceWrapper = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
        delay: delay,
        mass: 0.8,
      }}
    >
      {children}
    </motion.div>
  );
};

// Staggered Entrance Container
const StaggerContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.2,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { type: "spring", stiffness: 300, damping: 25 }
        },
      }}
    >
      {children}
    </motion.div>
  );
};

// Scroll Progress
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-cyan-400 to-violet-400 origin-left z-50"
      style={{ scaleX }}
    />
  );
};

const NotFound = () => {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [fortune, setFortune] = useState(FORTUNES[0]);
  const [isFortuneAnimating, setIsFortuneAnimating] = useState(false);
  const [scrolled, setScrolled] = useState(0);
  const [pageLoaded, setPageLoaded] = useState(false);
  
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
    // Trigger entrance animations after mount
    setTimeout(() => setPageLoaded(true), 100);
  }, [location.pathname]);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(scrollPercent);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const filteredRoutes = useMemo(() => {
    if (!search.trim()) return ROUTES;
    return ROUTES.filter(
      (route) =>
        route.title.toLowerCase().includes(search.toLowerCase()) ||
        route.path.toLowerCase().includes(search.toLowerCase()) ||
        route.description.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);
  
  const generateFortune = () => {
    setIsFortuneAnimating(true);
    const random = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
    setTimeout(() => {
      setFortune(random);
      setIsFortuneAnimating(false);
    }, 300);
    toast.success("🔮 New insight revealed", {
      duration: 2000,
      icon: "✨",
    });
  };
  
  return (
    <>
      <SEO
        title="404 — Lost in the Digital Forest | Busistree"
        description="The page you're looking for doesn't exist. Explore Busistree templates, pricing, marketplace and more."
        path={location.pathname}
        noindex
      />
      
      <ScrollProgress />
      <PremiumCursor />
      
      <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-background via-background to-secondary/20">
        {/* Animated background orbs with entrance */}
        <motion.div
          className="pointer-events-none fixed inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <motion.div
            className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -40, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
        
        {/* Floating particles */}
        <div className="pointer-events-none fixed inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <FloatingParticle
              key={i}
              delay={Math.random() * 20}
              duration={Math.random() * 15 + 12}
              size={Math.random() * 8 + 2}
              left={Math.random() * 100}
              initialY={`${Math.random() * 100}vh`}
              color={
                i % 3 === 0
                  ? "from-primary/30 to-primary/5"
                  : i % 3 === 1
                  ? "from-cyan-500/25 to-cyan-500/5"
                  : "from-violet-500/25 to-violet-500/5"
              }
            />
          ))}
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          className="fixed bottom-8 left-1/2 z-40 hidden -translate-x-1/2 lg:block"
          animate={{
            y: [0, 15, 0],
            opacity: scrolled > 0.05 ? 0 : 1,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Scroll to explore
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ScrollText className="h-4 w-4 text-muted-foreground" />
            </motion.div>
          </div>
        </motion.div>
        
        <div className="relative z-10 container mx-auto px-6 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            {/* Hero Section with Cinematic Entrance */}
            <StaggerContainer>
              <StaggerItem>
                <div className="text-center">
                  {/* 404 Number with floating animation */}
                  <motion.div
                    className="relative inline-block mb-8"
                    animate={{
                      y: [0, -15, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <motion.h1
                      className="bg-gradient-to-r from-primary via-cyan-400 to-violet-400 bg-clip-text text-[140px] font-black leading-none text-transparent md:text-[280px]"
                      initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
                      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.1,
                      }}
                      style={{
                        backgroundSize: "200% auto",
                      }}
                    >
                      404
                    </motion.h1>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary via-cyan-400 to-violet-400 bg-clip-text text-[140px] font-black leading-none text-transparent opacity-20 blur-2xl md:text-[280px]"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.2 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                    >
                      404
                    </motion.div>
                  </motion.div>
                </div>
              </StaggerItem>
              
              <StaggerItem>
                <div className="text-center">
                  <motion.div
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 backdrop-blur-sm"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Trees className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      Page Not Found
                    </span>
                  </motion.div>
                  
                  <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                    Lost in the digital
                    <br />
                    <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                      forest?
                    </span>
                  </h2>
                  
                  <p className="mx-auto mb-8 max-w-2xl text-base text-muted-foreground md:text-lg">
                    The page you're looking for might have moved, been renamed,
                    or never existed. Let's help you find your way back.
                  </p>
                  
                  {/* Path indicator */}
                  <motion.div
                    className="mb-12 inline-flex items-center gap-2 rounded-2xl bg-secondary/50 px-4 py-2 text-sm font-mono backdrop-blur-sm"
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Navigation className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">/</span>
                    <motion.span
                      className="text-foreground"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {location.pathname.slice(1) || "..."}
                    </motion.span>
                  </motion.div>
                </div>
              </StaggerItem>
              
              {/* Action Buttons */}
              <StaggerItem>
                <div className="mb-20 flex flex-wrap justify-center gap-3">
                  <MagneticButton asChild>
                    <Button
                      asChild
                      size="lg"
                      className="group relative overflow-hidden shadow-lg transition-all duration-300 hover:shadow-primary/25"
                    >
                      <Link to="/">
                        <Home className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                        Return Home
                      </Link>
                    </Button>
                  </MagneticButton>
                  
                  <MagneticButton>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => window.history.back()}
                      className="group backdrop-blur-sm"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      Go Back
                    </Button>
                  </MagneticButton>
                  
                  <MagneticButton>
                    <Button
                      variant="ghost"
                      size="lg"
                      asChild
                      className="group"
                    >
                      <Link to="/contact">
                        <LifeBuoy className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                        Support
                        <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                      </Link>
                    </Button>
                  </MagneticButton>
                </div>
              </StaggerItem>
              
              {/* Search Section */}
              <StaggerItem>
                <div className="mb-16">
                  <ParallaxCard intensity={5}>
                    <Card className="overflow-hidden border-white/10 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl shadow-2xl">
                      <CardContent className="p-8">
                        <div className="mb-6 flex items-center gap-3">
                          <motion.div
                            className="rounded-full bg-primary/10 p-2"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <Search className="h-5 w-5 text-primary" />
                          </motion.div>
                          <div>
                            <h3 className="text-lg font-semibold">Find your way</h3>
                            <p className="text-sm text-muted-foreground">
                              Search through our available pages
                            </p>
                          </div>
                        </div>
                        
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            placeholder="Search pages, templates, or help articles..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-11 h-12 text-base bg-background/50 border-white/10 focus:border-primary/50 transition-all duration-300"
                          />
                        </div>
                        
                        <AnimatePresence>
                          {filteredRoutes.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 overflow-hidden"
                            >
                              {filteredRoutes.map((route, idx) => {
                                const Icon = route.icon;
                                return (
                                  <motion.div
                                    key={route.path}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ scale: 1.02, x: 4 }}
                                  >
                                    <Link to={route.path} className="block group">
                                      <div className={`rounded-xl bg-gradient-to-br ${route.color} p-px transition-all duration-300 group-hover:shadow-lg`}>
                                        <div className="rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                                          <div className="flex items-start gap-3">
                                            <motion.div
                                              className="rounded-lg bg-primary/10 p-2"
                                              whileHover={{ scale: 1.1, rotate: 5 }}
                                            >
                                              <Icon className="h-4 w-4 text-primary" />
                                            </motion.div>
                                            <div className="flex-1 min-w-0">
                                              <h4 className="font-semibold group-hover:text-primary transition-colors">
                                                {route.title}
                                              </h4>
                                              <p className="text-xs text-muted-foreground truncate">
                                                {route.description}
                                              </p>
                                            </div>
                                            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                          </div>
                                        </div>
                                      </div>
                                    </Link>
                                  </motion.div>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </ParallaxCard>
                </div>
              </StaggerItem>
              
              {/* Fortune Section */}
              <StaggerItem>
                <div className="mb-16">
                  <ParallaxCard intensity={5}>
                    <Card className="overflow-hidden border-white/10 bg-gradient-to-br from-primary/5 via-card/40 to-card/40 backdrop-blur-xl shadow-2xl">
                      <CardContent className="p-8 text-center">
                        <motion.div
                          className="mx-auto mb-4 h-12 w-12 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Sparkles className="h-6 w-6 text-amber-400" />
                        </motion.div>
                        
                        <h3 className="mb-2 text-xl font-semibold">Business Fortune</h3>
                        <p className="mb-3 text-sm text-muted-foreground">Your daily dose of entrepreneurial wisdom</p>
                        
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={fortune}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="mb-6 text-base italic md:text-lg"
                          >
                            “{fortune}”
                          </motion.p>
                        </AnimatePresence>
                        
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            onClick={generateFortune}
                            variant="outline"
                            className="group backdrop-blur-sm"
                            disabled={isFortuneAnimating}
                          >
                            <motion.div
                              animate={{ rotate: isFortuneAnimating ? 360 : 0 }}
                              transition={{ duration: 0.5 }}
                            >
                              <Sparkles className="mr-2 h-3 w-3 transition-transform group-hover:rotate-12" />
                            </motion.div>
                            Reveal Insight
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </ParallaxCard>
                </div>
              </StaggerItem>
              
              {/* Quick Navigation Grid */}
              <StaggerItem>
                <div>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold tracking-tight">Popular destinations</h3>
                    <p className="mt-2 text-muted-foreground">Quick links to our most visited pages</p>
                  </div>
                  
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {ROUTES.slice(1, 5).map((route, idx) => {
                      const Icon = route.icon;
                      return (
                        <motion.div
                          key={route.path}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.65 + idx * 0.05, type: "spring", stiffness: 300 }}
                          whileHover={{ y: -8 }}
                        >
                          <Link to={route.path} className="block group">
                            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-card/80 to-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl">
                              <motion.div
                                className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-gradient-to-br opacity-0 group-hover:opacity-100"
                                style={{ background: `linear-gradient(135deg, ${route.gradient})` }}
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 2 }}
                                transition={{ duration: 0.5 }}
                              />
                              <div className="relative">
                                <motion.div
                                  className="mb-4 inline-flex rounded-xl bg-primary/10 p-3"
                                  whileHover={{ scale: 1.1, rotate: 5 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                >
                                  <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                                </motion.div>
                                <h4 className="mb-2 font-semibold transition-colors group-hover:text-primary">
                                  {route.title}
                                </h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {route.description}
                                </p>
                                <motion.div
                                  className="mt-4 flex items-center gap-1 text-xs text-primary/60"
                                  initial={{ opacity: 0, x: -10 }}
                                  whileHover={{ opacity: 1, x: 0 }}
                                >
                                  <span>Explore</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </motion.div>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </StaggerItem>
              
              {/* Help Footer */}
              <StaggerItem>
                <div className="mt-20 text-center">
                  <motion.div
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                    whileHover={{ scale: 1.02 }}
                  >
                    <HelpCircle className="h-4 w-4" />
                    <span>Need immediate assistance?</span>
                    <Button variant="link" size="sm" asChild className="h-auto p-0 text-primary group">
                      <Link to="/contact">
                        Contact our support team
                        <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;